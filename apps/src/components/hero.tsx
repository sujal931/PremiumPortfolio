import { ArrowDown, ArrowDownToLine } from 'lucide-react';
import { PROFILE, STATS } from '@/lib/data';
import { GithubIcon, LinkedinIcon } from '@/components/fx/icons';

export default function Hero() {
  return (
    <section id="top" aria-label="Introduction" className="mx-auto max-w-[1280px] px-5 pb-16 pt-28 md:px-10 md:pb-20 md:pt-32">
      <div className="grid items-center gap-x-12 gap-y-14 lg:grid-cols-12">
        <div className="rise lg:col-span-7">
          <p className="flex items-center gap-3 text-[15px] text-paper">
            <span className="live-dot" aria-hidden="true" />
            Available for new roles
          </p>
          <h1 className="mt-6 font-display text-paper">
            <span className="block text-[clamp(3.25rem,8.4vw,6.75rem)] leading-[0.95] tracking-[-0.045em]">Sujal Gupta</span>
            <span className="sr-only">, </span>
            <span className="mt-4 block text-[clamp(1.4rem,2.6vw,2.1rem)] font-medium leading-tight tracking-[-0.02em] text-signal">
              Full-Stack &amp; DevOps Engineer
            </span>
          </h1>
          <p className="mt-6 max-w-[50ch] text-lg leading-relaxed text-paper-dim text-pretty md:text-xl md:leading-relaxed">
            I build products end to end: Next.js interfaces, Spring Boot and Go services, and the Kubernetes setup they
            run on. Based in Kathmandu, open to relocating to Delhi NCR.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex h-13 items-center gap-2.5 rounded-full bg-signal px-6 text-base font-medium text-on-signal transition-colors duration-200 hover:bg-paper"
            >
              See my work
              <ArrowDown size={18} aria-hidden="true" />
            </a>
            <a
              href={PROFILE.resumeUrl}
              download
              className="inline-flex h-13 items-center gap-2.5 rounded-full border border-line-strong px-6 text-base text-paper transition-colors duration-200 hover:border-paper"
            >
              Résumé
              <ArrowDownToLine size={17} aria-hidden="true" />
            </a>
            <span className="flex gap-1">
              {[
                { label: 'GitHub', href: PROFILE.github, icon: <GithubIcon size={20} /> },
                { label: 'LinkedIn', href: PROFILE.linkedin, icon: <LinkedinIcon size={20} /> },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="grid h-12 w-12 place-items-center rounded-full text-paper-dim transition-colors duration-200 hover:bg-ink-3 hover:text-paper"
                >
                  {s.icon}
                </a>
              ))}
            </span>
          </div>
        </div>

        <div className="rise relative w-full max-w-[420px] lg:col-span-5 lg:justify-self-end" style={{ animationDelay: '0.08s' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={PROFILE.avatar}
            alt="Portrait of Sujal Gupta"
            width={1000}
            height={1250}
            fetchPriority="high"
            className="aspect-[4/5] w-full rounded-2xl object-cover"
          />
        </div>
      </div>

      <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-line pt-10 md:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} className="flex flex-col-reverse justify-end gap-2">
            <dt className="max-w-[24ch] text-[15px] leading-snug text-paper-dim">{s.label}</dt>
            <dd className="font-display text-[clamp(2.25rem,4vw,3.25rem)] font-semibold leading-none tracking-[-0.04em] text-paper">
              {s.value.toLocaleString('en-US')}
              {s.suffix}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
