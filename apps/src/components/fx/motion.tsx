'use client';

import { motion, type Variants } from 'framer-motion';
import type { ReactNode } from 'react';

export const EASE = [0.22, 1, 0.36, 1] as const;

type Trigger = 'load' | 'view';

const triggerProps = (trigger: Trigger) =>
  trigger === 'load'
    ? { initial: 'hidden', animate: 'show' }
    : { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '0px 0px -12% 0px' } };

/* Fade + rise on scroll. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  trigger = 'view',
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  trigger?: Trigger;
}) {
  const variants: Variants = {
    hidden: { opacity: 0, y },
    show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE, delay } },
  };
  return (
    <motion.div className={className} variants={variants} {...triggerProps(trigger)}>
      {children}
    </motion.div>
  );
}

/*
 * Masked word-by-word rise. Screen readers get the plain sentence;
 * the animated spans are aria-hidden.
 */
export function SplitText({
  text,
  className,
  delay = 0,
  stagger = 0.045,
  trigger = 'view',
  italicWords = [],
  decorative = false,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  trigger?: Trigger;
  italicWords?: string[];
  /** Set when the parent already provides the readable text. */
  decorative?: boolean;
}) {
  const words = text.split(' ');
  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };
  const word: Variants = {
    hidden: { y: '110%' },
    show: { y: '0%', transition: { duration: 1, ease: EASE } },
  };

  return (
    <span className={className}>
      {decorative ? null : <span className="sr-only">{text}</span>}
      <motion.span aria-hidden="true" className="inline" variants={container} {...triggerProps(trigger)}>
        {words.map((w, i) => (
          <span key={`${w}-${i}`} className="inline-flex overflow-hidden pb-[0.2em] -mb-[0.2em] align-bottom">
            <motion.span
              variants={word}
              className={`inline-block will-change-transform ${italicWords.some((iw) => iw.replace(/[.,]/g, '') === w.replace(/[.,]/g, '')) ? 'accent' : ''}`}
            >
              {w}
              {i < words.length - 1 ? ' ' : ''}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </span>
  );
}

/* Shared section header: "(01) — Selected work" + big display title. */
export function SectionHeader({
  index,
  label,
  title,
  italic = [],
  aside,
  id,
}: {
  index: string;
  label: string;
  title: string;
  italic?: string[];
  aside?: ReactNode;
  id: string;
}) {
  return (
    <header className="grid grid-cols-12 gap-x-6 gap-y-8 border-t border-line pt-6">
      <Reveal className="col-span-12 flex items-center gap-3 md:col-span-3">
        <span className="eyebrow text-signal">({index})</span>
        <span className="eyebrow">{label}</span>
      </Reveal>
      <h2
        id={id}
        className="col-span-12 text-[clamp(2.5rem,6.2vw,6rem)] leading-[0.98] text-paper md:col-span-9 text-balance"
      >
        <SplitText text={title} italicWords={italic} />
      </h2>
      {aside ? (
        <Reveal delay={0.15} className="col-span-12 md:col-span-5 md:col-start-4 lg:col-span-4 lg:col-start-4">
          <div className="text-base leading-relaxed text-paper-dim text-pretty">{aside}</div>
        </Reveal>
      ) : null}
    </header>
  );
}
