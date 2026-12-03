'use client';

import { ArrowUp } from 'lucide-react';
import { useLocalTime } from '@/components/fx/use-local-time';

export default function Footer() {
  const time = useLocalTime();
  return (
    <footer className="relative mx-auto max-w-[1440px] overflow-hidden px-5 pb-8 md:px-10">
      <div className="grid grid-cols-2 gap-6 border-t border-line pt-6 font-mono text-[11px] uppercase tracking-[0.08em] text-paper-mute md:grid-cols-4">
        <p>© 2026 Sujal Gupta</p>
        <p suppressHydrationWarning>Kathmandu {time || '--:--'} (UTC+5:45)</p>
        <p className="hidden md:block">Designed &amp; built in Next.js</p>
        <a href="#top" className="group flex items-center gap-2 justify-self-end text-paper hover:text-signal">
          Back to top
          <ArrowUp size={14} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5" />
        </a>
      </div>
      <p
        aria-hidden="true"
        className="pointer-events-none mt-10 select-none whitespace-nowrap text-center font-display text-[clamp(3.5rem,16vw,16rem)] leading-[0.8] tracking-[-0.06em] text-paper/[0.06]"
      >
        Sujal Gupta
      </p>
    </footer>
  );
}
