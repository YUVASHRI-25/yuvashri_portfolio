import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function resolvePort(): number {
  const portFlagIndex = process.argv.findIndex(
    (arg) => arg === '--port' || arg.startsWith('--port='),
  );
  if (portFlagIndex !== -1) {
    const flag = process.argv[portFlagIndex];
    const raw = flag.startsWith('--port=')
      ? flag.slice('--port='.length)
      : process.argv[portFlagIndex + 1];
    const parsed = Number(raw);
    if (Number.isInteger(parsed) && parsed > 0) {
      return parsed;
    }
  }
  const envPort = Number(process.env.PORT);
  return Number.isInteger(envPort) && envPort > 0 ? envPort : 3000;
}

const PORT = resolvePort();
const GITHUB_USERNAME = 'YUVASHRI-25';
const LEETCODE_USERNAME = 'YUVASHRI_01';

interface CachedProfiles {
  timestamp: number;
  payload: unknown;
}

const CACHE_TTL_MS = 5 * 60 * 1000;
let profileCache: CachedProfiles | null = null;

async function fetchGitHubProfile() {
  try {
    const headers = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'Yuvashri-Portfolio-Server',
    };

    const [userRes, reposRes, contribRes] = await Promise.allSettled([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
        headers,
        signal: AbortSignal.timeout(4500),
      }),
      fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=12`,
        {
          headers,
          signal: AbortSignal.timeout(4500),
        },
      ),
      fetch(
        `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`,
        {
          signal: AbortSignal.timeout(4500),
        },
      ),
    ]);

    if (userRes.status !== 'fulfilled' || !userRes.value.ok) {
      return {
        available: false,
        login: GITHUB_USERNAME,
        name: 'Yuvashri M.',
        error: 'Live GitHub API metrics are temporarily unavailable.',
      };
    }

    const userJson = (await userRes.value.json()) as {
      login: string;
      name: string | null;
      public_repos: number;
      followers: number;
      following: number;
    };

    let repos: {
      name: string;
      description: string | null;
      language: string | null;
      stars: number;
      forks: number;
      url: string;
    }[] = [];
    let totalStars = 0;

    if (reposRes.status === 'fulfilled' && reposRes.value.ok) {
      const reposJson = (await reposRes.value.json()) as Array<{
        name: string;
        description: string | null;
        language: string | null;
        stargazers_count: number;
        forks_count: number;
        html_url: string;
        fork: boolean;
      }>;

      totalStars = reposJson.reduce(
        (sum, repo) => sum + (repo.stargazers_count || 0),
        0,
      );

      repos = reposJson
        .filter((repo) => !repo.fork)
        .slice(0, 6)
        .map((repo) => ({
          name: repo.name,
          description: repo.description,
          language: repo.language,
          stars: repo.stargazers_count,
          forks: repo.forks_count,
          url: repo.html_url,
        }));
    }

    let contributions: { date: string; count: number; level: number }[] = [];
    let totalContributions: number | undefined;

    if (contribRes.status === 'fulfilled' && contribRes.value.ok) {
      const contribJson = (await contribRes.value.json()) as {
        total?: Record<string, number>;
        contributions?: { date: string; count: number; level: number }[];
      };

      if (Array.isArray(contribJson.contributions)) {
        contributions = contribJson.contributions;
        totalContributions = contribJson.total?.lastYear;
      }
    }

    return {
      available: true,
      login: userJson.login,
      name: userJson.name,
      publicRepos: userJson.public_repos,
      followers: userJson.followers,
      following: userJson.following,
      totalStars,
      totalContributions,
      contributions,
      repos,
    };
  } catch {
    return {
      available: false,
      login: GITHUB_USERNAME,
      name: 'Yuvashri M.',
      error: 'Live GitHub API metrics are temporarily unavailable.',
    };
  }
}

async function fetchLeetCodeProfile() {
  try {
    const query = `
      query getUserProfile($username: String!) {
        matchedUser(username: $username) {
          username
          profile {
            ranking
          }
          submitStatsGlobal {
            acSubmissionNum {
              difficulty
              count
            }
          }
        }
      }
    `;

    const response = await fetch('https://leetcode.com/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Referer: `https://leetcode.com/u/${LEETCODE_USERNAME}/`,
      },
      body: JSON.stringify({
        query,
        variables: { username: LEETCODE_USERNAME },
      }),
      signal: AbortSignal.timeout(4500),
    });

    if (!response.ok) {
      return {
        available: false,
        username: LEETCODE_USERNAME,
        error: 'Live LeetCode API metrics are temporarily unavailable.',
      };
    }

    const json = (await response.json()) as {
      data?: {
        matchedUser?: {
          username: string;
          profile?: { ranking?: number | null };
          submitStatsGlobal?: {
            acSubmissionNum?: Array<{ difficulty: string; count: number }>;
          };
        } | null;
      };
    };

    const user = json.data?.matchedUser;
    if (!user) {
      return {
        available: false,
        username: LEETCODE_USERNAME,
        error: 'Live LeetCode profile statistics could not be retrieved.',
      };
    }

    const counts = user.submitStatsGlobal?.acSubmissionNum || [];
    const byDifficulty = new Map(
      counts.map((item) => [item.difficulty.toLowerCase(), item.count]),
    );

    return {
      available: true,
      username: user.username,
      ranking: user.profile?.ranking ?? null,
      totalSolved: byDifficulty.get('all') ?? 0,
      easySolved: byDifficulty.get('easy') ?? 0,
      mediumSolved: byDifficulty.get('medium') ?? 0,
      hardSolved: byDifficulty.get('hard') ?? 0,
    };
  } catch {
    return {
      available: false,
      username: LEETCODE_USERNAME,
      error: 'Live LeetCode API metrics are temporarily unavailable.',
    };
  }
}

