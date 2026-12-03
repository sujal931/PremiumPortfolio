'use client';

import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';

/*
 * Two-part cursor: an exact dot + a trailing ring.
 * Ring grows over interactive elements; shows a label over [data-cursor="…"].
 * Mounted only for fine pointers with motion allowed.
 */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [hidden, setHidden] = useState(true);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 320, damping: 30, mass: 0.6 });
  const ry = useSpring(y, { stiffness: 320, damping: 30, mass: 0.6 });

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduce) return;
    setEnabled(true);
    document.documentElement.classList.add('has-cursor');

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setHidden(false);
    };
    const over = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>('a, button, [role="button"], [data-cursor]');
      setHovering(Boolean(el));
      setLabel(el?.dataset.cursor ?? null);
    };
    const leave = () => setHidden(true);

    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerover', over, { passive: true });
    document.addEventListener('pointerleave', leave);
    return () => {
      document.documentElement.classList.remove('has-cursor');
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerover', over);
      document.removeEventListener('pointerleave', leave);
    };
  }, [x, y]);

  if (!enabled) return null;

  const size = label ? 84 : hovering ? 52 : 34;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[150]" style={{ opacity: hidden ? 0 : 1 }}>
      <motion.div
        className="absolute left-0 top-0 flex items-center justify-center rounded-full border"
        style={{ x: rx, y: ry, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: size,
          height: size,
          backgroundColor: label ? 'rgba(200,242,90,1)' : 'rgba(200,242,90,0)',
          borderColor: hovering ? 'rgba(200,242,90,0.9)' : 'rgba(237,234,227,0.35)',
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 26 }}
      >
        {label ? (
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-on-signal">{label}</span>
        ) : null}
      </motion.div>
      <motion.div
        className="absolute left-0 top-0 h-[6px] w-[6px] rounded-full bg-paper mix-blend-difference"
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
        animate={{ scale: label ? 0 : 1 }}
      />
    </div>
  );
}
