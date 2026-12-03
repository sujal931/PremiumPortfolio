'use client';

import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { toast } from 'sonner';
import { PROFILE } from '@/lib/data';
import { Reveal, SplitText } from '@/components/fx/motion';
import { Magnetic } from '@/components/ui/magnetic';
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
    'peer w-full border-0 border-b border-line-strong bg-transparent px-0 pb-3 pt-2 text-lg text-paper outline-none transition-colors duration-200 placeholder:text-transparent focus:border-signal focus-visible:outline-none';
  return (
    <div className="relative">
      <label htmlFor={id} className="eyebrow block">
        {label}
      </label>
      {textarea ? (
        <textarea id={id} name={id} required rows={4} className={`${base} mt-2 resize-none`} />
      ) : (
        <input id={id} name={id} type={type} required autoComplete={autoComplete} className={`${base} mt-2`} />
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
    <section id="contact" aria-labelledby="contact-title" className="relative mx-auto max-w-[1440px] px-5 pb-16 pt-28 md:px-10 md:pt-40">
      <div className="border-t border-line pt-6">
        <Reveal className="flex items-center gap-3">
          <span className="eyebrow text-signal">(05)</span>
          <span className="eyebrow">Contact</span>
        </Reveal>
      </div>

      <h2 id="contact-title" className="mt-10 text-[clamp(2.75rem,8.5vw,8.5rem)] leading-[0.92] tracking-[-0.055em] text-paper">
        <SplitText text="Let’s build something" className="block" />
        <SplitText text="that scales." italicWords={['scales']} className="block md:pl-[12vw]" delay={0.15} />
      </h2>

      <div className="mt-16 grid grid-cols-12 gap-x-6 gap-y-16 md:mt-24">
        {/* direct */}
        <div className="col-span-12 lg:col-span-6">
          <Reveal>
            <p className="eyebrow">Write to me</p>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${PROFILE.email}`}
                className="break-all font-display text-[clamp(1.5rem,3.2vw,2.75rem)] leading-tight tracking-[-0.025em] text-paper underline decoration-line-strong decoration-1 underline-offset-[0.18em] transition-colors duration-300 hover:decoration-signal"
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
          </Reveal>

          <Reveal delay={0.05}>
            <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-line pt-6">
              <div>
                <dt className="eyebrow">Phone</dt>
                <dd className="mt-2">
                  <a href={`tel:${PROFILE.phone.replace(/\s/g, '')}`} className="text-paper-dim transition-colors hover:text-paper">
                    {PROFILE.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="eyebrow">Based in</dt>
                <dd className="mt-2 text-paper-dim">
                  Kathmandu, Nepal
                  <br />
                  <span className="text-sm text-paper-mute">Open to Delhi NCR, Noida, Gurugram</span>
                </dd>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="mt-12 border-t border-line">
              {socials.map((s) => (
                <li key={s.label} className="border-b border-line">
                  <a
                    href={s.href}
                    target={s.download ? undefined : '_blank'}
                    rel={s.download ? undefined : 'noreferrer'}
                    download={s.download || undefined}
                    className="group flex items-center justify-between py-5"
                  >
                    <span className="flex items-center gap-4 text-paper">
                      <span className="text-paper-dim transition-colors group-hover:text-signal">{s.icon}</span>
                      <span className="text-xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2">{s.label}</span>
                    </span>
                    <span className="flex items-center gap-3 font-mono text-xs text-paper-mute">
                      {s.handle}
                      <ArrowUpRight size={16} aria-hidden="true" className="text-paper transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* form */}
        <Reveal delay={0.1} className="col-span-12 lg:col-span-5 lg:col-start-8">
          <form onSubmit={onSubmit} className="rounded-xl border border-line bg-ink-2 p-6 md:p-10" noValidate={false}>
            <p className="eyebrow">Or send a note</p>
            <div className="mt-8 flex flex-col gap-8">
              <div className="grid gap-8 sm:grid-cols-2">
                <Field id="name" label="Your name" autoComplete="name" />
                <Field id="email" label="Email" type="email" autoComplete="email" />
              </div>
              <Field id="message" label="What are you building?" textarea />
            </div>
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
              <p role="status" aria-live="polite" className="min-h-5 text-sm">
                {status === 'sent' ? <span className="text-signal">Thanks — I&apos;ll reply soon.</span> : null}
                {status === 'error' ? (
                  <span className="text-[#ff8a7a]">Couldn&apos;t send. Email me directly instead.</span>
                ) : null}
              </p>
              <Magnetic>
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  data-cursor="Send"
                  className="inline-flex h-14 items-center gap-3 rounded-full bg-signal px-7 text-[15px] font-medium text-on-signal transition-opacity disabled:opacity-60"
                >
                  {status === 'sending' ? 'Sending…' : 'Send message'}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </button>
              </Magnetic>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
