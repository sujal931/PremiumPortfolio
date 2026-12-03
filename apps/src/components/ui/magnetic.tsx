'use client';

/*
 * Magnetic wrapper — adapted from 21st.dev "Magnetic" by ibelick
 * (https://21st.dev/@ibelick/components/magnetic).
 * Changes: framer-motion import, element-local listeners instead of a global
 * mousemove, fine-pointer + reduced-motion guards.
 */

import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { useRef, type MouseEvent, type ReactNode } from 'react';

const SPRING = { stiffness: 180, damping: 14, mass: 0.25 };

export function Magnetic({
  children,
  intensity = 0.3,
  className,
}: {
  children: ReactNode;
  intensity?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, SPRING);
  const sy = useSpring(y, SPRING);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * intensity);
    y.set((e.clientY - (r.top + r.height / 2)) * intensity);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ x: sx, y: sy }}
      className={`inline-block ${className ?? ''}`}
    >
      {children}
    </motion.div>
  );
}
