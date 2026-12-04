import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FileSearch,
  Github,
  Stethoscope,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/projects';
import { prefersReducedMotion } from '../utils/webgl';

function ProjectCard({ project }: { project: ProjectItem }) {
  const [expanded, setExpanded] = useState(false);
  const [activeStage, setActiveStage] = useState(0);
  const [imgError, setImgError] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const reducedMotion = prefersReducedMotion();

  const isBlue = project.accentColor === 'blue';

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: Number((-y * 6).toFixed(2)),
      rotateY: Number((x * 6).toFixed(2)),
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <article
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className="glass-surface flex flex-col justify-between rounded-2xl p-6 sm:p-8"
    >
      <div>
        {/* Dedicated Visual Preview: Real App Screenshot when provided, otherwise Interactive Pipeline Preview */}
        {project.previewImage && !imgError ? (
          <div className="mb-6 overflow-hidden rounded-xl border border-white/10 bg-[#050505]">
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <img
                src={project.previewImage}
                alt={`${project.title} application interface`}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#050505]/70 to-transparent"
              />
            </div>
          </div>
        ) : (
          <div className="mb-6 rounded-xl border border-white/10 bg-[#050505] p-5">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-3">
              <div className="flex items-center gap-2.5">
                {isBlue ? (
                  <FileSearch className="h-4 w-4 text-[#2563EB]" />
                ) : (
                  <Stethoscope className="h-4 w-4 text-[#22D3EE]" />
                )}
                <span className="text-xs font-medium text-slate-300">
                  System Pipeline Preview
                </span>
              </div>
              <span className="font-mono text-xs text-slate-500">
                {project.subtitle}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {project.architectureStages.map((item, idx) => {
                const selected = activeStage === idx;
                return (
                  <button
                    key={item.stage}
                    type="button"
                    onClick={() => setActiveStage(idx)}
                    className={`rounded-lg border p-2.5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#22D3EE] ${
                      selected
                        ? isBlue
                          ? 'border-[#2563EB]/70 bg-[#2563EB]/15 text-white'
                          : 'border-[#22D3EE]/70 bg-[#22D3EE]/15 text-white'
                        : 'border-white/10 bg-[#0A1020]/60 text-slate-400 hover:border-white/20 hover:text-slate-200'
                    }`}
                  >
                    <div className="font-mono text-[11px] text-slate-400 tabular-nums">
                      0{idx + 1}
                    </div>
                    <div className="mt-0.5 truncate text-xs font-medium">
                      {item.stage}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-3 flex items-center justify-between rounded-lg border border-white/5 bg-[#0A1020]/50 px-3 py-2 text-xs text-slate-300">
              <span>{project.architectureStages[activeStage].detail}</span>
              <span
                className={`font-mono text-[11px] ${
                  isBlue ? 'text-[#60A5FA]' : 'text-[#22D3EE]'
                }`}
              >
                Stage {activeStage + 1}/{project.architectureStages.length}
              </span>
            </div>
          </div>
        )}

        {/* Unboxed Technology Metadata */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#22D3EE]">
          {project.technologies.map((tech, idx) => (
            <span key={tech} className="inline-flex items-center gap-2">
              <span>{tech}</span>
              {idx < project.technologies.length - 1 && (
                <span aria-hidden="true" className="text-slate-600">
                  ·
                </span>
              )}
            </span>
          ))}
        </div>

        <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-white">
          {project.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
          {project.description}
        </p>

        {/* Expandable Project Details */}
        {expanded && (
          <div className="mt-5 border-t border-white/10 pt-4">
            <h4 className="text-xs font-medium text-slate-400">
              Core Capabilities
            </h4>
            <ul className="mt-3 space-y-2">
              {project.capabilities.map((cap, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-slate-300"
                >
                  <span
                    aria-hidden="true"
                    className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                      isBlue ? 'bg-[#2563EB]' : 'bg-[#22D3EE]'
                    }`}
                  />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Card Actions */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/10 bg-[#050505] px-4 py-2 text-xs font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors hover:border-white/25 hover:text-white focus-visible:outline-2 focus-visible:outline-[#22D3EE]"
        >
          {expanded ? (
            <>
              Hide Details
              <ChevronUp className="h-3.5 w-3.5" />
            </>
          ) : (
            <>
              Project Details
              <ChevronDown className="h-3.5 w-3.5" />
            </>
          )}
        </button>

        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-[#22D3EE]"
        >
          <Github className="h-3.5 w-3.5" />
          GitHub Repository
          <ExternalLink className="h-3 w-3 opacity-80" />
        </a>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative border-t border-white/10 bg-[#0A1020]/35 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#22D3EE]">
            Featured Engineering Work
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Applied AI &amp; Machine Learning Systems
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2"
        >
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
