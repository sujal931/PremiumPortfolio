'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SKILLS, DEPLOYMENT, LIBRARIES } from '@/lib/data';
import { Code2, Terminal, Layout, Sparkles, Cpu, Cloud } from 'lucide-react';

const CategoryIcon = ({ category }: { category: string }) => {
  const style = { color: 'rgba(255,255,255,0.8)' };
  switch (category) {
    case 'Languages':
      return <Code2 size={20} style={style} />;
    case 'Frameworks':
      return <Cpu size={20} style={style} />;
    case 'Developer Tools':
      return <Terminal size={20} style={style} />;
    case 'DevOps & Cloud':
      return <Cloud size={20} style={style} />;
    case 'GenAI':
      return <Sparkles size={20} style={style} />;
    default:
      return <Layout size={20} style={style} />;
  }
};

const CATEGORY_COLORS: Record<string, { from: string; to: string }> = {
  'Languages': { from: '#8B5CF6', to: '#A78BFA' },
  'Frameworks': { from: '#22D3EE', to: '#67E8F9' },
  'Developer Tools': { from: '#F59E0B', to: '#FBBF24' },
  'DevOps & Cloud': { from: '#10B981', to: '#34D399' },
  'GenAI': { from: '#EC4899', to: '#F472B6' },
};

