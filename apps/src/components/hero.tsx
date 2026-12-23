'use client';

import { motion } from 'framer-motion';
import { ArrowDown, ArrowDownToLine } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PROFILE, STATS } from '@/lib/data';
import { GithubIcon, LinkedinIcon } from '@/components/fx/icons';

/* ─── Signature element: a tiny deploy terminal that types itself ─── */
const COMMANDS = [
  { cmd: 'git push origin main', out: 'pipeline triggered → build · test · scan' },
  { cmd: 'argocd app sync api-gateway', out: 'Synced · Healthy' },
  { cmd: 'kubectl rollout status deploy/api', out: 'successfully rolled out' },
  { cmd: 'curl -s /actuator/health', out: '{"status":"UP"}' },
];

function DeployTerminal() {
  const [line, setLine] = useState(0);
  const [typed, setTyped] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const { cmd } = COMMANDS[line];
    if (reduce) {
      setTyped(cmd);
      setDone(true);
      const t = window.setTimeout(() => setLine((l) => (l + 1) % COMMANDS.length), 4000);
      return () => window.clearTimeout(t);
    }
    setTyped('');
    setDone(false);
    let i = 0;
    let next: number;
    const type = window.setInterval(() => {
      i += 1;
      setTyped(cmd.slice(0, i));
      if (i >= cmd.length) {
        window.clearInterval(type);
        setDone(true);
        next = window.setTimeout(() => setLine((l) => (l + 1) % COMMANDS.length), 2600);
      }
    }, 45);
    return () => {
      window.clearInterval(type);
      window.clearTimeout(next);
    };
  }, [line]);

  return (
    <div className="w-full rounded-xl border border-line-strong bg-ink-2 font-mono text-[12.5px] leading-relaxed shadow-[0_24px_60px_-20px_rgb(0_0_0/0.9)]">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-paper/15" />
          <span className="h-2 w-2 rounded-full bg-paper/15" />
          <span className="h-2 w-2 rounded-full bg-paper/15" />
        </span>
        <span className="text-paper-mute">sujal@prod ~ zsh</span>
      </div>
      <div className="h-[72px] px-4 py-3" aria-live="off">
        <p className="text-paper">
          <span className="text-signal">$</span> {typed}
          {!done ? <span className="caret ml-0.5 inline-block h-3.5 w-[7px] translate-y-0.5 bg-paper" /> : null}
        </p>
        <motion.p
          key={line}
          initial={{ opacity: 0 }}
          animate={{ opacity: done ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="text-paper-dim"
        >
          <span className="text-signal">✓</span> {COMMANDS[line].out}
        </motion.p>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" aria-label="Introduction" className="mx-auto max-w-[1280px] px-5 pb-16 pt-28 md:px-10 md:pb-20 md:pt-32">
      <div className="grid items-center gap-x-12 gap-y-14 lg:grid-cols-12">
        <div className="rise lg:col-span-7">
          <p className="flex items-center gap-3 text-[15px] text-paper">
            <span className="live-dot" aria-hidden="true" />
            Available for new roles
          </p>
          <h1 className="mt-6 font-display text-paper">
            <span className="block text-[clamp(3.25rem,8.4vw,6.75rem)] leading-[0.95] tracking-[-0.045em]">Sujal Gupta</span>
            <span className="sr-only">, </span>
            <span className="mt-4 block text-[clamp(1.4rem,2.6vw,2.1rem)] font-medium leading-tight tracking-[-0.02em] text-signal">
              Full-Stack &amp; DevOps Engineer
            </span>
          </h1>
          <p className="mt-6 max-w-[50ch] text-lg leading-relaxed text-paper-dim text-pretty md:text-xl md:leading-relaxed">
            I build products end to end: Next.js interfaces, Spring Boot and Go services, and the Kubernetes setup they
            run on. Based in Kathmandu, open to relocating to Delhi NCR.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex h-13 items-center gap-2.5 rounded-full bg-signal px-6 text-base font-medium text-on-signal transition-colors duration-200 hover:bg-paper"
            >
              See my work
              <ArrowDown size={18} aria-hidden="true" />
            </a>
            <a
              href={PROFILE.resumeUrl}
              download
              className="inline-flex h-13 items-center gap-2.5 rounded-full border border-line-strong px-6 text-base text-paper transition-colors duration-200 hover:border-paper"
            >
              Résumé
              <ArrowDownToLine size={17} aria-hidden="true" />
            </a>
            <span className="flex gap-1">
              {[
                { label: 'GitHub', href: PROFILE.github, icon: <GithubIcon size={20} /> },
                { label: 'LinkedIn', href: PROFILE.linkedin, icon: <LinkedinIcon size={20} /> },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="grid h-12 w-12 place-items-center rounded-full text-paper-dim transition-colors duration-200 hover:bg-ink-3 hover:text-paper"
                >
                  {s.icon}
                </a>
              ))}
            </span>
          </div>
        </div>

        <div className="rise relative w-full max-w-[420px] pb-14 lg:col-span-5 lg:justify-self-end" style={{ animationDelay: '0.08s' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/profile.webp"
            alt="Portrait of Sujal Gupta"
            width={412}
            height={660}
            fetchPriority="high"
            className="aspect-[4/5] w-full rounded-2xl object-cover object-[50%_10%]"
          />
          <div className="absolute inset-x-4 bottom-0 lg:-left-10 lg:right-6">
            <DeployTerminal />
          </div>
        </div>
      </div>

      <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-line pt-10 md:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} className="flex flex-col-reverse justify-end gap-2">
            <dt className="max-w-[24ch] text-[15px] leading-snug text-paper-dim">{s.label}</dt>
            <dd className="font-display text-[clamp(2.25rem,4vw,3.25rem)] font-semibold leading-none tracking-[-0.04em] text-paper">
              {s.value.toLocaleString('en-US')}
              {s.suffix}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
