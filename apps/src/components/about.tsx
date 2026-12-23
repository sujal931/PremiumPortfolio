import { CERTIFICATIONS, EDUCATION, KEY_ACHIEVEMENTS } from '@/lib/data';
import { SectionHeader } from '@/components/fx/motion';

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-16 bg-ink-2">
      <div className="mx-auto max-w-[1280px] px-5 py-16 md:px-10 md:py-24">
        <SectionHeader id="about-title" title="About me" />

        <div className="mt-8 grid gap-x-12 gap-y-14 lg:grid-cols-12">
          <div className="flex flex-col gap-5 text-lg leading-relaxed text-paper-dim lg:col-span-7">
            <p className="font-display text-[clamp(1.4rem,2.2vw,1.85rem)] font-medium leading-[1.3] tracking-[-0.025em] text-paper text-pretty">
              I care about everything between the click and the cluster: the interface, the service behind it, and the
              infrastructure that keeps it up.
            </p>
            <p className="max-w-[62ch] text-pretty">
              Today I&apos;m an Associate Software Engineer at Aurora Forge, building Spring Boot microservices and running
              them on Kubernetes with Rancher, ArgoCD, Keycloak, MinIO and Nexus.
            </p>
            <p className="max-w-[62ch] text-pretty">
              Before that I shipped Next.js products, Go and NestJS services and LangChain-powered chatbots at Baudhika,
              Infosys Springboard and OpenBlockAI. I like clean code, fast queries, and pipelines nobody has to think
              about.
            </p>
          </div>

          <dl className="flex flex-col gap-8 lg:col-span-5">
            <div>
              <dt className="font-medium text-signal">Education</dt>
              {EDUCATION.map((e) => (
                <dd key={e.institution} className="mt-2">
                  <p className="text-[17px] text-paper">{e.degree}</p>
                  <p className="mt-1 text-[15px] text-paper-dim">
                    {e.institution}, {e.period}
                  </p>
                </dd>
              ))}
            </div>
            <div>
              <dt className="font-medium text-signal">Community</dt>
              {KEY_ACHIEVEMENTS.map((a) => (
                <dd key={a.title} className="mt-2">
                  <p className="text-[17px] text-paper">{a.title}</p>
                  <p className="mt-1 text-[15px] text-paper-dim">{a.organizer}</p>
                </dd>
              ))}
            </div>
            <div>
              <dt className="font-medium text-signal">Certifications</dt>
              <dd className="mt-2 text-[17px] leading-relaxed text-paper">{CERTIFICATIONS.join(', ')}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
