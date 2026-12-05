'use client';

import { motion, useScroll, useSpring } from 'framer-motion';
import { Fragment, useRef } from 'react';
import { EXPERIENCE } from '@/lib/data';
import { Reveal, SectionHeader } from '@/components/fx/motion';

/* Make the numbers in each bullet read first: 15,000+, 99.9%, 6+, 40% … */
function Emphasize({ text }: { text: string }) {
  const parts = text.split(/(?<![A-Za-z\d])(\d[\d,.]*(?:\+|%))/g);
  return (
    <>
      {parts.map((part, i) =>
        /^\d[\d,.]*(?:\+|%)$/.test(part) ? (
          <span key={i} className="font-medium text-paper">
            {part}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

export default function Experience() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 70%', 'end 60%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="experience" aria-labelledby="experience-title" className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24">
      <SectionHeader
        id="experience-title"
        index="03"
        label="Experience"
        title="Where I’ve done the work."
        italic={['work.']}
        aside="Four teams in a year — from intern pull requests to owning production services."
      />

      <ol ref={listRef} className="relative mt-10 md:mt-14">
        {/* timeline rail */}
        <span aria-hidden="true" className="absolute bottom-0 left-[5px] top-0 w-px bg-line md:left-[calc(25%+5px)]" />
        <motion.span
          aria-hidden="true"
          style={{ scaleY: progress }}
          className="absolute bottom-0 left-[5px] top-0 w-px origin-top bg-signal md:left-[calc(25%+5px)]"
        />

        {EXPERIENCE.map((job) => {
          const current = job.period.includes('Present');
          return (
            <li key={job.company} className="relative grid grid-cols-1 gap-y-4 pb-12 pl-10 last:pb-0 md:grid-cols-4 md:gap-x-6 md:pl-0 md:pb-16">
              {/* node */}
              <span
                aria-hidden="true"
                className={`absolute left-0 top-2 h-[11px] w-[11px] rounded-full border md:left-[25%] ${
                  current ? 'border-signal bg-signal' : 'border-line-strong bg-ink'
                }`}
              >
                {current ? <span className="live-dot absolute inset-0" style={{ width: '100%', height: '100%' }} /> : null}
              </span>

              <Reveal className="md:pr-10">
                <p className="font-mono text-xs uppercase tracking-[0.08em] text-paper">{job.period}</p>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.08em] text-paper-mute">{job.location}</p>
                {current ? (
                  <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-signal/40 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-signal">
                    Current
                  </p>
                ) : null}
              </Reveal>

              <div className="md:col-span-3 md:pl-12">
                <Reveal delay={0.05}>
                  <h3 className="text-[clamp(2rem,3.6vw,3.25rem)] leading-none text-paper">{job.company}</h3>
                  <p className="mt-3 text-lg text-paper-dim">{job.role}</p>
                </Reveal>
                <ul className="mt-8 flex max-w-[68ch] flex-col gap-4">
                  {job.highlights.map((h, j) => (
                    <li key={h}>
                      <Reveal delay={0.08 + j * 0.04} y={14} className="grid grid-cols-[1.5rem_1fr] text-[16px] leading-relaxed text-paper-dim">
                        <span className="font-mono text-[11px] leading-[1.9] text-paper-mute" aria-hidden="true">
                          {String(j + 1).padStart(2, '0')}
                        </span>
                        <span className="text-pretty">
                          <Emphasize text={h} />
                        </span>
                      </Reveal>
                    </li>
                  ))}
                </ul>
                <Reveal delay={0.15}>
                  <ul className="mt-8 flex flex-wrap gap-2" aria-label={`${job.company} tech stack`}>
                    {job.techStack.map((t) => (
                      <li key={t} className="rounded-full border border-line px-3 py-1 font-mono text-[11px] uppercase tracking-[0.06em] text-paper-dim">
                        {t}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
