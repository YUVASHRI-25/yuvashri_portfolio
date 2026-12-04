import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Briefcase,
  Check,
  Download,
  Eye,
  FileCheck2,
  Loader2,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../data/profile';

type InternshipDoc = (typeof PROFILE.experience.documents)[number];

export default function Experience() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'cv-analytics' | 'genai-agents'>('all');
  const [downloadingDocId, setDownloadingDocId] = useState<string | null>(null);
  const [downloadedDocId, setDownloadedDocId] = useState<string | null>(null);
  const [downloadErrorDocId, setDownloadErrorDocId] = useState<string | null>(null);

  const visibleAreas = PROFILE.experience.areas.filter(
    (area) => activeFilter === 'all' || area.id === activeFilter,
  );

  const handleDownloadDocument = async (doc: InternshipDoc) => {
    setDownloadingDocId(doc.id);
    setDownloadErrorDocId(null);
    try {
      let response = await fetch(doc.downloadEndpoint);
      if (!response.ok) {
        response = await fetch(doc.url);
      }
      if (!response.ok) throw new Error('Download failed');

      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = doc.downloadFilename;
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(() => URL.revokeObjectURL(blobUrl), 15000);

      setDownloadedDocId(doc.id);
      window.setTimeout(() => {
        setDownloadedDocId((curr) => (curr === doc.id ? null : curr));
      }, 3000);
    } catch {
      setDownloadErrorDocId(doc.id);
    } finally {
      setDownloadingDocId(null);
    }
  };

  return (
    <section
      id="experience"
      className="relative border-t border-white/10 bg-[#0A1020]/35 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-medium text-[#22D3EE]">
              Professional Experience
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Production AI Engineering
            </h2>
          </div>

          {/* Interactive Filter Segmented Control */}
          <div
            role="group"
            aria-label="Filter experience technical areas"
            className="inline-flex w-fit items-center gap-1 rounded-lg border border-white/10 bg-[#050505] p-1"
          >
            {[
              { id: 'all', label: 'All Areas' },
              { id: 'cv-analytics', label: 'Computer Vision' },
              { id: 'genai-agents', label: 'GenAI & Agents' },
            ].map((tab) => {
              const active = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() =>
                    setActiveFilter(
                      tab.id as 'all' | 'cv-analytics' | 'genai-agents',
                    )
                  }
                  className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#22D3EE] ${
                    active
                      ? 'bg-[#2563EB] text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Role Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 glass-surface rounded-2xl p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#2563EB]/40 bg-[#2563EB]/15 text-[#22D3EE]">
                <Briefcase className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">
                  {PROFILE.experience.role}
                </h3>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-slate-300">
                  <span className="font-medium text-white">
                    {PROFILE.experience.company}
                  </span>
                  <span aria-hidden="true" className="text-slate-600">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-[#22D3EE]" />
                    {PROFILE.experience.location}
                  </span>
                </div>
              </div>
            </div>

            <div className="font-mono text-sm font-medium text-[#22D3EE] tabular-nums">
              {PROFILE.experience.duration}
            </div>
          </div>

          {/* Interactive Timeline Rail */}
          <div className="relative mt-8 space-y-8 pl-6 sm:pl-8">
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-2 w-px bg-gradient-to-b from-[#22D3EE]/70 via-[#8B5CF6]/70 to-transparent sm:left-3"
            />

            {visibleAreas.map((area) => {
              const isCyan = area.accent === 'cyan';
              return (
                <div key={area.id} className="relative">
                  {/* Timeline Node */}
                  <div
                    aria-hidden="true"
                    className={`absolute -left-[21px] top-1.5 h-3 w-3 rounded-full border-2 border-[#050505] sm:-left-[25px] ${
                      isCyan ? 'bg-[#22D3EE]' : 'bg-[#8B5CF6]'
                    }`}
                  />

                  <div className="rounded-xl border border-white/10 bg-[#050505]/70 p-6 transition-colors duration-200 hover:border-white/20">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        {isCyan ? (
                          <Eye className="h-4 w-4 text-[#22D3EE]" />
                        ) : (
                          <Sparkles className="h-4 w-4 text-[#8B5CF6]" />
                        )}
                        <span
                          className={`text-xs font-medium ${
                            isCyan ? 'text-[#22D3EE]' : 'text-[#8B5CF6]'
                          }`}
                        >
                          {area.label}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400">
                        {area.stack.map((tech, idx) => (
                          <span key={tech} className="inline-flex items-center gap-2">
                            <span>{tech}</span>
                            {idx < area.stack.length - 1 && (
                              <span aria-hidden="true" className="text-slate-600">
                                ·
                              </span>
                            )}
                          </span>
                        ))}
                      </div>
                    </div>

                    <h4 className="mt-2 font-display text-lg font-semibold text-white">
                      {area.title}
                    </h4>

                    <ul className="mt-4 space-y-3">
                      {area.highlights.map((bullet, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 text-sm leading-relaxed text-slate-300"
                        >
                          <span
                            aria-hidden="true"
                            className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                              isCyan ? 'bg-[#22D3EE]' : 'bg-[#8B5CF6]'
                            }`}
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Verified Internship Proof Documents */}
          <div className="mt-8 border-t border-white/10 pt-6">
            <div className="mb-4 flex items-center gap-2 text-xs font-medium text-[#22D3EE]">
              <FileCheck2 className="h-4 w-4" />
              <span>Verified Internship Documents</span>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {PROFILE.experience.documents.map((doc) => {
                const isDownloading = downloadingDocId === doc.id;
                const isDownloaded = downloadedDocId === doc.id;
                return (
                  <div
                    key={doc.id}
                    className="flex flex-col justify-between gap-4 rounded-xl border border-white/10 bg-[#050505]/70 p-5 transition-colors hover:border-[#22D3EE]/30"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-display text-base font-semibold text-white">
                          {doc.title}
                        </h4>
                        <span className="font-mono text-xs text-[#22D3EE] tabular-nums">
                          {doc.date}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-400">{doc.issuer}</p>
                      <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
                        {doc.summary}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => handleDownloadDocument(doc)}
                        disabled={isDownloading}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-1.5 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#1D4ED8] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-[#22D3EE]"
                      >
                        {isDownloading ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : isDownloaded ? (
                          <Check className="h-3.5 w-3.5" />
                        ) : (
                          <Download className="h-3.5 w-3.5" />
                        )}
                        {isDownloading
                          ? 'Downloading...'
                          : isDownloaded
                            ? 'Downloaded'
                            : 'Download PDF'}
                      </button>
                      {downloadErrorDocId === doc.id && (
                        <span className="text-xs text-rose-400">
                          Unable to download document right now.
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
