import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Binary,
  Brain,
  Code,
  Cpu,
  Database,
  Eye,
  Server,
  Users,
  Wrench,
} from 'lucide-react';
import { SKILL_GROUPS, type SkillGroup } from '../data/skills';

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  programming: <Code className="h-4 w-4 text-[#22D3EE]" />,
  dsa: <Binary className="h-4 w-4 text-[#8B5CF6]" />,
  genai: <Brain className="h-4 w-4 text-[#22D3EE]" />,
  ml: <Cpu className="h-4 w-4 text-[#2563EB]" />,
  cv: <Eye className="h-4 w-4 text-[#22D3EE]" />,
  data: <Database className="h-4 w-4 text-[#8B5CF6]" />,
  backend: <Server className="h-4 w-4 text-[#2563EB]" />,
  tools: <Wrench className="h-4 w-4 text-[#22D3EE]" />,
  soft: <Users className="h-4 w-4 text-[#8B5CF6]" />,
};

type DomainFilter = 'all' | SkillGroup['domain'];

const FILTER_OPTIONS: { id: DomainFilter; label: string }[] = [
  { id: 'all', label: 'All Skills' },
  { id: 'ai', label: 'AI & Vision' },
  { id: 'core', label: 'Core & DSA' },
  { id: 'systems', label: 'Data & Backend' },
  { id: 'soft', label: 'Soft Skills' },
];

export default function Skills() {
  const [filter, setFilter] = useState<DomainFilter>('all');

  const filteredGroups = SKILL_GROUPS.filter(
    (group) => filter === 'all' || group.domain === filter,
  );

  return (
    <section id="skills" className="relative border-t border-white/10 py-20 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-medium text-[#22D3EE]">
              Technical Capabilities
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Engineering Stack &amp; Core Skills
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter skill categories"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-white/10 bg-[#0A1020] p-1"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = filter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setFilter(option.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#22D3EE] ${
                    active
                      ? 'bg-[#2563EB] text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredGroups.map((group, idx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.35,
                delay: Math.min(idx * 0.04, 0.2),
                ease: [0.16, 1, 0.3, 1],
              }}
              className="glass-surface-interactive group rounded-xl p-6"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                <div className="flex items-center gap-2.5">
                  {CATEGORY_ICONS[group.id]}
                  <h3 className="font-display text-base font-semibold text-white">
                    {group.category}
                  </h3>
                </div>
                <span className="font-mono text-xs text-slate-500 tabular-nums">
                  {group.items.length}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
                {group.items.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-sm text-slate-300 transition-colors duration-150 group-hover:text-white"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 shrink-0 rounded-full bg-[#22D3EE]/70"
                    />
                    <span className="truncate" title={item}>
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
