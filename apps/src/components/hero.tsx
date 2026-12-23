'use client';

import { animate, motion, useInView } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { PROFILE, STATS } from '@/lib/data';
import { EASE, Reveal, SplitText } from '@/components/fx/motion';
import { Magnetic } from '@/components/ui/magnetic';
import { useLocalTime } from '@/components/fx/use-local-time';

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
    <div className="w-full max-w-[420px] rounded-xl border border-line bg-ink-2/80 font-mono text-[12px] leading-relaxed backdrop-blur-sm">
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

/* ─── Counting stat ─── */
function Stat({ value, suffix, label, decimals = 0, delay }: { value: number; suffix: string; label: string; decimals?: number; delay: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setN(value);
      return;
    }
    const c = animate(0, value, { duration: 1.8, ease: EASE, delay, onUpdate: setN });
    return () => c.stop();
  }, [inView, value, delay]);

  const display = n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

  return (
    <div className="border-t border-line pt-5">
      <p className="font-display text-[clamp(2.5rem,4.5vw,4rem)] leading-none tabular-nums text-paper">
        <span ref={ref} aria-hidden="true">{display}</span>
        <span className="sr-only">{value.toLocaleString('en-US')}</span>
        <span className="text-signal">{suffix}</span>
      </p>
      <p className="mt-3 max-w-[24ch] text-sm leading-snug text-paper-dim">{label}</p>
    </div>
  );
}

export default function Hero() {
  const time = useLocalTime();

  return (
    <section id="top" aria-label="Introduction" className="relative overflow-hidden">
      {/* faint grid lines for structure */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 mx-auto grid max-w-[1440px] grid-cols-4 px-5 md:grid-cols-12 md:px-10">
        {Array.from({ length: 12 }).map((_, i) => (
          <span key={i} className={`border-l border-paper/[0.035] ${i >= 4 ? 'hidden md:block' : ''} ${i === 11 ? 'border-r' : ''}`} />
        ))}
      </div>

      <div className="relative mx-auto max-w-[1440px] px-5 pb-10 md:px-10">
        {/* first screen: everything above the stats fits one viewport */}
        <div className="flex min-h-[540px] flex-col pb-8 pt-24 md:h-svh md:pb-10 md:pt-[104px]">
        {/* meta row */}
        <Reveal trigger="load" delay={0.1} y={12}>
          <div className="grid grid-cols-2 gap-y-3 font-mono text-[11px] uppercase tracking-[0.08em] text-paper-mute md:grid-cols-12 md:gap-x-6">
            <p className="md:col-span-3">Portfolio / 2026</p>
            <p className="md:col-span-3">Kathmandu, NP — {time || '--:--'}</p>
            <p className="hidden md:col-span-3 md:block">Open to relocation · Delhi NCR</p>
            <p className="col-span-2 flex items-center gap-2 text-paper md:col-span-3 md:justify-end">
              <span className="live-dot" aria-hidden="true" />
              Available for new roles
            </p>
          </div>
        </Reveal>

        {/* name */}
        <div className="relative flex flex-1 flex-col justify-center py-10 md:py-0">
          {/* terminal fills the empty space beside the name on wide screens */}
          <Reveal trigger="load" delay={0.95} className="absolute right-0 top-[30%] hidden w-[420px] xl:block">
            <DeployTerminal />
          </Reveal>
          <h1 className="font-display text-[clamp(4.5rem,24vw,9rem)] md:text-[clamp(4rem,min(14vw,27svh),15rem)] leading-[0.9] tracking-[-0.06em] text-paper">
            <span className="sr-only">Sujal Gupta, Full-Stack &amp; DevOps Engineer</span>
            <span aria-hidden="true" className="block">
              <SplitText decorative text="Sujal" trigger="load" delay={0.2} stagger={0.08} />
            </span>
            <span aria-hidden="true" className="flex items-end gap-6 md:pl-[16vw]">
              <SplitText decorative text="Gupta" trigger="load" delay={0.32} />
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.1, duration: 0.8, ease: EASE }}
                className="mb-[0.2em] hidden font-mono text-[11px] uppercase not-italic leading-snug tracking-[0.08em] text-paper-dim xl:block"
              >
                Full-stack
                <br />& DevOps
                <br />
                Engineer
              </motion.span>
            </span>
          </h1>
        </div>

        {/* pitch + CTAs + terminal */}
        <div className="grid grid-cols-1 items-end gap-10 md:grid-cols-12 md:gap-6">
          <Reveal trigger="load" delay={0.7} className="md:col-span-6 lg:col-span-5">
            <p className="text-[clamp(1.2rem,min(1.7vw,2.9svh),1.5rem)] leading-[1.35] text-paper-dim text-pretty">
              <span className="text-paper xl:hidden">Full-stack &amp; DevOps engineer. </span>
              I build products end to end —{' '}
              <span className="text-paper">Next.js interfaces, Spring Boot &amp; Go services,</span> and the{' '}
              <span className="text-paper">Kubernetes</span> they ship on.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Magnetic>
                <a
                  href="#work"
                  data-cursor="Go"
                  className="group inline-flex h-14 items-center gap-3 rounded-full bg-signal pl-6 pr-2 text-[15px] font-medium text-on-signal"
                >
                  See selected work
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-signal transition-transform duration-300 group-hover:rotate-45">
                    <ArrowDownRight size={18} aria-hidden="true" />
                  </span>
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href={PROFILE.resumeUrl}
                  download
                  className="group inline-flex h-14 items-center gap-2 rounded-full border border-line-strong px-6 text-[15px] text-paper transition-colors duration-300 hover:border-paper"
                >
                  Résumé
                  <span className="font-mono text-xs text-paper-mute">PDF</span>
                  <ArrowUpRight size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </Magnetic>
            </div>
          </Reveal>

          <Reveal trigger="load" delay={0.95} className="md:col-span-6 md:flex md:justify-end lg:col-span-5 lg:col-start-8 xl:hidden">
            <DeployTerminal />
          </Reveal>
        </div>

        </div>

        {/* stats */}
        <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 md:mt-14 md:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={0.05 * i}>
              <Stat {...s} delay={0.1 * i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
