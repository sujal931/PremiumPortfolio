'use client';

import type { PointerEvent, ReactNode } from 'react';
import { DEPLOYMENT, LIBRARIES, SKILLS, type Skill } from '@/lib/data';
import { Reveal, SectionHeader } from '@/components/fx/motion';
import { Asterisk } from '@/components/fx/icons';

const byCat = (c: Skill['category']) => SKILLS.filter((s) => s.category === c).map((s) => s.name);

/* Card with a soft spotlight that follows the pointer. */
function Cell({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return (
    <Reveal delay={delay} className={className}>
      <div
        onPointerMove={onMove}
        className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-line bg-ink-2 p-6 transition-colors duration-300 hover:border-line-strong md:p-8"
        style={{ backgroundImage: 'radial-gradient(420px circle at var(--mx, -500px) var(--my, -500px), rgb(200 242 90 / 0.055), transparent 60%)' }}
      >
        {children}
      </div>
    </Reveal>
  );
}

function CellHead({ index, title, count, blurb }: { index: string; title: string; count: number; blurb: string }) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <span className="eyebrow">{index}</span>
        <span className="font-mono text-[11px] text-paper-mute">{String(count).padStart(2, '0')} tools</span>
      </div>
      <h3 className="mt-8 text-[clamp(1.9rem,2.6vw,2.6rem)] leading-none text-paper">{title}</h3>
      <p className="mt-3 max-w-[40ch] text-[15px] leading-relaxed text-paper-dim">{blurb}</p>
    </div>
  );
}

function Pills({ items }: { items: string[] }) {
  return (
    <ul className="mt-auto flex flex-wrap gap-2 pt-8">
      {items.map((t) => (
        <li
          key={t}
          className="rounded-full border border-line px-3 py-1.5 text-sm text-paper-dim transition-colors duration-200 hover:border-signal/50 hover:text-paper"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

/* Signature visual: commit → cluster, with a pulse travelling each hop. */
const STAGES = ['Commit', 'CI build', 'Nexus', 'ArgoCD', 'Kubernetes'];
function Pipeline() {
  return (
    <div className="mt-10" role="img" aria-label="Delivery pipeline: commit, CI build, Nexus artifact, ArgoCD sync, Kubernetes deploy">
      <div className="flex items-center" aria-hidden="true">
        {STAGES.map((s, i) => (
          <div key={s} className="flex flex-1 items-center last:flex-none">
            <div className="flex flex-col items-center gap-3">
              <span
                className={`grid h-10 w-10 place-items-center rounded-full border font-mono text-[11px] md:h-12 md:w-12 ${
                  i === STAGES.length - 1 ? 'border-signal bg-signal text-on-signal' : 'border-line-strong bg-ink text-paper'
                }`}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
            </div>
            {i < STAGES.length - 1 ? (
              <span className="relative mx-1 h-px flex-1 overflow-hidden bg-line-strong">
                <span
                  className="pipe-pulse absolute top-1/2 h-[3px] w-8 -translate-y-1/2 rounded-full bg-signal shadow-[0_0_12px_rgb(200_242_90/0.8)]"
                  style={{ animationDelay: `${i * 0.6}s` }}
                />
              </span>
            ) : null}
          </div>
        ))}
      </div>
      <div className="mt-3 flex justify-between" aria-hidden="true">
        {STAGES.map((s) => (
          <span key={s} className="w-12 text-center font-mono text-[10px] uppercase tracking-[0.06em] text-paper-mute first:text-left last:text-right md:w-auto">
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  const devops = byCat('DevOps & Cloud');
  const genai = byCat('GenAI');
  const langs = byCat('Languages');
  const frameworks = byCat('Frameworks');
  const tools = byCat('Developer Tools');
  const also = [...DEPLOYMENT, ...LIBRARIES];

  return (
    <section id="stack" aria-labelledby="stack-title" className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24">
      <SectionHeader
        id="stack-title"
        index="04"
        label="Stack"
        title="Tools of the trade."
        italic={['trade.']}
        aside="Not a list of logos — this is what I reach for, grouped by the job it does."
      />

      <div className="mt-10 grid grid-cols-1 gap-4 md:mt-14 md:grid-cols-2 lg:grid-cols-6">
        <Cell className="md:col-span-2 lg:col-span-4">
          <CellHead
            index="A — Ship"
            title="DevOps & Cloud"
            count={devops.length}
            blurb="Containerised services, GitOps delivery and single sign-on — the plumbing that keeps production boring."
          />
          <Pipeline />
          <Pills items={devops} />
        </Cell>

        <Cell className="lg:col-span-2" delay={0.05}>
          <CellHead index="B — Think" title="GenAI" count={genai.length} blurb="Retrieval pipelines and agents that answer from real data, not vibes." />
          <Pills items={genai} />
        </Cell>

        <Cell className="lg:col-span-2" delay={0.05}>
          <CellHead index="C — Write" title="Languages" count={langs.length} blurb="Typed where it matters, pragmatic everywhere else." />
          <ul className="mt-auto pt-8 font-display text-[clamp(1.5rem,2vw,1.9rem)] leading-[1.25] text-paper-dim">
            {langs.map((l) => (
              <li key={l} className="transition-colors duration-200 hover:text-paper">
                {l}
              </li>
            ))}
          </ul>
        </Cell>

        <Cell className="lg:col-span-2" delay={0.1}>
          <CellHead index="D — Build" title="Frameworks" count={frameworks.length} blurb="From server-side Java to the pixels on screen." />
          <Pills items={frameworks} />
        </Cell>

        <Cell className="md:col-span-2 lg:col-span-2" delay={0.15}>
          <CellHead index="E — Daily" title="Developer tools" count={tools.length} blurb="The kit open on my machine every day — AI pair-programmers included." />
          <Pills items={tools} />
        </Cell>
      </div>

      {/* marquee */}
      <div className="marquee mt-4 overflow-hidden rounded-xl border border-line py-5" aria-label={`Also in rotation: ${also.join(', ')}`}>
        <div className="marquee-track flex w-max items-center gap-8" aria-hidden="true">
          {[...also, ...also].map((t, i) => (
            <span key={`${t}-${i}`} className="flex items-center gap-8 whitespace-nowrap accent text-2xl text-paper-dim">
              {t}
              <Asterisk size={12} className="text-signal" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
