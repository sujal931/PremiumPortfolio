'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '@/lib/data';
import { EASE } from '@/components/fx/motion';
import { useLocalTime } from '@/components/fx/use-local-time';
import { GithubIcon, LinkedinIcon } from '@/components/fx/icons';

const LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'stack', label: 'Stack' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>('');
  const time = useLocalTime();
  const menuBtn = useRef<HTMLButtonElement>(null);

  /* Hide on scroll down, reveal on scroll up. */
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (y < window.innerHeight * 0.6) setActive('');
      setHidden(y > last && y > 400);
      last = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Track which section is in view. */
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  /* Mobile menu: lock scroll + Escape to close. */
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        menuBtn.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: hidden && !open ? -100 : 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: EASE }}
        className={`fixed inset-x-0 top-0 z-[90] transition-colors duration-300 ${
          scrolled && !open ? 'border-b border-line bg-ink/75 backdrop-blur-md' : 'border-b border-transparent'
        }`}
      >
        <nav aria-label="Primary" className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:h-[72px] md:px-10">
          <a href="#top" className="group flex items-center gap-3" aria-label="Sujal Gupta — back to top">
            <span className="grid h-9 w-9 place-items-center rounded-full border border-line-strong accent text-lg text-paper transition-colors duration-300 group-hover:border-signal group-hover:text-signal">
              S
            </span>
            <span className="hidden text-sm text-paper sm:inline">Sujal Gupta</span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {LINKS.map((l, i) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  aria-current={active === l.id ? 'location' : undefined}
                  className={`group relative flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm transition-colors duration-200 ${
                    active === l.id ? 'text-paper' : 'text-paper-dim hover:text-paper'
                  }`}
                >
                  <span className="font-mono text-[10px] text-paper-mute">0{i + 1}</span>
                  {l.label}
                  {active === l.id ? (
                    <motion.span
                      layoutId="nav-dot"
                      className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-signal"
                    />
                  ) : null}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <span className="hidden font-mono text-xs text-paper-mute md:inline" suppressHydrationWarning>
              KTM {time || '--:--'}
            </span>
            <a
              href="#contact"
              className="hidden items-center gap-2 rounded-full bg-paper px-4 py-2 text-sm font-medium text-ink transition-colors duration-200 hover:bg-signal sm:inline-flex"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-ink" aria-hidden="true" />
              Let&apos;s talk
            </a>
            <button
              ref={menuBtn}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="flex h-11 items-center gap-2 rounded-full border border-line-strong px-4 font-mono text-xs uppercase tracking-[0.08em] text-paper lg:hidden"
            >
              {open ? 'Close' : 'Menu'}
              <span className="relative block h-2.5 w-3.5" aria-hidden="true">
                <span
                  className={`absolute left-0 h-px w-full bg-current transition-transform duration-300 ${open ? 'top-1 rotate-45' : 'top-0'}`}
                />
                <span
                  className={`absolute left-0 h-px w-full bg-current transition-transform duration-300 ${open ? 'top-1 -rotate-45' : 'top-2'}`}
                />
              </span>
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.6, ease: EASE }}
            className="fixed inset-0 z-[85] flex flex-col justify-between bg-ink-2 px-5 pb-8 pt-28 lg:hidden"
          >
            <ul className="flex flex-col">
              {LINKS.map((l, i) => (
                <li key={l.id} className="overflow-hidden border-b border-line">
                  <motion.a
                    href={`#${l.id}`}
                    onClick={() => setOpen(false)}
                    initial={{ y: '100%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.7, ease: EASE, delay: 0.15 + i * 0.05 }}
                    className="flex items-baseline justify-between py-3 font-display text-[clamp(2.5rem,11vw,4rem)] leading-none text-paper"
                  >
                    {l.label}
                    <span className="font-mono text-xs text-paper-mute">0{i + 1}</span>
                  </motion.a>
                </li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex items-end justify-between gap-6"
            >
              <a href={`mailto:${PROFILE.email}`} className="text-sm text-paper-dim underline decoration-line-strong underline-offset-4">
                {PROFILE.email}
              </a>
              <div className="flex gap-2">
                <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="grid h-11 w-11 place-items-center rounded-full border border-line-strong text-paper">
                  <GithubIcon />
                </a>
                <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid h-11 w-11 place-items-center rounded-full border border-line-strong text-paper">
                  <LinkedinIcon />
                </a>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
