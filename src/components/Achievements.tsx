import { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal } from 'lucide-react';
import { ACHIEVEMENTS, type AchievementItem } from '../data/achievements';

function TrophyPrismEmblem({ rank }: { rank: 1 | 3 }) {
  const isFirst = rank === 1;
  return (
    <div className="relative flex h-14 w-14 shrink-0 items-center justify-center">
      <svg viewBox="0 0 64 64" className="h-14 w-14" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={`prism-${rank}`} x1="0" y1="0" x2="64" y2="64">
            <stop offset="0%" stopColor={isFirst ? '#22D3EE' : '#8B5CF6'} />
            <stop offset="100%" stopColor={isFirst ? '#2563EB' : '#2563EB'} />
          </linearGradient>
        </defs>
        <polygon
          points="32,4 58,19 58,45 32,60 6,45 6,19"
          stroke={`url(#prism-${rank})`}
          strokeWidth="1.5"
          fill={isFirst ? 'rgba(34,211,238,0.10)' : 'rgba(139,92,246,0.10)'}
        />
        <polygon
          points="32,12 50,22 50,42 32,52 14,42 14,22"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="1"
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center">
        {isFirst ? (
          <Trophy className="h-5 w-5 text-[#22D3EE]" />
        ) : (
          <Medal className="h-5 w-5 text-[#8B5CF6]" />
        )}
      </span>
    </div>
  );
}

function AchievementCard({
  item,
  idx,
}: {
  item: AchievementItem;
  idx: number;
}) {
  const [imgError, setImgError] = useState(false);
  const isFirst = item.rank === 1;

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        duration: 0.4,
        delay: idx * 0.06,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="glass-surface-interactive flex flex-col justify-between rounded-2xl p-6"
    >
      <div>
        <div className="flex items-start justify-between gap-4">
          <TrophyPrismEmblem rank={item.rank} />
          <span
            className={`font-mono text-sm font-semibold tabular-nums ${
              isFirst ? 'text-[#22D3EE]' : 'text-[#8B5CF6]'
            }`}
          >
            {item.placement}
          </span>
        </div>

        {item.proofImage && !imgError && (
          <div className="mt-4 overflow-hidden rounded-lg border border-white/10 bg-[#050505]">
            <img
              src={item.proofImage}
              alt={`${item.title} verified proof`}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="aspect-[16/11] w-full object-contain"
            />
          </div>
        )}

        <h3 className="mt-5 font-display text-xl font-semibold text-white">
          {item.title}
        </h3>
        <p className="mt-2 text-sm text-slate-300">{item.organizer}</p>
        {item.verifiedMeta && (
          <p className="mt-2 font-mono text-xs text-slate-300 tabular-nums">
            {item.verifiedMeta}
          </p>
        )}
      </div>

      <div className="mt-6 border-t border-white/10 pt-4 text-xs text-slate-400">
        {item.context ? item.context : 'Competitive Engineering Award'}
      </div>
    </motion.article>
  );
}

export default function Achievements() {
  return (
    <section id="achievements" className="relative border-t border-white/10 py-20 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#22D3EE]">
            Hackathons &amp; Recognition
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Achievements &amp; Awards
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {ACHIEVEMENTS.map((item, idx) => (
            <AchievementCard key={item.id} item={item} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
