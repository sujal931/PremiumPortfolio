'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROJECTS } from '@/lib/data';
import { ExternalLink } from 'lucide-react';

const GithubIcon = () => (
  <svg width={16} height={16} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
  </svg>
);

/* ─── 3D Tilt + Spotlight Card ──────────────────── */
const ProjectCard = ({ project, index }: { project: typeof PROJECTS[0]; index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -6;
    const rotateY = ((x - centerX) / centerX) * 6;
    setTilt({ rotateX, rotateY });
    setSpotlight({ x: (x / rect.width) * 100, y: (y / rect.height) * 100, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
    setSpotlight({ x: 50, y: 50, opacity: 0 });
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.45, delay: index * 0.07 }}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        position: 'relative',
        borderRadius: 20,
        overflow: 'hidden',
        perspective: 800,
        transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transition: 'transform 0.15s ease-out',
        willChange: 'transform',
      }}
    >
      <div
        style={{
          backgroundColor: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.07)',
          borderRadius: 20,
          overflow: 'hidden',
          position: 'relative',
          aspectRatio: '16/9',
          transition: 'border-color 0.4s',
        }}
      >
        {/* Spotlight cursor follow glow */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 3,
            pointerEvents: 'none',
            opacity: spotlight.opacity,
            transition: 'opacity 0.3s',
            background: `radial-gradient(circle 200px at ${spotlight.x}% ${spotlight.y}%, rgba(139,92,246,0.15), transparent 70%)`,
          }}
        />

        <img
          src={project.image}
          alt={project.title}
          style={{
            width: '100%',
            height: '100%',
            objectFit: project.image.includes('logo') ? 'contain' : 'cover',
            opacity: project.image.includes('logo') ? 0.85 : 0.5,
            backgroundColor: project.image.includes('logo')
              ? (project.image.includes('esg') || project.image.includes('worknet360') ? '#000000' : (project.image.includes('deadgpt') || project.image.includes('voxvista') ? '#050505' : '#ffffff'))
              : 'transparent',
            transition: 'opacity 0.5s, transform 0.6s',
            transform: project.image.includes('esg') ? 'scale(1.25)' : 'scale(1)',
          }}
          onMouseEnter={(e) => {
            const isLogo = project.image.includes('logo');
            const isEsg = project.image.includes('esg');
            (e.currentTarget as HTMLElement).style.opacity = isLogo ? '1' : '0.8';
            (e.currentTarget as HTMLElement).style.transform = isEsg
              ? 'scale(1.3)'
              : (isLogo ? 'scale(1.03)' : 'scale(1.05)');
          }}
          onMouseLeave={(e) => {
            const isLogo = project.image.includes('logo');
            const isEsg = project.image.includes('esg');
            (e.currentTarget as HTMLElement).style.opacity = isLogo ? '0.85' : '0.5';
            (e.currentTarget as HTMLElement).style.transform = isEsg ? 'scale(1.25)' : 'scale(1)';
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(to top, rgba(5,5,5,0.98) 0%, rgba(5,5,5,0.55) 55%, rgba(5,5,5,0.05) 100%)',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            zIndex: 2,
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 10 }}>
            {project.tags.map((tag) => (
              <span
                key={tag}
                style={{
                  fontSize: '0.65rem',
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  padding: '2px 9px',
                  borderRadius: 999,
                  backgroundColor: 'rgba(139,92,246,0.18)',
                  border: '1px solid rgba(139,92,246,0.3)',
                  color: 'rgba(255,255,255,0.65)',
                }}
              >
                {tag}
              </span>
            ))}
          </div>
          <h3
            style={{
              fontSize: '1.35rem',
              fontWeight: 800,
              color: '#fff',
              letterSpacing: '-0.02em',
              marginBottom: 6,
            }}
          >
            {project.title}
          </h3>
          <p
            style={{
              fontSize: '0.83rem',
              color: 'rgba(255,255,255,0.48)',
              lineHeight: 1.6,
              marginBottom: 16,
            }}
          >
            {project.description}
          </p>
          <div style={{ display: 'flex', gap: 16 }}>
            {project.link !== '#' && (
              <motion.a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, color: '#67E8F9' }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  color: '#22D3EE',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                }}
              >
                <ExternalLink size={14} /> Live Demo
              </motion.a>
            )}
            {project.github !== '#' && (
              <motion.a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, color: '#8B5CF6' }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  color: 'rgba(255,255,255,0.5)',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                }}
              >
                <GithubIcon /> Source
              </motion.a>
            )}
          </div>
        </div>
      </div>

      {/* Animated gradient border on hover */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: 20,
          padding: 1,
          background: `linear-gradient(135deg, rgba(139,92,246,${spotlight.opacity * 0.4}), rgba(34,211,238,${spotlight.opacity * 0.3}))`,
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
          pointerEvents: 'none',
          transition: 'opacity 0.3s',
          zIndex: 4,
        }}
      />
    </motion.div>
  );
};

export default function Projects() {
  const allTags = ['All', ...Array.from(new Set(PROJECTS.flatMap((p) => p.tags)))];
  const [activeTag, setActiveTag] = useState('All');
  const filtered =
    activeTag === 'All' ? PROJECTS : PROJECTS.filter((p) => p.tags.includes(activeTag));

  return (
    <section
      id="projects"
      style={{ padding: '120px 24px', position: 'relative', overflow: 'hidden' }}
    >
      <div
        style={{
          position: 'absolute',
          bottom: '5%',
          left: '-5%',
          width: '40%',
          height: '50%',
          background: 'radial-gradient(circle, rgba(139,92,246,0.07) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(60px)',
          pointerEvents: 'none',
        }}
      />

      <div className="max-w-6xl mx-auto">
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
            Selected Works
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-8"
          style={{ marginBottom: 52 }}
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
            Projects I&apos;ve{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #8B5CF6, #22D3EE)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              built
            </span>
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {allTags.map((tag) => (
              <motion.button
                key={tag}
                onClick={() => setActiveTag(tag)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  padding: '7px 18px',
                  borderRadius: 999,
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.25s',
                  background:
                    activeTag === tag
                      ? 'linear-gradient(135deg, #8B5CF6, #22D3EE)'
                      : 'rgba(255,255,255,0.04)',
                  color: activeTag === tag ? '#fff' : 'rgba(255,255,255,0.45)',
                  border: activeTag === tag ? 'none' : '1px solid rgba(255,255,255,0.09)',
                }}
              >
                {tag}
              </motion.button>
            ))}
          </div>
        </motion.div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard key={project.title} project={project} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
