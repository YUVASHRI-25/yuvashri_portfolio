import { Code2, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';

const FOOTER_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#050505] py-12">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="font-display text-lg font-semibold text-white">
              {PROFILE.name}
            </div>
            <div className="mt-1 text-sm text-slate-400">{PROFILE.title}</div>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-400"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#0A1020] text-slate-300 transition-colors hover:border-[#22D3EE]/50 hover:text-white"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#0A1020] text-slate-300 transition-colors hover:border-[#2563EB]/60 hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#0A1020] text-slate-300 transition-colors hover:border-[#8B5CF6]/60 hover:text-white"
            >
              <Code2 className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#0A1020] text-slate-300 transition-colors hover:border-[#22D3EE]/50 hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p className="tabular-nums">
            &copy; {year} {PROFILE.name} All rights reserved.
          </p>
          <p>{PROFILE.email}</p>
        </div>
      </div>
    </footer>
  );
}
