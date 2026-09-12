'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { PROFILE } from '@/lib/data';

/* ─── 4-Point Sparkle Star Component ─────────────── */
const SparkleStar = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 0C12 6.627 6.627 12 0 12C6.627 12 12 17.373 12 24C12 17.373 17.373 12 24 12C17.373 12 12 6.627 12 0Z"
      fill="#FFFFFF"
    />
  </svg>
);

/* ─── Realistic Twinkling Starfield (Pure Black Background) ─── */
const StarField = () => {
  // 70 micro twinkling stars
  const [stars] = useState(() =>
    Array.from({ length: 70 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2.2 + 1,
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 4,
      minOpacity: Math.random() * 0.15 + 0.05,
      maxOpacity: Math.random() * 0.65 + 0.35,
    }))
  );

  // 14 prominent shining 4-point sparkle stars
  const [sparkleStars] = useState(() =>
    Array.from({ length: 14 }, (_, i) => ({
      id: i,
      x: (i * 7.1 + (i % 2 === 0 ? 3 : 5)) % 94 + 3,
      y: (i * 13.7 + 10) % 85 + 5,
      size: (i % 3 === 0 ? 12 : i % 3 === 1 ? 9 : 7),
      duration: 2.8 + (i % 4) * 0.7,
      delay: (i * 0.6) % 3.5,
    }))
  );

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
        backgroundColor: '#000000',
      }}
    >
      {/* 70 micro twinkling stars */}
      {stars.map((s) => (
        <motion.div
          key={s.id}
          animate={{
            opacity: [s.minOpacity, s.maxOpacity, s.minOpacity],
            scale: [0.8, 1.3, 0.8],
          }}
          transition={{
            duration: s.duration,
            repeat: Infinity,
            delay: s.delay,
            ease: 'easeInOut',
          }}
          style={{
            position: 'absolute',
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            borderRadius: '50%',
            backgroundColor: '#ffffff',
            boxShadow: `0 0 ${s.size * 3}px rgba(255,255,255,0.95)`,
          }}
        />
      ))}

      {/* 14 prominent 4-point shining sparkle stars */}
      {sparkleStars.map((s) => (
        <motion.div
          key={s.id}
          animate={{
            opacity: [0.15, 1, 0.15],
            scale: [0.35, 1.15, 0.35],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: s.duration,
            repeat: Infinity,
            delay: s.delay,
            ease: 'easeInOut',
          }}
          style={{
            position: 'absolute',
            left: `${s.x}%`,
            top: `${s.y}%`,
            filter: 'drop-shadow(0 0 6px rgba(255,255,255,0.9)) drop-shadow(0 0 12px rgba(255,255,255,0.5))',
          }}
        >
          <SparkleStar size={s.size} />
        </motion.div>
      ))}

      {/* Gentle shooting star streak */}
      <motion.div
        animate={{
          x: [-100, 800],
          y: [-60, 600],
          opacity: [0, 0.9, 0],
        }}
        transition={{
          duration: 2.2,
          repeat: Infinity,
          repeatDelay: 8,
          delay: 2,
          ease: 'easeOut',
        }}
        style={{
          position: 'absolute',
          top: '18%',
          left: '15%',
          width: 150,
          height: 1.5,
          background: 'linear-gradient(90deg, transparent, #ffffff, transparent)',
          transform: 'rotate(40deg)',
          filter: 'drop-shadow(0 0 4px #ffffff)',
        }}
      />
    </div>
  );
};

/* ─── Typing Effect Hook ────────────────────────── */
const useTypingEffect = (roles: string[], typeSpeed = 80, deleteSpeed = 50, pauseTime = 2000) => {
  const [displayText, setDisplayText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const tick = useCallback(() => {
    const currentRole = roles[roleIndex];

    if (!isDeleting) {
      setDisplayText(currentRole.substring(0, displayText.length + 1));
      if (displayText.length + 1 === currentRole.length) {
        setTimeout(() => setIsDeleting(true), pauseTime);
        return;
      }
    } else {
      setDisplayText(currentRole.substring(0, displayText.length - 1));
      if (displayText.length - 1 === 0) {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
        return;
      }
    }
  }, [displayText, isDeleting, roleIndex, roles, pauseTime]);

  useEffect(() => {
    const speed = isDeleting ? deleteSpeed : typeSpeed;
    const timer = setTimeout(tick, speed);
    return () => clearTimeout(timer);
  }, [tick, isDeleting, typeSpeed, deleteSpeed]);

  return displayText;
};

const ROLES = ['Full-Stack Developer', 'DevOps Engineer', 'AI Developer', 'Software Engineer'];

export default function Hero() {
  const typedText = useTypingEffect(ROLES, 80, 40, 2200);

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
        backgroundColor: '#000000',
      }}
    >
      <StarField />

      <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', maxWidth: 780 }}>
        {/* Greeting badge */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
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
              animation: 'glow-pulse 2s ease-in-out infinite',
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
          Hi there, I&apos;m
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

        {/* Typing role with gradient */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          style={{
            fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
            fontWeight: 700,
            letterSpacing: '-0.02em',
            marginBottom: 28,
            minHeight: '1.3em',
          }}
        >
          <span
            style={{
              background: 'linear-gradient(135deg, #8B5CF6, #22D3EE)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            {typedText}
          </span>
          <span
            style={{
              display: 'inline-block',
              width: 3,
              height: 'clamp(1.5rem, 4vw, 2.5rem)',
              marginLeft: 4,
              verticalAlign: 'text-bottom',
              background: 'linear-gradient(135deg, #8B5CF6, #22D3EE)',
              borderRadius: 2,
              animation: 'typing-cursor 1s ease-in-out infinite',
            }}
          />
        </motion.div>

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
            whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(139,92,246,0.5), 0 0 80px rgba(34,211,238,0.2)' }}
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
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <span style={{ position: 'relative', zIndex: 1 }}>View My Work</span>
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

        {/* Tech stack badges with staggered animation */}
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
          {['Spring Boot', 'Next.js', 'React', 'TypeScript', 'Kubernetes', 'GenAI'].map((tech, i) => (
            <motion.span
              key={tech}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.2 + i * 0.1 }}
              whileHover={{
                borderColor: 'rgba(139,92,246,0.5)',
                backgroundColor: 'rgba(139,92,246,0.08)',
                scale: 1.05,
              }}
              style={{
                padding: '5px 14px',
                borderRadius: 999,
                fontSize: '0.75rem',
                fontWeight: 500,
                color: 'rgba(255,255,255,0.4)',
                border: '1px solid rgba(255,255,255,0.08)',
                backgroundColor: 'rgba(255,255,255,0.02)',
                letterSpacing: '0.03em',
                cursor: 'default',
                transition: 'all 0.3s ease',
              }}
            >
              {tech}
            </motion.span>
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
