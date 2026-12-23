import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Page not found',
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-svh max-w-[1440px] flex-col justify-between px-5 py-8 md:px-10 md:py-10">
      <Link href="/" className="self-start py-2 text-sm font-medium text-paper transition-colors duration-200 hover:text-signal">
        Sujal Gupta
      </Link>

      <div className="py-16">
        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-paper-mute">Error 404</p>
        <h1 className="mt-6 max-w-[12ch] font-display text-[clamp(3rem,10vw,8.5rem)] leading-[0.95] tracking-[-0.055em] text-paper">
          Page not found.
        </h1>
        <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-paper-dim">
          The link may be old, or the address may have a typo. Everything on this site is on the home page.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex h-12 items-center rounded-full bg-signal px-6 text-[15px] font-medium text-on-signal transition-colors duration-200 hover:bg-paper hover:text-ink"
          >
            Go to the home page
          </Link>
          <Link
            href="/#work"
            className="group inline-flex h-12 items-center gap-2 rounded-full border border-line-strong px-6 text-[15px] text-paper transition-colors duration-200 hover:border-paper"
          >
            See my work
            <ArrowUpRight
              size={16}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </div>

      <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-paper-mute">Kathmandu, Nepal</p>
    </main>
  );
}