async function startServer() {
  const app = express();

  app.get('/api/coding-profiles', async (_req: Request, res: Response) => {
    if (profileCache && Date.now() - profileCache.timestamp < CACHE_TTL_MS) {
      res.json(profileCache.payload);
      return;
    }

    const [github, leetcode] = await Promise.all([
      fetchGitHubProfile(),
      fetchLeetCodeProfile(),
    ]);

    const payload = { github, leetcode };
    if (github.available || leetcode.available) {
      profileCache = { timestamp: Date.now(), payload };
    }

    res.json(payload);
  });

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok' });
  });

  app.get('/api/resume/download', (_req: Request, res: Response) => {
    try {
      const publicPdf = path.resolve(
        __dirname,
        'public/assets/aistudio/YUVASHRI_resume__1__5d1f317b.pdf',
      );
      const distPdf = path.resolve(
        __dirname,
        'dist/assets/aistudio/YUVASHRI_resume__1__5d1f317b.pdf',
      );
      const pdfPath = fs.existsSync(publicPdf) ? publicPdf : distPdf;

      if (!fs.existsSync(pdfPath)) {
        res.status(404).json({ error: 'Resume file not found' });
        return;
      }

      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader(
        'Content-Disposition',
        'attachment; filename="Yuvashri_M_Resume.pdf"',
      );
      res.sendFile(pdfPath, (err) => {
        if (err && !res.headersSent) {
          res.status(500).json({ error: 'Unable to stream resume PDF' });
        }
      });
    } catch {
      if (!res.headersSent) {
        res.status(500).json({ error: 'Unable to download resume PDF' });
      }
    }
  });

  app.get('/api/internship-proof/:doc', (req: Request, res: Response) => {
    try {
      const docMap: Record<string, { file: string; downloadName: string }> = {
        'offer-letter': {
          file: 'Offer_Letter_Yuvashri_M_1bda5b42.pdf',
          downloadName: 'Creozen_Offer_Letter_Yuvashri_M.pdf',
        },
        'completion-letter': {
          file: 'Completion_Letter_-_Yuvashri_M_4b5a6a20.pdf',
          downloadName: 'Creozen_Completion_Certificate_Yuvashri_M.pdf',
        },
      };

      const entry = docMap[req.params.doc];
      if (!entry) {
        res.status(404).json({ error: 'Document not found' });
        return;
      }

      const publicPdf = path.resolve(
        __dirname,
        'public/assets/aistudio',
        entry.file,
      );
      const distPdf = path.resolve(
        __dirname,
        'dist/assets/aistudio',
        entry.file,
      );
      const pdfPath = fs.existsSync(publicPdf) ? publicPdf : distPdf;

      if (!fs.existsSync(pdfPath)) {
        res.status(404).json({ error: 'Internship proof file not found' });
        return;
      }

      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader(
        'Content-Disposition',
        `attachment; filename="${entry.downloadName}"`,
      );
      res.sendFile(pdfPath, (err) => {
        if (err && !res.headersSent) {
          res.status(500).json({ error: 'Unable to stream document PDF' });
        }
      });
    } catch {
      if (!res.headersSent) {
        res.status(500).json({ error: 'Unable to download document PDF' });
      }
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found');
      }
    });
  }

  app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    console.error('Server error:', err);
    if (!res.headersSent) {
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio server running at http://localhost:${PORT}`);
  });
  server.keepAliveTimeout = 65000;
  server.headersTimeout = 66000;
}

process.on('unhandledRejection', (reason) => {
  console.error('Unhandled promise rejection:', reason);
});

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
