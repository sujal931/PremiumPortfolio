'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Send, MapPin, Phone } from 'lucide-react';
import { PROFILE } from '@/lib/data';

const GithubIcon = () => (
  <svg width={20} height={20} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg width={20} height={20} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  // Reset form fields on pageshow (cache reload) or when redirecting back from Formspree
  useEffect(() => {
    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        const form = document.getElementById('contactForm') as HTMLFormElement | null;
        if (form) {
          form.reset();
        }
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
      }
    };

    window.addEventListener('pageshow', handlePageShow);

    const handleLoad = () => {
      const form = document.getElementById('contactForm') as HTMLFormElement | null;
      if (form) {
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.get('success') || document.referrer.includes('formspree')) {
          form.reset();
          setName('');
          setEmail('');
          setSubject('');
          setMessage('');
        }
      }
    };

    if (document.readyState === 'complete') {
      handleLoad();
    } else {
      window.addEventListener('load', handleLoad);
    }

    return () => {
      window.removeEventListener('pageshow', handlePageShow);
      window.removeEventListener('load', handleLoad);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('https://formspree.io/f/mpwlrzwp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
        }),
      });

      if (response.ok) {
        setSubmitStatus('success');
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
        const form = document.getElementById('contactForm') as HTMLFormElement | null;
        if (form) {
          form.reset();
        }
      } else {
        setSubmitStatus('error');
      }
    } catch (err) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      // Auto-hide success/error status after 5 seconds
      setTimeout(() => {
        setSubmitStatus('idle');
      }, 5000);
    }
  };

  return (
    <section
      id="contact"
      style={{ padding: '120px 24px', position: 'relative', overflow: 'hidden' }}
    >
      {/* Blobs */}
      <div
        style={{
          position: 'absolute',
          bottom: '0%',
          left: '10%',
          width: '40%',
          height: '50%',
          background: 'radial-gradient(circle, rgba(34,211,238,0.07) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(60px)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '10%',
          right: '5%',
          width: '30%',
          height: '40%',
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
            Get In Touch
          </span>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            style={{ display: 'flex', flexDirection: 'column', gap: 32 }}
          >
            <div>
              <h2
                style={{
                  fontSize: 'clamp(2rem, 4vw, 3.2rem)',
                  fontWeight: 800,
                  letterSpacing: '-0.03em',
                  color: '#fff',
                  lineHeight: 1.15,
                  marginBottom: 16,
                }}
              >
                Let&apos;s{' '}
                <span
                  style={{
                    background: 'linear-gradient(135deg, #8B5CF6, #22D3EE)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  Work Together
                </span>
              </h2>
              <p style={{ fontSize: '1.05rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.7 }}>
                Have a project in mind or just want to say hi? My inbox is always open. I&apos;ll
                get back to you within 24 hours.
              </p>
            </div>

            {/* Contact info cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {[
                {
                  icon: <Mail size={20} />,
                  label: 'Email',
                  value: PROFILE.email,
                  href: `mailto:${PROFILE.email}`,
                },
                {
                  icon: <Phone size={20} />,
                  label: 'Phone',
                  value: PROFILE.phone,
                  href: `tel:${PROFILE.phone}`,
                },
                {
                  icon: <MapPin size={20} />,
                  label: 'Location',
                  value: PROFILE.location || 'Kathmandu, Nepal',
                  href: null,
                },
              ].map((item) => (
                <div
                  key={item.label}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                    padding: '16px 20px',
                    borderRadius: 14,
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
                  <div
                    style={{
                      padding: 10,
                      borderRadius: 10,
                      background:
                        'linear-gradient(135deg, rgba(139,92,246,0.2), rgba(34,211,238,0.1))',
                      border: '1px solid rgba(139,92,246,0.2)',
                      color: 'rgba(255,255,255,0.7)',
                      flexShrink: 0,
                    }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <p
                      style={{
                        fontSize: '0.7rem',
                        color: 'rgba(255,255,255,0.3)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                        fontWeight: 600,
                        marginBottom: 2,
                      }}
                    >
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        style={{
                          fontSize: '0.9rem',
                          color: 'rgba(255,255,255,0.75)',
                          textDecoration: 'none',
                          transition: 'color 0.2s',
                        }}
                        onMouseEnter={(e) => {
                          (e.currentTarget as HTMLElement).style.color = '#22D3EE';
                        }}
                        onMouseLeave={(e) => {
                          (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.75)';
                        }}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.75)', whiteSpace: 'pre-line' }}>
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social links */}
            <div>
              <p
                style={{
                  fontSize: '0.72rem',
                  color: 'rgba(255,255,255,0.25)',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  marginBottom: 14,
                }}
              >
                Find me on
              </p>
              <div style={{ display: 'flex', gap: 12 }}>
                {[
                  { href: PROFILE.github, icon: <GithubIcon />, color: '#8B5CF6' },
                  { href: PROFILE.linkedin, icon: <LinkedinIcon />, color: '#22D3EE' },
                ].map((s, i) => (
                  <a
                    key={i}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      padding: '10px',
                      borderRadius: 12,
                      backgroundColor: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.07)',
                      color: 'rgba(255,255,255,0.45)',
                      transition: 'all 0.25s',
                      display: 'flex',
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor = s.color;
                      (e.currentTarget as HTMLElement).style.color = s.color;
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.07)';
                      (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.45)';
                    }}
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            style={{
              padding: '36px',
              borderRadius: 24,
              backgroundColor: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.07)',
              backdropFilter: 'blur(10px)',
            }}
          >
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff', marginBottom: 28 }}>
              Send me a message
            </h3>
            <form
              id="contactForm"
              action="https://formspree.io/f/mpwlrzwp"
              method="POST"
              onSubmit={handleSubmit}
              style={{ display: 'flex', flexDirection: 'column', gap: 18 }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label
                    style={{
                      fontSize: '0.72rem',
                      color: 'rgba(255,255,255,0.35)',
                      fontWeight: 600,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      display: 'block',
                      marginBottom: 8,
                    }}
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    placeholder="John Doe"
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      borderRadius: 12,
                      backgroundColor: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      color: '#fff',
                      fontSize: '0.9rem',
                      outline: 'none',
                      boxSizing: 'border-box',
                      transition: 'border-color 0.25s',
                    }}
                    onFocus={(e) => {
                      (e.target as HTMLElement).style.borderColor = 'rgba(139,92,246,0.5)';
                    }}
                    onBlur={(e) => {
                      (e.target as HTMLElement).style.borderColor = 'rgba(255,255,255,0.08)';
                    }}
                  />
                </div>
                <div>
                  <label
                    style={{
                      fontSize: '0.72rem',
                      color: 'rgba(255,255,255,0.35)',
                      fontWeight: 600,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      display: 'block',
                      marginBottom: 8,
                    }}
                  >
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="john@example.com"
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      borderRadius: 12,
                      backgroundColor: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      color: '#fff',
                      fontSize: '0.9rem',
                      outline: 'none',
                      boxSizing: 'border-box',
                      transition: 'border-color 0.25s',
                    }}
                    onFocus={(e) => {
                      (e.target as HTMLElement).style.borderColor = 'rgba(139,92,246,0.5)';
                    }}
                    onBlur={(e) => {
                      (e.target as HTMLElement).style.borderColor = 'rgba(255,255,255,0.08)';
                    }}
                  />
                </div>
              </div>

              <div>
                <label
                  style={{
                    fontSize: '0.72rem',
                    color: 'rgba(255,255,255,0.35)',
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    display: 'block',
                    marginBottom: 8,
                  }}
                >
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Project Inquiry"
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: 12,
                    backgroundColor: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    color: '#fff',
                    fontSize: '0.9rem',
                    outline: 'none',
                    boxSizing: 'border-box',
                    transition: 'border-color 0.25s',
                  }}
                  onFocus={(e) => {
                    (e.target as HTMLElement).style.borderColor = 'rgba(139,92,246,0.5)';
                  }}
                  onBlur={(e) => {
                    (e.target as HTMLElement).style.borderColor = 'rgba(255,255,255,0.08)';
                  }}
                />
              </div>

              <div>
                <label
                  style={{
                    fontSize: '0.72rem',
                    color: 'rgba(255,255,255,0.35)',
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    display: 'block',
                    marginBottom: 8,
                  }}
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  rows={5}
                  placeholder="Tell me about your project..."
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: 12,
                    backgroundColor: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    color: '#fff',
                    fontSize: '0.9rem',
                    outline: 'none',
                    resize: 'none',
                    boxSizing: 'border-box',
                    transition: 'border-color 0.25s',
                  }}
                  onFocus={(e) => {
                    (e.target as HTMLElement).style.borderColor = 'rgba(139,92,246,0.5)';
                  }}
                  onBlur={(e) => {
                    (e.target as HTMLElement).style.borderColor = 'rgba(255,255,255,0.08)';
                  }}
                />
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={isSubmitting ? {} : { scale: 1.02, boxShadow: '0 0 30px rgba(139,92,246,0.4)' }}
                whileTap={isSubmitting ? {} : { scale: 0.98 }}
                style={{
                  width: '100%',
                  padding: '14px',
                  borderRadius: 12,
                  background: isSubmitting 
                    ? 'rgba(255,255,255,0.1)' 
                    : 'linear-gradient(135deg, #8B5CF6, #22D3EE)',
                  color: isSubmitting ? 'rgba(255,255,255,0.3)' : '#fff',
                  fontSize: '0.9rem',
                  fontWeight: 700,
                  border: 'none',
                  cursor: isSubmitting ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  letterSpacing: '0.03em',
                }}
              >
                {isSubmitting ? (
                  <>
                    Sending...
                    <svg
                      className="animate-spin"
                      style={{
                        width: 17,
                        height: 17,
                      }}
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle style={{ opacity: 0.25 }} cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path style={{ opacity: 0.75 }} fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                  </>
                ) : (
                  <>
                    Send Message <Send size={17} />
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Floating Notification */}
      <AnimatePresence>
        {submitStatus !== 'idle' && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'fixed',
              bottom: 24,
              right: 24,
              zIndex: 9999,
              padding: '16px 24px',
              borderRadius: 16,
              background: submitStatus === 'success'
                ? 'linear-gradient(135deg, rgba(16,185,129,0.95), rgba(5,150,105,0.98))'
                : 'linear-gradient(135deg, rgba(239,68,68,0.95), rgba(220,38,38,0.98))',
              border: submitStatus === 'success'
                ? '1px solid rgba(16,185,129,0.3)'
                : '1px solid rgba(239,68,68,0.3)',
              boxShadow: submitStatus === 'success'
                ? '0 10px 30px rgba(16,185,129,0.3)'
                : '0 10px 30px rgba(239,68,68,0.3)',
              backdropFilter: 'blur(8px)',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              maxWidth: 380,
            }}
          >
            {submitStatus === 'success' ? (
              <>
                <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} style={{ flexShrink: 0 }}>
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <div>
                  <h4 style={{ fontWeight: 700, fontSize: '0.95rem', margin: 0 }}>Success!</h4>
                  <p style={{ margin: '2px 0 0 0', fontSize: '0.8rem', opacity: 0.9 }}>
                    Your message has been sent successfully.
                  </p>
                </div>
              </>
            ) : (
              <>
                <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} style={{ flexShrink: 0 }}>
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                <div>
                  <h4 style={{ fontWeight: 700, fontSize: '0.95rem', margin: 0 }}>Error</h4>
                  <p style={{ margin: '2px 0 0 0', fontSize: '0.8rem', opacity: 0.9 }}>
                    Failed to send message. Please try again.
                  </p>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
