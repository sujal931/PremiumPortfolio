'use client';

/*
 * Selected work — an editorial index.
 * Cursor-following preview adapted from 21st.dev "Hover Image List" by educalvolpz
 * (https://21st.dev/@educalvolpz/components/hover-image-list): rAF-throttled pointer
 * tracking, spring follow, velocity-based skew. Extended with expandable case studies.
 */

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { ArrowUpRight, Plus } from 'lucide-react';
import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import { PROJECTS } from '@/lib/data';
import { EASE, Reveal, SectionHeader } from '@/components/fx/motion';
import { GithubIcon } from '@/components/fx/icons';

const PREVIEW_W = 300;
const PREVIEW_H = 220;
const SPRING = { damping: 26, stiffness: 260 };
const SKEW_SPRING = { damping: 18, stiffness: 220 };
const MAX_SKEW = 7;

const hasLink = (href: string) => Boolean(href) && href !== '#';

export default function Projects() {
  const reduce = useReducedMotion();
  const [finePointer, setFinePointer] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);
  const [open, setOpen] = useState<number | null>(0);

  const listRef = useRef<HTMLDivElement>(null);
  const last = useRef<{ t: number; x: number } | null>(null);
  const pending = useRef<{ x: number; y: number } | null>(null);
  const raf = useRef<number | null>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const skew = useMotionValue(0);
  const sx = useSpring(x, SPRING);
  const sy = useSpring(y, SPRING);
  const sSkew = useSpring(skew, SKEW_SPRING);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    setFinePointer(mq.matches);
    const on = (e: MediaQueryListEvent) => setFinePointer(e.matches);
    mq.addEventListener('change', on);
    return () => {
      mq.removeEventListener('change', on);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, []);

  const onPointerMove = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      if (!finePointer) return;
      pending.current = { x: e.clientX, y: e.clientY };
      if (raf.current) return;
      raf.current = requestAnimationFrame((now) => {
        raf.current = null;
        const p = pending.current;
        const el = listRef.current;
        if (!p || !el) return;
        const r = el.getBoundingClientRect();
        const lx = p.x - r.left;
        const ly = p.y - r.top;
        if (!reduce && last.current) {
          const dt = Math.min(now - last.current.t, 50);
          if (dt > 0) skew.set(Math.max(-MAX_SKEW, Math.min(MAX_SKEW, ((lx - last.current.x) / dt) * 0.12)));
        }
        last.current = { t: now, x: lx };
        x.set(lx + 24);
        y.set(ly - PREVIEW_H / 2);
      });
    },
    [finePointer, reduce, skew, x, y],
  );

  const showPreview = finePointer && hovered !== null && hovered !== open;
  const active = hovered === null ? null : PROJECTS[hovered];

  return (
    <section id="work" aria-labelledby="work-title" className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24">
      <SectionHeader
        id="work-title"
        index="01"
        label="Selected work"
        title="Things I’ve shipped."
        italic={['shipped']}
        aside={
          <>
            {PROJECTS.length} products across AI, e-learning and enterprise tooling, built end to end.
            <span className="hidden md:inline"> Hover to preview, open a row for the story.</span>
          </>
        }
      />

      <div
        ref={listRef}
        onPointerMove={onPointerMove}
        onPointerLeave={() => {
          setHovered(null);
          last.current = null;
        }}
        className="relative mt-10 md:mt-14"
      >
        <ul className="border-b border-line">
          {PROJECTS.map((p, i) => {
            const isOpen = open === i;
            const dim = hovered !== null && hovered !== i && !isOpen;
            const panelId = `project-panel-${i}`;
            return (
              <li key={p.title} className="border-t border-line">
                <Reveal y={16} delay={Math.min(i * 0.04, 0.2)}>
                  <h3 className="m-0">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      data-cursor={isOpen ? 'Close' : 'Open'}
                      onClick={() => setOpen(isOpen ? null : i)}
                      onMouseEnter={() => finePointer && setHovered(i)}
                      className={`group grid w-full font-sans tracking-normal grid-cols-[2.5rem_1fr_auto] items-center gap-x-4 py-6 text-left transition-opacity duration-300 md:grid-cols-[4rem_minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1fr)_3rem] md:gap-x-6 md:py-8 ${
                        dim ? 'opacity-35' : 'opacity-100'
                      }`}
                    >
                      <span className="font-mono text-xs text-paper-mute">{String(i + 1).padStart(2, '0')}</span>
                      <span className="font-display text-[clamp(2rem,4.6vw,4.25rem)] leading-none text-paper transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-3">
                        {p.title}
                      </span>
                      <span className="hidden text-[15px] text-paper-dim md:block">{p.subtitle}</span>
                      <span className="hidden font-mono text-[11px] uppercase tracking-[0.06em] text-paper-mute lg:block">
                        {p.tags.slice(0, 3).join(' · ')}
                      </span>
                      <span
                        className={`grid h-11 w-11 place-items-center justify-self-end rounded-full border transition-all duration-300 ${
                          isOpen ? 'rotate-45 border-signal bg-signal text-on-signal' : 'border-line-strong text-paper group-hover:border-paper'
                        }`}
                        aria-hidden="true"
                      >
                        <Plus size={18} />
                      </span>
                      <span className="col-span-2 col-start-2 mt-2 text-sm text-paper-dim md:hidden">{p.subtitle}</span>
                    </button>
                  </h3>
                </Reveal>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-label={`${p.title} details`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.6, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-1 gap-8 pb-12 md:grid-cols-[4rem_1fr] md:gap-x-6 lg:grid-cols-[4rem_minmax(0,1.3fr)_minmax(0,2fr)]">
                        <div className="hidden md:block" />
                        <div className="flex flex-col gap-6">
                          <div className="relative aspect-[4/3] w-full max-w-[420px] overflow-hidden rounded-lg border border-line bg-ink-3">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={p.image}
                              alt={`${p.title} logo`}
                              loading="lazy"
                              className="absolute inset-0 h-full w-full object-contain p-10"
                            />
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {hasLink(p.link) ? (
                              <a
                                href={p.link}
                                target="_blank"
                                rel="noreferrer"
                                data-cursor="Visit"
                                className="group inline-flex h-11 items-center gap-2 rounded-full bg-paper px-5 text-sm font-medium text-ink transition-colors duration-200 hover:bg-signal"
                              >
                                Live site
                                <ArrowUpRight size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                              </a>
                            ) : null}
                            {hasLink(p.github) ? (
                              <a
                                href={p.github}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-sm text-paper transition-colors duration-200 hover:border-paper"
                              >
                                <GithubIcon size={15} />
                                Source
                              </a>
                            ) : null}
                          </div>
                        </div>
                        <div className="md:col-start-2 lg:col-start-auto">
                          <p className="max-w-[52ch] text-[clamp(1.15rem,1.6vw,1.4rem)] leading-[1.45] text-paper text-pretty">
                            {p.description}
                          </p>
                          <ul className="mt-8 flex max-w-[60ch] flex-col gap-4">
                            {p.highlights.map((h) => (
                              <li key={h} className="grid grid-cols-[1.25rem_1fr] gap-2 text-[15px] leading-relaxed text-paper-dim">
                                <span className="mt-[0.7em] h-px w-3 bg-signal" aria-hidden="true" />
                                {h}
                              </li>
                            ))}
                          </ul>
                          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Tech stack">
                            {p.tags.map((t) => (
                              <li key={t} className="rounded-full border border-line px-3 py-1 font-mono text-[11px] uppercase tracking-[0.06em] text-paper-dim">
                                {t}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>

        {/* cursor-following preview (fine pointers only) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 hidden md:block">
          <motion.div
            className="absolute left-0 top-0 overflow-hidden rounded-lg border border-line-strong bg-ink-3 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]"
            style={{ width: PREVIEW_W, height: PREVIEW_H, x: sx, y: sy, skewX: reduce ? 0 : sSkew }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: showPreview ? 1 : 0, scale: showPreview ? 1 : 0.9 }}
            transition={{ type: 'spring', bounce: 0.1, duration: 0.3 }}
          >
            <AnimatePresence initial={false}>
              {active ? (
                <motion.div
                  key={active.title}
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="absolute inset-0"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={active.image} alt="" className="absolute inset-0 h-full w-full object-contain p-10" />
                  <span className="absolute bottom-3 left-3 rounded-full bg-ink/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-paper-dim">
                    {active.subtitle}
                  </span>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
