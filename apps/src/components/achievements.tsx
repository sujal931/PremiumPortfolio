'use client';

import { motion } from 'framer-motion';
import { KEY_ACHIEVEMENTS, CERTIFICATIONS } from '@/lib/data';
import { Trophy, Award, CheckCircle2 } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
} as const;

export default function Achievements() {
  return (
    <section id="achievements" style={{ padding: '120px 24px', position: 'relative', overflow: 'hidden' }}>
      {/* Background radial accent */}
      <div
        style={{
          position: 'absolute',
          bottom: '10%',
          right: '-10%',
          width: '40%',
          height: '50%',
          background: 'radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(50px)',
          pointerEvents: 'none',
        }}
      />

      <div className="max-w-6xl mx-auto">
        {/* Section Label */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}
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
            Achievements
          </span>
        </motion.div>

        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          style={{ marginBottom: 60 }}
        >
          <h2
            style={{
              fontSize: 'clamp(2rem, 4vw, 3.2rem)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              color: '#fff',
              lineHeight: 1.15,
              marginBottom: 12,
            }}
          >
            Honors &{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #8B5CF6, #22D3EE)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Certifications
            </span>
          </h2>
          <p style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.4)', maxWidth: 450 }}>
            Highlights of hackathons, open source contributions, and verified professional courses.
          </p>
        </motion.div>

        {/* Double Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Achievements column (7cols) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <h3
              style={{
                fontSize: '1.25rem',
                fontWeight: 700,
                color: '#fff',
                marginBottom: 10,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <motion.span
                animate={{ rotate: [0, -10, 10, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 4 }}
                style={{ display: 'inline-flex' }}
              >
                <Trophy size={20} style={{ color: '#22D3EE' }} />
              </motion.span>
              Key Milestones
            </h3>

            {KEY_ACHIEVEMENTS.map((ach, idx) => (
              <motion.div
                key={ach.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.12 }}
                whileHover={{
                  borderColor: 'rgba(139,92,246,0.25)',
                  y: -3,
                }}
                style={{
                  padding: '28px',
                  borderRadius: 20,
                  backgroundColor: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  transition: 'all 0.3s ease',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {/* Shimmer overlay */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(90deg, transparent, rgba(139,92,246,0.03), transparent)',
                    backgroundSize: '200% 100%',
                    animation: 'shimmer 5s ease-in-out infinite',
                    pointerEvents: 'none',
                  }}
                />

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12, position: 'relative' }}>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#fff' }}>
                    {ach.title}
                  </h4>
                  <span
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      color: '#22D3EE',
                      padding: '4px 10px',
                      borderRadius: 6,
                      backgroundColor: 'rgba(34,211,238,0.08)',
                      border: '1px solid rgba(34,211,238,0.2)',
                      flexShrink: 0,
                    }}
                  >
                    {idx === 0 ? 'Hackathon' : 'Open Source'}
                  </span>
                </div>
                <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.4)', fontWeight: 600, marginBottom: 10, position: 'relative' }}>
                  Organized by: {ach.organizer}
                </p>
                <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.6, position: 'relative' }}>
                  {ach.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Certifications column (5cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <h3
              style={{
                fontSize: '1.25rem',
                fontWeight: 700,
                color: '#fff',
                marginBottom: 10,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <motion.span
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                style={{ display: 'inline-flex' }}
              >
                <Award size={20} style={{ color: '#8B5CF6' }} />
              </motion.span>
              Professional Certifications
            </h3>

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              style={{
                padding: '28px',
                borderRadius: 20,
                backgroundColor: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.06)',
                display: 'flex',
                flexDirection: 'column',
                gap: 18,
              }}
            >
              {CERTIFICATIONS.map((cert, i) => (
                <motion.div
                  key={cert}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  whileHover={{
                    x: 4,
                    backgroundColor: 'rgba(139,92,246,0.04)',
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    paddingBottom: 14,
                    borderBottom: '1px solid rgba(255,255,255,0.04)',
                    borderRadius: 8,
                    padding: '10px 12px 14px',
                    transition: 'all 0.3s ease',
                    cursor: 'default',
                  }}
                >
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    style={{ color: '#8B5CF6', flexShrink: 0 }}
                  >
                    <CheckCircle2 size={18} />
                  </motion.div>
                  <span
                    style={{
                      fontSize: '0.95rem',
                      fontWeight: 600,
                      color: 'rgba(255,255,255,0.75)',
                    }}
                  >
                    {cert}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
