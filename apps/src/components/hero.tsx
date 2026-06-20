'use client';

import { motion } from 'framer-motion';
import { PROFILE } from '@/lib/data';

const BlobBg = () => (
  <div
    style={{ position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 0, pointerEvents: 'none' }}
  >
    {/* Purple blob top-left */}
    <motion.div
      animate={{ scale: [1, 1.15, 1], x: [0, 40, 0], y: [0, 20, 0] }}
      transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      style={{
        position: 'absolute',
        top: '-15%',
        left: '-10%',
        width: '55%',
        height: '70%',
        background: 'radial-gradient(circle, rgba(139,92,246,0.28) 0%, transparent 70%)',
        borderRadius: '50%',
        filter: 'blur(40px)',
      }}
    />
    {/* Cyan blob bottom-right */}
    <motion.div
      animate={{ scale: [1, 1.2, 1], x: [0, -30, 0], y: [0, -40, 0] }}
      transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
      style={{
        position: 'absolute',
        bottom: '-10%',
        right: '-10%',
        width: '60%',
        height: '65%',
        background: 'radial-gradient(circle, rgba(34,211,238,0.2) 0%, transparent 70%)',
        borderRadius: '50%',
        filter: 'blur(40px)',
      }}
    />
    {/* Small purple accent mid */}
    <motion.div
      animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.8, 0.5] }}
      transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 6 }}
      style={{
        position: 'absolute',
        top: '50%',
        left: '55%',
        width: '20%',
        height: '25%',
        background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)',
        borderRadius: '50%',
        filter: 'blur(30px)',
      }}
    />
    {/* Subtle grid overlay */}
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundImage:
          'linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }}
    />
  </div>
);

export default function Hero() {
  return (
    <section
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 24px',
        overflow: 'hidden',
      }}
    >
      <BlobBg />

      <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', maxWidth: 780 }}>
        {/* Greeting badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            marginBottom: 28,
            padding: '8px 20px',
            borderRadius: 999,
            border: '1px solid rgba(139,92,246,0.35)',
            backgroundColor: 'rgba(139,92,246,0.08)',
            backdropFilter: 'blur(10px)',
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: '#22D3EE',
              display: 'inline-block',
              boxShadow: '0 0 8px #22D3EE',
            }}
          />
          <span
            style={{
              fontSize: '0.78rem',
              fontWeight: 600,
              letterSpacing: '0.1em',
              color: 'rgba(255,255,255,0.7)',
              textTransform: 'uppercase',
            }}
          >
            Available for new opportunities
          </span>
        </motion.div>

        {/* Greeting */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{
            fontSize: '1.25rem',
            fontWeight: 500,
            color: 'rgba(255,255,255,0.5)',
            marginBottom: 8,
            letterSpacing: '0.02em',
          }}
        >
          Hi there, I'm
        </motion.p>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          style={{
            fontSize: 'clamp(3rem, 8vw, 6rem)',
            fontWeight: 900,
            letterSpacing: '-0.04em',
            lineHeight: 1,
            marginBottom: 16,
            color: '#fff',
          }}
        >
          {PROFILE.name}
        </motion.h1>

        {/* Role with gradient */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          style={{
            fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
            fontWeight: 700,
            letterSpacing: '-0.02em',
            marginBottom: 28,
            background: 'linear-gradient(135deg, #8B5CF6, #22D3EE)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          {PROFILE.role}
        </motion.h2>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          style={{
            fontSize: '1.1rem',
            color: 'rgba(255,255,255,0.45)',
            lineHeight: 1.7,
            maxWidth: 560,
            margin: '0 auto 44px',
          }}
        >
          {PROFILE.tagline}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65 }}
          style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(139,92,246,0.5)' }}
            whileTap={{ scale: 0.97 }}
            style={{
              background: 'linear-gradient(135deg, #8B5CF6, #22D3EE)',
              color: '#fff',
              padding: '14px 34px',
              borderRadius: 999,
              fontSize: '0.95rem',
              fontWeight: 700,
              textDecoration: 'none',
              display: 'inline-block',
              letterSpacing: '0.02em',
            }}
          >
            View My Work
          </motion.a>
          <motion.a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            download
            whileHover={{ scale: 1.05, borderColor: 'rgba(34,211,238,0.6)', backgroundColor: 'rgba(34,211,238,0.06)' }}
            whileTap={{ scale: 0.97 }}
            style={{
              border: '1px solid rgba(34,211,238,0.35)',
              color: '#fff',
              padding: '14px 34px',
              borderRadius: 999,
              fontSize: '0.95rem',
              fontWeight: 600,
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              backgroundColor: 'rgba(34,211,238,0.02)',
              letterSpacing: '0.02em',
              transition: 'border-color 0.25s, background-color 0.25s',
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download Resume
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05, borderColor: 'rgba(139,92,246,0.6)' }}
            whileTap={{ scale: 0.97 }}
            style={{
              border: '1px solid rgba(139,92,246,0.35)',
              color: '#fff',
              padding: '14px 34px',
              borderRadius: 999,
              fontSize: '0.95rem',
              fontWeight: 600,
              textDecoration: 'none',
              display: 'inline-block',
              backgroundColor: 'rgba(139,92,246,0.06)',
              letterSpacing: '0.02em',
              transition: 'border-color 0.25s',
            }}
          >
            Get In Touch
          </motion.a>
        </motion.div>
 
        {/* Tech stack badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          style={{
            display: 'flex',
            gap: 12,
            justifyContent: 'center',
            flexWrap: 'wrap',
            marginTop: 56,
          }}
        >
          {['Next.js', 'React', 'TypeScript', 'Node.js', 'SQL', 'GenAI'].map((tech) => (
            <span
              key={tech}
              style={{
                padding: '5px 14px',
                borderRadius: 999,
                fontSize: '0.75rem',
                fontWeight: 500,
                color: 'rgba(255,255,255,0.4)',
                border: '1px solid rgba(255,255,255,0.08)',
                backgroundColor: 'rgba(255,255,255,0.02)',
                letterSpacing: '0.03em',
              }}
            >
              {tech}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        style={{
          position: 'absolute',
          bottom: 36,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 8,
        }}
      >
        <span
          style={{
            fontSize: '0.7rem',
            letterSpacing: '0.15em',
            color: 'rgba(255,255,255,0.25)',
            textTransform: 'uppercase',
          }}
        >
          scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            width: 1.5,
            height: 32,
            background: 'linear-gradient(to bottom, rgba(139,92,246,0.6), transparent)',
            borderRadius: 1,
          }}
        />
      </motion.div>
    </section>
  );
}
