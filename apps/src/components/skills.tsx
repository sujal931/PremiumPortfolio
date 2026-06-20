'use client';

import { motion } from 'framer-motion';
import { SKILLS, DEPLOYMENT, LIBRARIES } from '@/lib/data';
import { Code2, Terminal, Layout, Sparkles, Cpu } from 'lucide-react';

const CategoryIcon = ({ category }: { category: string }) => {
  const style = { color: 'rgba(255,255,255,0.8)' };
  switch (category) {
    case 'Languages':
      return <Code2 size={20} style={style} />;
    case 'Frameworks':
      return <Cpu size={20} style={style} />;
    case 'Developer Tools':
      return <Terminal size={20} style={style} />;
    case 'GenAI':
      return <Sparkles size={20} style={style} />;
    default:
      return <Layout size={20} style={style} />;
  }
};

export default function Skills() {
  const categories = Array.from(new Set(SKILLS.map((s) => s.category)));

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

        {/* Skill cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {categories.map((cat, ci) => (
            <motion.div
              key={cat}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: ci * 0.1 }}
              style={{
                padding: '28px',
                borderRadius: 20,
                backgroundColor: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
                transition: 'border-color 0.3s',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(139,92,246,0.3)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.07)';
              }}
            >
              {/* Category header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
                <div
                  style={{
                    padding: '8px',
                    borderRadius: 10,
                    background:
                      'linear-gradient(135deg, rgba(139,92,246,0.2), rgba(34,211,238,0.1))',
                    border: '1px solid rgba(139,92,246,0.2)',
                  }}
                >
                  <CategoryIcon category={cat} />
                </div>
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
              </div>

              {/* Skills */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                {SKILLS.filter((s) => s.category === cat).map((skill) => (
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
                          background: 'linear-gradient(135deg, #8B5CF6, #22D3EE)',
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
                      }}
                    >
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 }}
                        style={{
                          height: '100%',
                          borderRadius: 99,
                          background: 'linear-gradient(90deg, #8B5CF6, #22D3EE)',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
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
              {LIBRARIES.map((t) => (
                <span
                  key={t}
                  style={{
                    padding: '6px 14px',
                    borderRadius: 999,
                    fontSize: '0.78rem',
                    fontWeight: 500,
                    color: 'rgba(255,255,255,0.45)',
                    border: '1px solid rgba(255,255,255,0.07)',
                    backgroundColor: 'rgba(255,255,255,0.02)',
                  }}
                >
                  {t}
                </span>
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
              {DEPLOYMENT.map((t) => (
                <span
                  key={t}
                  style={{
                    padding: '6px 14px',
                    borderRadius: 999,
                    fontSize: '0.78rem',
                    fontWeight: 500,
                    color: 'rgba(255,255,255,0.45)',
                    border: '1px solid rgba(255,255,255,0.07)',
                    backgroundColor: 'rgba(255,255,255,0.02)',
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
