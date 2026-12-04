import { useState } from 'react';
import { motion } from 'framer-motion';
import { BadgeCheck, Cpu, Cloud } from 'lucide-react';
import { CERTIFICATIONS, type CertificationItem } from '../data/certifications';

function CertificationCard({
  cert,
  idx,
}: {
  cert: CertificationItem;
  idx: number;
}) {
  const [imgError, setImgError] = useState(false);
  const isNvidia = cert.issuer === 'NVIDIA';

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        duration: 0.35,
        delay: Math.min(idx * 0.05, 0.2),
        ease: [0.16, 1, 0.3, 1],
      }}
      className="glass-surface-interactive flex flex-col justify-between rounded-xl p-6"
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-mono font-medium">
            {isNvidia ? (
              <Cpu className="h-4 w-4 text-[#22D3EE]" />
            ) : (
              <Cloud className="h-4 w-4 text-[#8B5CF6]" />
            )}
            <span className={isNvidia ? 'text-[#22D3EE]' : 'text-[#8B5CF6]'}>
              {cert.issuer}
            </span>
          </div>
          <BadgeCheck className="h-4 w-4 text-slate-400" />
        </div>

        {cert.certificateImage && !imgError && (
          <div className="mt-4 overflow-hidden rounded-lg border border-white/10 bg-white">
            <img
              src={cert.certificateImage}
              alt={`${cert.issuer} ${cert.title} Certificate`}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="aspect-[16/11] w-full object-contain"
            />
          </div>
        )}

        <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-white">
          {cert.title}
        </h3>
        {cert.verifiedMeta && (
          <p className="mt-1.5 font-mono text-xs text-slate-300 tabular-nums">
            {cert.verifiedMeta}
          </p>
        )}
      </div>

      <div className="mt-6 border-t border-white/10 pt-3 text-xs text-slate-400">
        {cert.focus}
      </div>
    </motion.article>
  );
}

export default function Certifications() {
  const [issuerFilter, setIssuerFilter] = useState<'ALL' | 'NVIDIA' | 'NPTEL'>('ALL');

  const nvidiaCertifications = CERTIFICATIONS.filter(
    (cert) => cert.issuer === 'NVIDIA',
  );
  const nptelCertifications = CERTIFICATIONS.filter(
    (cert) => cert.issuer === 'NPTEL',
  );

  const showNvidia = issuerFilter === 'ALL' || issuerFilter === 'NVIDIA';
  const showNptel = issuerFilter === 'ALL' || issuerFilter === 'NPTEL';

  return (
    <section
      id="certifications"
      className="relative border-t border-white/10 bg-[#0A1020]/35 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-medium text-[#22D3EE]">
              Verified Credentials
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Certifications
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter certifications by issuer"
            className="inline-flex w-fit items-center gap-1 rounded-lg border border-white/10 bg-[#050505] p-1"
          >
            {(['ALL', 'NVIDIA', 'NPTEL'] as const).map((issuer) => {
              const active = issuerFilter === issuer;
              return (
                <button
                  key={issuer}
                  type="button"
                  onClick={() => setIssuerFilter(issuer)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#22D3EE] ${
                    active
                      ? 'bg-[#2563EB] text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {issuer === 'ALL' ? 'All Issuers' : issuer}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 space-y-12">
          {showNvidia && (
            <div>
              <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2.5">
                  <Cpu className="h-4 w-4 text-[#22D3EE]" />
                  <h3 className="font-display text-lg font-semibold text-white">
                    NVIDIA Certifications
                  </h3>
                </div>
                <span className="font-mono text-xs text-slate-400 tabular-nums">
                  {nvidiaCertifications.length} Credentials
                </span>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {nvidiaCertifications.map((cert: CertificationItem, idx) => (
                  <CertificationCard key={cert.id} cert={cert} idx={idx} />
                ))}
              </div>
            </div>
          )}

          {showNptel && (
            <div>
              <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2.5">
                  <Cloud className="h-4 w-4 text-[#8B5CF6]" />
                  <h3 className="font-display text-lg font-semibold text-white">
                    NPTEL Certifications
                  </h3>
                </div>
                <span className="font-mono text-xs text-slate-400 tabular-nums">
                  {nptelCertifications.length} Credentials
                </span>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {nptelCertifications.map((cert: CertificationItem, idx) => (
                  <CertificationCard key={cert.id} cert={cert} idx={idx} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
