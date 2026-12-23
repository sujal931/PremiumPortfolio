'use client';

import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { toast } from 'sonner';
import { PROFILE } from '@/lib/data';
import { SectionHeader } from '@/components/fx/motion';
import { GithubIcon, LinkedinIcon } from '@/components/fx/icons';

const FORM_ENDPOINT = 'https://formspree.io/f/mpwlrzwp';

type Status = 'idle' | 'sending' | 'sent' | 'error';

function Field({
  id,
  label,
  type = 'text',
  textarea = false,
  autoComplete,
}: {
  id: string;
  label: string;
  type?: string;
  textarea?: boolean;
  autoComplete?: string;
}) {
  const base =
    'mt-2 w-full rounded-lg border border-line-strong bg-ink px-4 py-3 text-[17px] text-paper transition-colors duration-200 hover:border-paper-mute focus:border-signal';
  return (
    <div className="relative">
      <label htmlFor={id} className="block text-[15px] text-paper">
        {label}
      </label>
      {textarea ? (
        <textarea id={id} name={id} required rows={4} className={`${base} resize-y`} />
      ) : (
        <input id={id} name={id} type={type} required autoComplete={autoComplete} className={base} />
      )}
    </div>
  );
}

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      toast('Email copied to clipboard');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('sending');
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error('Request failed');
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  const socials = [
    { label: 'GitHub', href: PROFILE.github, icon: <GithubIcon size={18} />, handle: 'sujal931' },
    { label: 'LinkedIn', href: PROFILE.linkedin, icon: <LinkedinIcon size={18} />, handle: 'sujalgupta31' },
    { label: 'Résumé', href: PROFILE.resumeUrl, icon: <ArrowUpRight size={18} aria-hidden="true" />, handle: 'Download PDF', download: true },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-16 bg-ink-2">
      <div className="mx-auto max-w-[1280px] px-5 py-16 md:px-10 md:py-24">
        <SectionHeader
          id="contact-title"
          title="Let’s build something"
          aside="Hiring, or have a project in mind? Email me or send a note here."
        />

        <div className="mt-12 grid gap-x-12 gap-y-14 lg:grid-cols-12">
          {/* direct */}
          <div className="lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex min-h-11 items-center break-all font-display text-[clamp(1.35rem,2.6vw,2.1rem)] leading-tight tracking-[-0.025em] text-paper underline decoration-line-strong decoration-1 underline-offset-[0.18em] transition-colors duration-300 hover:decoration-signal"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label={copied ? 'Email copied' : 'Copy email address'}
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line-strong text-paper transition-colors duration-200 hover:border-signal hover:text-signal"
                >
                  {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                </button>
              </div>
            </div>

            <div>
              <dl className="mt-10 grid grid-cols-2 gap-6">
                <div>
                  <dt className="text-[15px] text-paper-mute">Phone</dt>
                  <dd>
                    <a href={`tel:${PROFILE.phone.replace(/\s/g, '')}`} className="inline-flex min-h-11 items-center text-paper transition-colors hover:text-signal">
                      {PROFILE.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[15px] text-paper-mute">Based in</dt>
                  <dd className="mt-1 text-paper">
                    Kathmandu, Nepal
                    <br />
                    <span className="text-[15px] text-paper-dim">Open to Delhi NCR, Noida, Gurugram</span>
                  </dd>
                </div>
              </dl>
            </div>

            <div>
              <ul className="mt-10 border-t border-line">
                {socials.map((s) => (
                  <li key={s.label} className="border-b border-line">
                    <a
                      href={s.href}
                      target={s.download ? undefined : '_blank'}
                      rel={s.download ? undefined : 'noreferrer'}
                      download={s.download || undefined}
                      className="group flex items-center justify-between py-4"
                    >
                      <span className="flex items-center gap-4 text-paper">
                        <span className="text-paper-dim transition-colors group-hover:text-signal">{s.icon}</span>
                        <span className="text-lg">{s.label}</span>
                      </span>
                      <span className="flex items-center gap-3 text-[15px] text-paper-mute">
                        {s.handle}
                        <ArrowUpRight size={16} aria-hidden="true" className="text-paper transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* form */}
          <div className="lg:col-span-6">
            <form onSubmit={onSubmit} className="flex flex-col gap-6">
              <div className="flex flex-col gap-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <Field id="name" label="Your name" autoComplete="name" />
                  <Field id="email" label="Email" type="email" autoComplete="email" />
                </div>
                <Field id="message" label="What are you building?" textarea />
              </div>
              <div className="flex flex-wrap-reverse items-center justify-between gap-4">
                <p role="status" aria-live="polite" className="min-h-5 text-sm">
                  {status === 'sent' ? <span className="text-signal">Thanks, I&apos;ll reply soon.</span> : null}
                  {status === 'error' ? (
                    <span className="text-[#ff8a7a]">Couldn&apos;t send. Email me directly instead.</span>
                  ) : null}
                </p>
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex h-13 items-center gap-2.5 rounded-full bg-signal px-6 text-base font-medium text-on-signal transition-colors duration-200 hover:bg-paper disabled:opacity-60"
                >
                  {status === 'sending' ? 'Sending…' : 'Send message'}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
