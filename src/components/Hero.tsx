import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  Check,
  Code2,
  Download,
  Github,
  Linkedin,
  Loader2,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import NeuralSphere from './NeuralSphere';

export default function Hero() {
  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [downloadError, setDownloadError] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleDownloadResume = async () => {
    setDownloading(true);
    setDownloadError(false);

    try {
      let response = await fetch('/api/resume/download');
      if (!response.ok) {
        response = await fetch(PROFILE.resumePdfUrl);
      }
      if (!response.ok) {
        throw new Error('Failed to fetch resume PDF');
      }

      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = 'Yuvashri_M_Resume.pdf';
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(() => URL.revokeObjectURL(blobUrl), 15000);

      setDownloaded(true);
      window.setTimeout(() => setDownloaded(false), 3500);
    } catch {
      setDownloadError(true);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <section
      id="top"
      className="relative min-h-[calc(100vh-2rem)] overflow-hidden pt-24 pb-16 lg:pt-28 lg:pb-20"
    >
      {/* Subtle architectural grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,#000_40%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="mb-6 flex items-center gap-4 sm:gap-5">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-[#22D3EE]/35 bg-[#0A1020] shadow-[0_0_32px_rgba(37,99,235,0.2)] sm:h-24 sm:w-24">
                {!imgError ? (
                  <img
                    src={PROFILE.portraitUrl}
                    alt={`${PROFILE.name} — ${PROFILE.title}`}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center font-display text-xl font-bold text-[#22D3EE]">
                    YM
                  </div>
                )}
              </div>

              <div>
                <p className="text-lg font-medium text-slate-200 sm:text-xl">
                  {PROFILE.hero.greeting}
                </p>
              </div>
            </div>

            <h1 className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
              {PROFILE.hero.headline}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-[17px]">
              {PROFILE.hero.description}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE]"
              >
                Explore My Projects
                <ArrowRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={handleDownloadResume}
                disabled={downloading}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-[#0A1020] px-6 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-[#22D3EE]/50 hover:bg-[#0F172A] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE]"
              >
                {downloading ? (
                  <Loader2 className="h-4 w-4 animate-spin text-[#22D3EE]" />
                ) : downloaded ? (
                  <Check className="h-4 w-4 text-[#22D3EE]" />
                ) : (
                  <Download className="h-4 w-4 text-[#22D3EE]" />
                )}
                {downloading
                  ? 'Downloading...'
                  : downloaded
                    ? 'Resume Downloaded'
                    : 'Download My Resume'}
              </button>
            </div>

            {downloadError && (
              <p className="mt-3 text-xs text-rose-400">
                Unable to download the resume right now. Please try again.
              </p>
            )}

            {/* Social Profile Links */}
            <div className="mt-8 flex items-center gap-5 border-t border-white/10 pt-6">
              <span className="text-xs font-medium text-slate-400">
                Profiles
              </span>
              <div className="flex items-center gap-3">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#0A1020] text-slate-300 transition-colors duration-200 hover:border-[#22D3EE]/40 hover:text-white focus-visible:outline-2 focus-visible:outline-[#22D3EE]"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#0A1020] text-slate-300 transition-colors duration-200 hover:border-[#2563EB]/60 hover:text-white focus-visible:outline-2 focus-visible:outline-[#22D3EE]"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LeetCode Profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#0A1020] text-slate-300 transition-colors duration-200 hover:border-[#8B5CF6]/60 hover:text-white focus-visible:outline-2 focus-visible:outline-[#22D3EE]"
                >
                  <Code2 className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right 3D Neural Network Sphere Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <NeuralSphere />
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-8 flex justify-center lg:mt-4">
          <a
            href="#about"
            className="group inline-flex flex-col items-center gap-2 text-xs font-medium text-slate-400 transition-colors hover:text-[#22D3EE] focus-visible:outline-2 focus-visible:outline-[#22D3EE]"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
