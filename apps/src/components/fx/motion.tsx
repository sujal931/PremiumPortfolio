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
  y = 20,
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
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE, delay } },
  };
  return (
    <motion.div className={className} variants={variants} {...triggerProps(trigger)}>
      {children}
    </motion.div>
  );
}

/* Shared section header: title on the left, one plain sentence on the right. */
export function SectionHeader({ id, title, aside }: { id: string; title: string; aside?: ReactNode }) {
  return (
    <header className="grid gap-x-10 gap-y-4 md:grid-cols-12 md:items-end">
      <h2 id={id} className="text-[clamp(2.25rem,5vw,4rem)] leading-[1.02] text-paper text-balance md:col-span-7">
        {title}
      </h2>
      {aside ? (
        <div className="max-w-[46ch] text-[17px] leading-relaxed text-paper-dim text-pretty md:col-span-5">{aside}</div>
      ) : null}
    </header>
  );
}
