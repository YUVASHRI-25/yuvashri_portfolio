import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  ExternalLink,
  Github,
  Loader2,
  RefreshCw,
} from 'lucide-react';
import { PROFILE } from '../data/profile';

interface GitHubProfileData {
  available: boolean;
  login: string;
  name: string | null;
  publicRepos?: number;
  followers?: number;
  totalContributions?: number;
  error?: string;
}

interface LeetCodeProfileData {
  available: boolean;
  username: string;
  ranking?: number | null;
  totalSolved?: number;
  easySolved?: number;
  mediumSolved?: number;
  hardSolved?: number;
  error?: string;
}

interface CodingProfilesPayload {
  github: GitHubProfileData;
  leetcode: LeetCodeProfileData;
}

export default function CodingProfiles() {
  const [data, setData] = useState<CodingProfilesPayload | null>(null);
  const [loading, setLoading] = useState(true);

  const loadProfiles = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/coding-profiles');
      if (!response.ok) throw new Error('Unable to load coding profile statistics');
      const payload = (await response.json()) as CodingProfilesPayload;
      setData(payload);
    } catch {
      setData({
        github: {
          available: false,
          login: PROFILE.githubUsername,
          name: PROFILE.name,
          error: 'Live GitHub data unavailable right now.',
        },
        leetcode: {
          available: false,
          username: PROFILE.leetcodeUsername,
          error: 'Live LeetCode data unavailable right now.',
        },
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadProfiles();
  }, []);

  const gh = data?.github;
  const lc = data?.leetcode;

  return (
    <section
      id="coding-profiles"
      className="relative border-t border-white/10 bg-[#0A1020]/35 py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium text-[#22D3EE]">
              Open Source &amp; Algorithmic Practice
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Coding Profiles
            </h2>
          </div>

          <button
            type="button"
            onClick={loadProfiles}
            disabled={loading}
            className="inline-flex min-h-[38px] w-fit items-center gap-2 rounded-lg border border-white/10 bg-[#050505] px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-[#22D3EE]/40 hover:text-white disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-[#22D3EE]"
          >
            {loading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin text-[#22D3EE]" />
            ) : (
              <RefreshCw className="h-3.5 w-3.5 text-[#22D3EE]" />
            )}
            Refresh
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* GitHub Compact Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="glass-surface-interactive flex flex-col justify-between rounded-2xl p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#050505] text-white">
                  <Github className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    GitHub
                  </h3>
                  <p className="font-mono text-xs text-slate-400">
                    @{PROFILE.githubUsername}
                  </p>
                </div>
              </div>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-white/15 bg-[#050505] px-3.5 py-1.5 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:border-[#22D3EE]/50 focus-visible:outline-2 focus-visible:outline-[#22D3EE]"
              >
                Open GitHub
                <ExternalLink className="h-3.5 w-3.5 text-[#22D3EE]" />
              </a>
            </div>

            {loading ? (
              <div className="mt-5 flex items-center gap-2.5 text-xs text-slate-400">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-[#22D3EE]" />
                <span>Loading GitHub stats...</span>
              </div>
            ) : gh?.available ? (
              <div className="mt-5 grid grid-cols-3 gap-3 border-t border-white/10 pt-4">
                <div>
                  <div className="text-xs text-slate-400">Repositories</div>
                  <div className="mt-1 font-mono text-xl font-semibold text-white tabular-nums">
                    {gh.publicRepos ?? 0}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">1Y Contributions</div>
                  <div className="mt-1 font-mono text-xl font-semibold text-[#22D3EE] tabular-nums">
                    {gh.totalContributions ?? '—'}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">Followers</div>
                  <div className="mt-1 font-mono text-xl font-semibold text-white tabular-nums">
                    {gh.followers ?? 0}
                  </div>
                </div>
              </div>
            ) : (
              <p className="mt-5 border-t border-white/10 pt-4 text-xs text-slate-400">
                {gh?.error || 'Live GitHub metrics temporarily unavailable.'}
              </p>
            )}
          </motion.div>

          {/* LeetCode Compact Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.35, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="glass-surface-interactive flex flex-col justify-between rounded-2xl p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 text-[#8B5CF6]">
                  <Code2 className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    LeetCode
                  </h3>
                  <p className="font-mono text-xs text-slate-400">
                    @{PROFILE.leetcodeUsername}
                  </p>
                </div>
              </div>

              <a
                href={PROFILE.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-white/15 bg-[#050505] px-3.5 py-1.5 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:border-[#8B5CF6]/60 focus-visible:outline-2 focus-visible:outline-[#22D3EE]"
              >
                Open LeetCode
                <ExternalLink className="h-3.5 w-3.5 text-[#8B5CF6]" />
              </a>
            </div>

            {loading ? (
              <div className="mt-5 flex items-center gap-2.5 text-xs text-slate-400">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-[#8B5CF6]" />
                <span>Loading LeetCode stats...</span>
              </div>
            ) : lc?.available ? (
              <div className="mt-5 grid grid-cols-3 gap-3 border-t border-white/10 pt-4">
                <div>
                  <div className="text-xs text-slate-400">Solved</div>
                  <div className="mt-1 font-mono text-xl font-semibold text-white tabular-nums">
                    {lc.totalSolved ?? 0}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">Ranking</div>
                  <div className="mt-1 font-mono text-lg font-semibold text-[#8B5CF6] tabular-nums">
                    {lc.ranking ? `#${lc.ranking.toLocaleString()}` : 'Public'}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">E / M / H</div>
                  <div className="mt-1 font-mono text-sm font-semibold text-slate-200 tabular-nums">
                    {lc.easySolved ?? 0}/{lc.mediumSolved ?? 0}/{lc.hardSolved ?? 0}
                  </div>
                </div>
              </div>
            ) : (
              <p className="mt-5 border-t border-white/10 pt-4 text-xs text-slate-400">
                {lc?.error || 'Live LeetCode metrics temporarily unavailable.'}
              </p>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
