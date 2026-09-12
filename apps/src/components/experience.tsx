'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { EXPERIENCE, EDUCATION } from '@/lib/data';
import { Briefcase, GraduationCap, Calendar, MapPin } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
} as const;

export default function Experience() {
  const [activeTab, setActiveTab] = useState<'work' | 'education'>('work');

  return (
    <section id="experience" style={{ padding: '120px 24px', position: 'relative', overflow: 'hidden' }}>
      {/* Dynamic Background Blob */}
      <div
        style={{
          position: 'absolute',
          top: '30%',
          left: '-10%',
          width: '40%',
          height: '60%',
          background: 'radial-gradient(circle, rgba(34,211,238,0.06) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(50px)',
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
            Journey
          </span>
        </motion.div>

        {/* Section title & tab switcher */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          className="flex flex-col md:flex-row md:items-end justify-between gap-8"
          style={{ marginBottom: 60 }}
        >
          <div>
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
              My{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #8B5CF6, #22D3EE)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Experience
              </span>{' '}
              & Education
            </h2>
            <p style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.4)', maxWidth: 450 }}>
              A timeline of my professional journey, industry roles, and academic background.
            </p>
          </div>

          {/* Toggle buttons */}
          <div
            style={{
              display: 'flex',
              padding: 4,
              borderRadius: 999,
              backgroundColor: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.08)',
              width: 'fit-content',
            }}
          >
            {[
              { id: 'work', label: 'Work Experience', icon: Briefcase },
              { id: 'education', label: 'Education', icon: GraduationCap },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as 'work' | 'education')}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '10px 24px',
                    borderRadius: 999,
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'color 0.25s',
                    backgroundColor: isActive ? 'transparent' : 'transparent',
                    border: 'none',
                    color: isActive ? '#fff' : 'rgba(255,255,255,0.45)',
                    position: 'relative',
                  }}
                >
                  {isActive && (
                    <motion.div
                      layoutId="active-tab-indicator"
                      style={{
                        position: 'absolute',
                        inset: 0,
                        borderRadius: 999,
                        background: 'linear-gradient(135deg, #8B5CF6, #22D3EE)',
                        zIndex: 0,
                      }}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Icon size={16} />
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Timeline body */}
        <div style={{ position: 'relative', maxWidth: '900px' }}>
          {/* Central line connector */}
          <div
            style={{
              position: 'absolute',
              left: 19,
              top: 8,
              bottom: 8,
              width: 2,
              background: 'linear-gradient(to bottom, rgba(139,92,246,0.3) 0%, rgba(34,211,238,0.3) 70%, transparent 100%)',
            }}
          />

          <AnimatePresence mode="wait">
            {activeTab === 'work' ? (
              <motion.div
                key="work-timeline"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                style={{ display: 'flex', flexDirection: 'column', gap: 40 }}
              >
                {EXPERIENCE.map((exp, index) => (
                  <motion.div
                    key={exp.company + index}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.12 }}
                    style={{ position: 'relative', paddingLeft: 56 }}
                  >
                    {/* Timeline bullet icon with glow */}
                    <motion.div
                      animate={{
                        boxShadow: [
                          '0 0 15px rgba(139,92,246,0.4)',
                          '0 0 25px rgba(139,92,246,0.6)',
                          '0 0 15px rgba(139,92,246,0.4)',
                        ],
                      }}
                      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                      style={{
                        position: 'absolute',
                        left: 0,
                        top: 4,
                        width: 40,
                        height: 40,
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #8B5CF6, #22D3EE)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '4px solid #050505',
                        zIndex: 2,
                      }}
                    >
                      <Briefcase size={16} color="#fff" />
                    </motion.div>

                    {/* Timeline Content Card */}
                    <motion.div
                      whileHover={{
                        borderColor: 'rgba(139,92,246,0.25)',
                        y: -3,
                      }}
                      style={{
                        padding: '28px',
                        borderRadius: 20,
                        backgroundColor: 'rgba(255,255,255,0.02)',
                        border: '1px solid rgba(255,255,255,0.06)',
                        boxShadow: '0 10px 30px -15px rgba(0,0,0,0.5)',
                        transition: 'all 0.3s ease',
                        position: 'relative',
                        overflow: 'hidden',
                      }}
                    >
                      {/* Shimmer sweep on hover (CSS-based) */}
                      <div
                        style={{
                          position: 'absolute',
                          inset: 0,
                          background: 'linear-gradient(90deg, transparent, rgba(139,92,246,0.04), transparent)',
                          backgroundSize: '200% 100%',
                          animation: 'shimmer 4s ease-in-out infinite',
                          pointerEvents: 'none',
                          opacity: 0.5,
                        }}
                      />

                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-2" style={{ marginBottom: 16, position: 'relative' }}>
                        <div>
                          <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#fff', letterSpacing: '-0.01em' }}>
                            {exp.role}
                          </h3>
                          <p style={{ fontSize: '0.95rem', fontWeight: 600, color: '#22D3EE', marginTop: 2 }}>
                            {exp.company}
                          </p>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'flex-end' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem' }}>
                            <Calendar size={14} />
                            <span>{exp.period}</span>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'rgba(255,255,255,0.3)', fontSize: '0.78rem' }}>
                            <MapPin size={12} />
                            <span>{exp.location}</span>
                          </div>
                        </div>
                      </div>

                      {/* Bullet Highlights */}
                      <ul style={{ paddingLeft: 18, listStyleType: 'disc', color: 'rgba(255,255,255,0.6)', fontSize: '0.92rem', lineHeight: 1.7, display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 20, position: 'relative' }}>
                        {exp.highlights.map((item, hi) => (
                          <li key={hi}>{item}</li>
                        ))}
                      </ul>

                      {/* Tech stack badges */}
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, position: 'relative' }}>
                        {exp.techStack.map((tech) => (
                          <span
                            key={tech}
                            style={{
                              fontSize: '0.7rem',
                              fontWeight: 600,
                              letterSpacing: '0.05em',
                              padding: '3px 10px',
                              borderRadius: 999,
                              backgroundColor: 'rgba(139,92,246,0.08)',
                              border: '1px solid rgba(139,92,246,0.2)',
                              color: 'rgba(255,255,255,0.7)',
                              transition: 'all 0.3s ease',
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="education-timeline"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                style={{ display: 'flex', flexDirection: 'column', gap: 40 }}
              >
                {EDUCATION.map((edu, index) => (
                  <motion.div
                    key={edu.institution + index}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.12 }}
                    style={{ position: 'relative', paddingLeft: 56 }}
                  >
                    {/* Timeline bullet icon with glow */}
                    <motion.div
                      animate={{
                        boxShadow: [
                          '0 0 15px rgba(139,92,246,0.4)',
                          '0 0 25px rgba(139,92,246,0.6)',
                          '0 0 15px rgba(139,92,246,0.4)',
                        ],
                      }}
                      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                      style={{
                        position: 'absolute',
                        left: 0,
                        top: 4,
                        width: 40,
                        height: 40,
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #8B5CF6, #22D3EE)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '4px solid #050505',
                        zIndex: 2,
                      }}
                    >
                      <GraduationCap size={18} color="#fff" />
                    </motion.div>

                    {/* Timeline Content Card */}
                    <motion.div
                      whileHover={{
                        borderColor: 'rgba(139,92,246,0.25)',
                        y: -3,
                      }}
                      style={{
                        padding: '28px',
                        borderRadius: 20,
                        backgroundColor: 'rgba(255,255,255,0.02)',
                        border: '1px solid rgba(255,255,255,0.06)',
                        boxShadow: '0 10px 30px -15px rgba(0,0,0,0.5)',
                        transition: 'all 0.3s ease',
                      }}
                    >
                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-2" style={{ marginBottom: 12 }}>
                        <div>
                          <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#fff', letterSpacing: '-0.01em' }}>
                            {edu.degree}
                          </h3>
                          <p style={{ fontSize: '0.95rem', fontWeight: 600, color: '#22D3EE', marginTop: 2 }}>
                            {edu.institution}
                          </p>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem' }}>
                          <Calendar size={14} />
                          <span>{edu.period}</span>
                        </div>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'rgba(255,255,255,0.45)', fontSize: '0.88rem' }}>
                        <MapPin size={14} />
                        <span>{edu.location}</span>
                      </div>
                    </motion.div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
