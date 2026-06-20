'use client';

import { motion } from 'framer-motion';
import { PROFILE } from '@/lib/data';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
} as const;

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

            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
              {[
                { num: '3', label: 'Developer Internships' },
                { num: '6+', label: 'Full-Scale Projects' },
                { num: 'GSSoC', label: 'Open Source Contributor' },
                { num: '2026', label: 'B.Tech CSE Graduate' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  style={{
                    padding: '20px',
                    borderRadius: 16,
                    backgroundColor: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.07)',
                  }}
                >
                  <p
                    style={{
                      fontSize: '1.8rem',
                      fontWeight: 800,
                      background: 'linear-gradient(135deg, #8B5CF6, #22D3EE)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      marginBottom: 4,
                    }}
                  >
                    {stat.num}
                  </p>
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
                </div>
              ))}
            </div>

            {/* CTA */}
            <div>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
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
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(139,92,246,0.7)';
                  (e.currentTarget as HTMLElement).style.color = '#fff';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(139,92,246,0.4)';
                  (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.75)';
                }}
              >
                View GitHub Profile →
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            style={{ position: 'relative', maxWidth: '400px', width: '100%', margin: '0 auto' }}
          >
            {/* Glow ring */}
            <div
              style={{
                position: 'absolute',
                inset: -2,
                borderRadius: 28,
                background: 'linear-gradient(135deg, rgba(139,92,246,0.5), rgba(34,211,238,0.5))',
                padding: 2,
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: 26,
                  backgroundColor: '#080810',
                }}
              />
            </div>
            <div
              style={{
                position: 'relative',
                borderRadius: 24,
                overflow: 'hidden',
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
              <div
                style={{
                  position: 'absolute',
                  bottom: 24,
                  left: 24,
                  padding: '12px 20px',
                  borderRadius: 14,
                  backgroundColor: 'rgba(8,8,16,0.8)',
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
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
