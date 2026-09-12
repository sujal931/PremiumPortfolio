'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { PROFILE } from '@/lib/data';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
} as const;

/* ─── Animated Counter ──────────────────────────── */
const AnimatedCounter = ({ target, suffix = '' }: { target: string; suffix?: string }) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);
  const numericPart = parseInt(target.replace(/[^0-9]/g, ''), 10);
  const hasPlus = target.includes('+');
  const isNumeric = !isNaN(numericPart) && numericPart > 0 && numericPart < 10000;

  useEffect(() => {
    if (!isInView || !isNumeric) return;
    let start = 0;
    const duration = 1500;
    const increment = numericPart / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= numericPart) {
        setCount(numericPart);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, numericPart, isNumeric]);

  return (
    <p
      ref={ref}
      style={{
        fontSize: '1.8rem',
        fontWeight: 800,
        background: 'linear-gradient(135deg, #8B5CF6, #22D3EE)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        marginBottom: 4,
      }}
    >
      {isNumeric ? count : target}{hasPlus && isNumeric ? '+' : ''}{suffix}
    </p>
  );
};

export default function About() {
  return (
    <section id="about" style={{ padding: '120px 24px', position: 'relative', overflow: 'hidden' }}>
      {/* Subtle blob */}
      <div
        style={{
          position: 'absolute',
          top: '10%',
          right: '-5%',
          width: '35%',
          height: '50%',
          background: 'radial-gradient(circle, rgba(34,211,238,0.07) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(60px)',
          pointerEvents: 'none',
        }}
      />

      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 60 }}
        >
          <span
            style={{
              width: 40,
              height: 2,
              background: 'linear-gradient(90deg, #8B5CF6, #22D3EE)',
              borderRadius: 2,
            }}
          />
          <span
            style={{
              fontSize: '0.78rem',
              fontWeight: 700,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              background: 'linear-gradient(135deg, #8B5CF6, #22D3EE)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            About Me
          </span>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            style={{ display: 'flex', flexDirection: 'column', gap: 32 }}
          >
            <h2
              style={{
                fontSize: 'clamp(2rem, 4vw, 3.2rem)',
                fontWeight: 800,
                letterSpacing: '-0.03em',
                color: '#fff',
                lineHeight: 1.15,
              }}
            >
              Crafting digital
              <br />
              <span
                style={{
                  background: 'linear-gradient(135deg, #8B5CF6, #22D3EE)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                experiences
              </span>{' '}
              that matter
            </h2>

            <p style={{ fontSize: '1.05rem', color: 'rgba(255,255,255,0.55)', lineHeight: 1.8 }}>
              {PROFILE.about}
            </p>

            {/* Stats with animated counters */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
              {[
                { num: '4', label: 'Professional Roles' },
                { num: '7+', label: 'Full-Scale Projects' },
                { num: 'GSSoC', label: 'Open Source Contributor' },
                { num: '2026', label: 'B.Tech CSE Graduate' },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{
                    borderColor: 'rgba(139,92,246,0.3)',
                    transform: 'translateY(-2px)',
                  }}
                  style={{
                    padding: '20px',
                    borderRadius: 16,
                    backgroundColor: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.07)',
                    transition: 'all 0.3s ease',
                  }}
                >
                  <AnimatedCounter target={stat.num} />
                  <p
                    style={{
                      fontSize: '0.78rem',
                      color: 'rgba(255,255,255,0.35)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                      fontWeight: 600,
                    }}
                  >
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <div>
              <motion.a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03, borderColor: 'rgba(139,92,246,0.7)' }}
                whileTap={{ scale: 0.97 }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '12px 28px',
                  borderRadius: 999,
                  border: '1px solid rgba(139,92,246,0.4)',
                  color: 'rgba(255,255,255,0.75)',
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  textDecoration: 'none',
                  backgroundColor: 'rgba(139,92,246,0.06)',
                  transition: 'all 0.25s',
                }}
              >
                View GitHub Profile →
              </motion.a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            style={{ position: 'relative', maxWidth: '400px', width: '100%', margin: '0 auto' }}
          >
            <div
              style={{
                position: 'relative',
                borderRadius: 24,
                overflow: 'hidden',
                border: '1px solid rgba(255,255,255,0.1)',
                boxShadow: '0 20px 50px rgba(0,0,0,0.7)',
              }}
            >
              <img
                src={PROFILE.avatar || "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&q=80"}
                alt={PROFILE.name}
                style={{
                  width: '100%',
                  height: 'auto',
                  display: 'block',
                  filter: 'brightness(0.95) saturate(1)',
                }}
              />
              {/* Gradient overlay */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(139,92,246,0.25) 0%, transparent 60%)',
                }}
              />
              {/* Experience badge */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 }}
                style={{
                  position: 'absolute',
                  bottom: 24,
                  left: 24,
                  padding: '12px 20px',
                  borderRadius: 14,
                  backgroundColor: 'rgba(5,5,5,0.85)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(139,92,246,0.3)',
                }}
              >
                <p
                  style={{
                    fontSize: '1.2rem',
                    fontWeight: 800,
                    background: 'linear-gradient(135deg, #8B5CF6, #22D3EE)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  B.Tech CSE
                </p>
                <p
                  style={{
                    fontSize: '0.72rem',
                    color: 'rgba(255,255,255,0.5)',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                  }}
                >
                  Class of 2026
                </p>
              </motion.div>

              {/* Location badge */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.7 }}
                style={{
                  position: 'absolute',
                  top: 24,
                  right: 24,
                  padding: '8px 14px',
                  borderRadius: 10,
                  backgroundColor: 'rgba(5,5,5,0.85)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(34,211,238,0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <span style={{ fontSize: '0.85rem' }}>📍</span>
                <span
                  style={{
                    fontSize: '0.72rem',
                    color: 'rgba(255,255,255,0.7)',
                    fontWeight: 600,
                    letterSpacing: '0.03em',
                  }}
                >
                  Kathmandu, Nepal
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
