'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { CERTIFICATIONS, EDUCATION, KEY_ACHIEVEMENTS, PROFILE } from '@/lib/data';
import { Reveal, SectionHeader } from '@/components/fx/motion';

export default function About() {
  const photoRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: photoRef, offset: ['start end', 'end start'] });
  // Gentle parallax that only ever moves the image up from its top edge, so the head is never cropped.
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '-6%']);

  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto max-w-[1440px] px-5 py-28 md:px-10 md:py-40">
      <SectionHeader id="about-title" index="02" label="About" title="The whole path of a request." italic={['whole', 'request.']} />

      <div className="mt-16 grid grid-cols-12 gap-x-6 gap-y-14 md:mt-24">
        {/* photo */}
        <Reveal className="col-span-12 sm:col-span-8 md:col-span-5 lg:col-span-4">
          <figure>
            <div ref={photoRef} className="group relative aspect-[4/5] overflow-hidden rounded-lg bg-ink-3">
              <motion.img
                src={PROFILE.avatar}
                alt="Portrait of Sujal Gupta"
                loading="lazy"
                style={{ y: imgY }}
                className="absolute inset-x-0 top-0 h-[108%] w-full object-cover object-[50%_12%] transition-[scale] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
              />
              <span className="absolute bottom-3 left-3 rounded-full bg-ink/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-paper backdrop-blur">
                Kathmandu · NP
              </span>
            </div>
            <figcaption className="mt-3 flex justify-between font-mono text-[11px] uppercase tracking-[0.08em] text-paper-mute">
              <span>Sujal Gupta</span>
              <span>B.Tech CSE ’26</span>
            </figcaption>
          </figure>
        </Reveal>

        {/* story */}
        <div className="col-span-12 md:col-span-7 md:col-start-6 lg:col-span-7 lg:col-start-6">
          <Reveal>
            <p className="font-display text-[clamp(1.6rem,2.7vw,2.5rem)] leading-[1.18] tracking-[-0.035em] text-paper text-pretty">
              I&apos;m an engineer who cares about everything between the click and the cluster — the{' '}
              <em>interface</em>, the <em>service</em> behind it, and the <em>infrastructure</em> that keeps it up.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-6 text-[17px] leading-relaxed text-paper-dim md:grid-cols-2 md:gap-8">
            <Reveal delay={0.05}>
              <p className="text-pretty">
                Today I&apos;m an Associate Software Engineer at <span className="text-paper">Aurora Forge</span>, building
                Spring Boot microservices and running them on Kubernetes with Rancher, ArgoCD, Keycloak, MinIO and Nexus.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-pretty">
                Before that I shipped Next.js products, Go and NestJS services and LangChain-powered chatbots at
                Baudhika, Infosys Springboard and OpenBlockAI. I like clean code, fast queries, and pipelines nobody has
                to think about.
              </p>
            </Reveal>
          </div>

          {/* facts */}
          <dl className="mt-16 grid gap-x-8 gap-y-10 border-t border-line pt-8 sm:grid-cols-2">
            <Reveal>
              <dt className="eyebrow">Education</dt>
              {EDUCATION.map((e) => (
                <dd key={e.institution} className="mt-4">
                  <p className="text-paper">{e.degree}</p>
                  <p className="mt-1 text-sm text-paper-dim">{e.institution}</p>
                  <p className="mt-1 font-mono text-xs text-paper-mute">{e.period}</p>
                </dd>
              ))}
            </Reveal>
            <Reveal delay={0.05}>
              <dt className="eyebrow">Recognition</dt>
              {KEY_ACHIEVEMENTS.map((a) => (
                <dd key={a.title} className="mt-4">
                  <p className="text-paper">{a.title}</p>
                  <p className="mt-1 text-sm text-paper-dim">{a.organizer}</p>
                </dd>
              ))}
            </Reveal>
            <Reveal delay={0.1} className="sm:col-span-2">
              <dt className="eyebrow">Certifications</dt>
              <dd className="mt-4 flex flex-wrap gap-2">
                {CERTIFICATIONS.map((c) => (
                  <span key={c} className="rounded-full border border-line px-3 py-1.5 text-sm text-paper-dim">
                    {c}
                  </span>
                ))}
              </dd>
            </Reveal>
          </dl>
        </div>
      </div>
    </section>
  );
}
