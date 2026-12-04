import { motion } from 'framer-motion';
import { Award, BookOpen, Calendar, GraduationCap } from 'lucide-react';
import { PROFILE } from '../data/profile';

export default function Education() {
  return (
    <section id="education" className="relative border-t border-white/10 py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-medium text-[#22D3EE]">Academic Background</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Education
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="glass-surface rounded-2xl p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#22D3EE]/35 bg-[#22D3EE]/10 text-[#22D3EE]">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">
                  {PROFILE.education.degree}
                </h3>
                <p className="mt-1 text-base text-slate-300">
                  {PROFILE.education.institution}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6 border-t border-white/10 pt-4 md:border-t-0 md:pt-0">
              <div className="flex items-center gap-2.5">
                <Award className="h-4 w-4 text-[#8B5CF6]" />
                <div>
                  <div className="text-xs text-slate-400">Cumulative GPA</div>
                  <div className="font-mono text-lg font-semibold text-white tabular-nums">
                    {PROFILE.education.cgpa}
                  </div>
                </div>
              </div>

              <div className="h-8 w-px bg-white/10" aria-hidden="true" />

              <div className="flex items-center gap-2.5">
                <Calendar className="h-4 w-4 text-[#22D3EE]" />
                <div>
                  <div className="text-xs text-slate-400">Duration</div>
                  <div className="font-mono text-lg font-semibold text-white tabular-nums">
                    {PROFILE.education.duration}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {PROFILE.schooling.map((school, idx) => (
            <motion.div
              key={school.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{
                duration: 0.4,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="glass-surface-interactive flex flex-col justify-between gap-5 rounded-2xl p-6"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#2563EB]/35 bg-[#2563EB]/10 text-[#60A5FA]">
                  <BookOpen className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-medium text-[#22D3EE]">
                    {school.level}
                  </div>
                  <h3 className="mt-1 font-display text-lg font-semibold text-white">
                    {school.institution}
                  </h3>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <Calendar className="h-3.5 w-3.5 text-[#22D3EE]" />
                  <span>{school.graduated}</span>
                </div>
                <div className="font-mono text-sm font-semibold text-white tabular-nums">
                  Percentage: <span className="text-[#22D3EE]">{school.percentage}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
