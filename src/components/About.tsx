import { motion } from 'framer-motion';
import { PROFILE } from '../data/profile';

export default function About() {
  return (
    <section id="about" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mb-12 max-w-2xl">
          <p className="text-sm font-medium text-[#22D3EE]">About Me</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {PROFILE.about.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          {/* Left Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center space-y-5 text-base leading-relaxed text-slate-300 lg:col-span-7"
          >
            {PROFILE.about.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </motion.div>

          {/* Right Concise Focus Cards */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between gap-4 lg:col-span-5"
          >
            {PROFILE.about.focusAreas.map((area) => (
              <div
                key={area.title}
                className="glass-surface-interactive rounded-xl p-5"
              >
                <h3 className="font-display text-sm font-semibold text-white">
                  {area.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  {area.detail}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