export default function Skills() {
  const categories = Array.from(new Set(SKILLS.map((s) => s.category)));
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const filteredCategories = activeCategory ? [activeCategory] : categories;

  return (
    <section
      id="skills"
      style={{ padding: '120px 24px', position: 'relative', overflow: 'hidden' }}
    >
      <div
        style={{
          position: 'absolute',
          top: '10%',
          right: '-5%',
          width: '35%',
          height: '50%',
          background: 'radial-gradient(circle, rgba(139,92,246,0.07) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(60px)',
          pointerEvents: 'none',
        }}
      />

      <div className="max-w-6xl mx-auto">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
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
            Skills
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          style={{ marginBottom: 40 }}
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
            My{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #8B5CF6, #22D3EE)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Technical Arsenal
            </span>
          </h2>
          <p style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.4)', maxWidth: 480 }}>
            Tools and technologies I use to bring ideas to life.
          </p>
        </motion.div>

        {/* Category filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 40 }}
        >
          <button
            onClick={() => setActiveCategory(null)}
            style={{
              padding: '7px 18px',
              borderRadius: 999,
              fontSize: '0.8rem',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.25s',
              background: !activeCategory
                ? 'linear-gradient(135deg, #8B5CF6, #22D3EE)'
                : 'rgba(255,255,255,0.04)',
              color: !activeCategory ? '#fff' : 'rgba(255,255,255,0.45)',
              border: !activeCategory ? 'none' : '1px solid rgba(255,255,255,0.09)',
            }}
          >
            All
          </button>
          {categories.map((cat) => {
            const colors = CATEGORY_COLORS[cat] || { from: '#8B5CF6', to: '#22D3EE' };
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(isActive ? null : cat)}
                style={{
                  padding: '7px 18px',
                  borderRadius: 999,
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.25s',
                  background: isActive
                    ? `linear-gradient(135deg, ${colors.from}, ${colors.to})`
                    : 'rgba(255,255,255,0.04)',
                  color: isActive ? '#fff' : 'rgba(255,255,255,0.45)',
                  border: isActive ? 'none' : '1px solid rgba(255,255,255,0.09)',
                }}
              >
                {cat}
              </button>
            );
          })}
        </motion.div>

        {/* Skill cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <AnimatePresence mode="popLayout">
            {filteredCategories.map((cat, ci) => {
              const colors = CATEGORY_COLORS[cat] || { from: '#8B5CF6', to: '#22D3EE' };
              return (
                <motion.div
                  key={cat}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5, delay: ci * 0.08 }}
                  whileHover={{ borderColor: `${colors.from}44` }}
                  style={{
                    padding: '28px',
                    borderRadius: 20,
                    backgroundColor: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.07)',
                    transition: 'border-color 0.3s',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  {/* Subtle top gradient accent */}
                  <div
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      height: 2,
                      background: `linear-gradient(90deg, ${colors.from}, ${colors.to})`,
                      opacity: 0.6,
                    }}
                  />

                  {/* Category header */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
                    <motion.div
                      animate={{ y: [0, -4, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: ci * 0.5 }}
                      style={{
                        padding: '8px',
                        borderRadius: 10,
                        background: `linear-gradient(135deg, ${colors.from}33, ${colors.to}1A)`,
                        border: `1px solid ${colors.from}33`,
                      }}
                    >
                      <CategoryIcon category={cat} />
                    </motion.div>
                    <h3
                      style={{
                        fontSize: '1rem',
                        fontWeight: 700,
                        color: '#fff',
                        letterSpacing: '-0.01em',
                      }}
                    >
                      {cat}
                    </h3>
                    <span
                      style={{
                        fontSize: '0.68rem',
                        fontWeight: 600,
                        color: colors.from,
                        padding: '2px 8px',
                        borderRadius: 99,
                        backgroundColor: `${colors.from}15`,
                        marginLeft: 'auto',
                      }}
                    >
                      {SKILLS.filter((s) => s.category === cat).length} skills
                    </span>
                  </div>

                  {/* Skills */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                    {SKILLS.filter((s) => s.category === cat).map((skill, si) => (
                      <div key={skill.name}>
                        <div
                          style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}
                        >
                          <span
                            style={{
                              fontSize: '0.875rem',
                              fontWeight: 600,
                              color: 'rgba(255,255,255,0.75)',
                            }}
                          >
                            {skill.name}
                          </span>
                          <span
                            style={{
                              fontSize: '0.78rem',
                              fontWeight: 700,
                              background: `linear-gradient(135deg, ${colors.from}, ${colors.to})`,
                              WebkitBackgroundClip: 'text',
                              WebkitTextFillColor: 'transparent',
                            }}
                          >
                            {skill.level}%
                          </span>
                        </div>
                        <div
                          style={{
                            height: 5,
                            backgroundColor: 'rgba(255,255,255,0.06)',
                            borderRadius: 99,
                            overflow: 'hidden',
                            position: 'relative',
                          }}
                        >
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 + si * 0.05 }}
                            style={{
                              height: '100%',
                              borderRadius: 99,
                              background: `linear-gradient(90deg, ${colors.from}, ${colors.to})`,
                              position: 'relative',
                            }}
                          >
                            {/* Glow trail */}
                            <div
                              style={{
                                position: 'absolute',
                                right: 0,
                                top: -3,
                                width: 12,
                                height: 12,
                                borderRadius: '50%',
                                backgroundColor: colors.to,
                                boxShadow: `0 0 10px ${colors.to}, 0 0 20px ${colors.from}66`,
                                opacity: 0.8,
                              }}
                            />
                          </motion.div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Tech badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          style={{ marginTop: 48, display: 'flex', flexDirection: 'column', gap: 24 }}
        >
          <div>
            <p
              style={{
                fontSize: '0.75rem',
                color: 'rgba(255,255,255,0.25)',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                marginBottom: 12,
              }}
            >
              Libraries & Utilities
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {LIBRARIES.map((t, i) => (
                <motion.span
                  key={t}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  whileHover={{
                    borderColor: 'rgba(139,92,246,0.4)',
                    backgroundColor: 'rgba(139,92,246,0.06)',
                    scale: 1.05,
                  }}
                  style={{
                    padding: '6px 14px',
                    borderRadius: 999,
                    fontSize: '0.78rem',
                    fontWeight: 500,
                    color: 'rgba(255,255,255,0.45)',
                    border: '1px solid rgba(255,255,255,0.07)',
                    backgroundColor: 'rgba(255,255,255,0.02)',
                    cursor: 'default',
                    transition: 'all 0.3s ease',
                  }}
                >
                  {t}
                </motion.span>
              ))}
            </div>
          </div>

          <div>
            <p
              style={{
                fontSize: '0.75rem',
                color: 'rgba(255,255,255,0.25)',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                marginBottom: 12,
              }}
            >
              Deployment & Platforms
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {DEPLOYMENT.map((t, i) => (
                <motion.span
                  key={t}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  whileHover={{
                    borderColor: 'rgba(34,211,238,0.4)',
                    backgroundColor: 'rgba(34,211,238,0.06)',
                    scale: 1.05,
                  }}
                  style={{
                    padding: '6px 14px',
                    borderRadius: 999,
                    fontSize: '0.78rem',
                    fontWeight: 500,
                    color: 'rgba(255,255,255,0.45)',
                    border: '1px solid rgba(255,255,255,0.07)',
                    backgroundColor: 'rgba(255,255,255,0.02)',
                    cursor: 'default',
                    transition: 'all 0.3s ease',
                  }}
                >
                  {t}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
