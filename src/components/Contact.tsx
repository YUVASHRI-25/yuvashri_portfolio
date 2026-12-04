import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
  AlertCircle,
} from 'lucide-react';
import { PROFILE } from '../data/profile';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [prepared, setPrepared] = useState(false);
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please provide a brief subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const buildMailtoHref = () => {
    const body = `Hi Yuvashri,\n\n${form.message.trim()}\n\nBest regards,\n${form.name.trim()}\n(${form.email.trim()})`;
    return `mailto:${PROFILE.email}?subject=${encodeURIComponent(form.subject.trim())}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    setCopied(false);

    if (Object.keys(validationErrors).length > 0) {
      setPrepared(false);
      return;
    }

    setPrepared(true);
  };

  const handleCopyMessage = async () => {
    const formatted = `To: ${PROFILE.email}\nSubject: ${form.subject.trim()}\nFrom: ${form.name.trim()} <${form.email.trim()}>\n\n${form.message.trim()}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="relative border-t border-white/10 py-20 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <p className="text-sm font-medium text-[#22D3EE]">Contact</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {PROFILE.contact.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                {PROFILE.contact.description}
              </p>

              <div className="mt-8 space-y-4">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="glass-surface-interactive flex items-center gap-4 rounded-xl p-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#2563EB]/15 text-[#22D3EE]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-slate-400">Email</div>
                    <div className="truncate text-sm font-medium text-white">
                      {PROFILE.email}
                    </div>
                  </div>
                </a>

                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="glass-surface-interactive flex items-center gap-4 rounded-xl p-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#8B5CF6]/15 text-[#8B5CF6]">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Phone</div>
                    <div className="font-mono text-sm font-medium text-white tabular-nums">
                      {PROFILE.phone}
                    </div>
                  </div>
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-surface-interactive flex items-center gap-4 rounded-xl p-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#2563EB]/15 text-[#60A5FA]">
                    <Linkedin className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-slate-400">LinkedIn</div>
                    <div className="truncate text-sm font-medium text-white">
                      linkedin.com/in/yuvashri-m25
                    </div>
                  </div>
                </a>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-surface-interactive flex items-center gap-4 rounded-xl p-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-white">
                    <Github className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-slate-400">GitHub</div>
                    <div className="truncate text-sm font-medium text-white">
                      github.com/YUVASHRI-25
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="glass-surface rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      setPrepared(false);
                    }}
                    placeholder="Your name"
                    className="mt-2 w-full rounded-lg border border-white/15 bg-[#050505] px-4 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-[#22D3EE] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      setPrepared(false);
                    }}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-lg border border-white/15 bg-[#050505] px-4 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-[#22D3EE] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => {
                    setForm({ ...form, subject: e.target.value });
                    setPrepared(false);
                  }}
                  placeholder="AI/ML Collaboration or Opportunity"
                  className="mt-2 w-full rounded-lg border border-white/15 bg-[#050505] px-4 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-[#22D3EE] focus:outline-none"
                />
                {errors.subject && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    setPrepared(false);
                  }}
                  placeholder="Share details about your role, project, or collaboration idea..."
                  className="mt-2 w-full resize-y rounded-lg border border-white/15 bg-[#050505] px-4 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-[#22D3EE] focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <p className="text-xs text-slate-400">
                  Validates your message locally and prepares an email draft via your mail client.
                </p>

                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-[#22D3EE]"
                >
                  <Send className="h-4 w-4" />
                  Prepare Message
                </button>
              </div>
            </form>

            {/* Honest Delivery Options Panel after validation succeeds */}
            {prepared && (
              <div
                role="status"
                className="mt-6 rounded-xl border border-[#22D3EE]/35 bg-[#050505] p-5"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#22D3EE]" />
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      Message validated and ready to send
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">
                      This portfolio does not route emails through a third-party mail server. Use your email app below to send directly to{' '}
                      <span className="font-mono text-[#22D3EE]">{PROFILE.email}</span>{' '}
                      or copy the formatted message.
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <a
                        href={buildMailtoHref()}
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1D4ED8]"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        Open in Email App
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 bg-[#0A1020] px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-[#22D3EE]/50 hover:text-white"
                      >
                        <Copy className="h-3.5 w-3.5 text-[#22D3EE]" />
                        {copied ? 'Copied to Clipboard' : 'Copy Message'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
