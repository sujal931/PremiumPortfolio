/*
 * Selected work: one large lead project, a grid of screenshot cards, then a short text list.
 * Card layout (brand-coloured panel with the product cropped at its lower edge) follows
 * 21st.dev "Portfolio Showcase Grid" by uiable
 * (https://21st.dev/@uiable/components/block-portfolio-9).
 */

import { ArrowUpRight, Plus } from 'lucide-react';
import { PROJECTS, type Project } from '@/lib/data';
import { Reveal, SectionHeader } from '@/components/fx/motion';
import { GithubIcon } from '@/components/fx/icons';

const hasLink = (href: string) => Boolean(href) && href !== '#';

function Shot({ project, className = '', eager = false }: { project: Project; className?: string; eager?: boolean }) {
  const picture = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={project.shot}
      alt={`Screenshot of ${project.title}`}
      width={1280}
      height={800}
      loading={eager ? 'eager' : 'lazy'}
      className="w-full rounded-t-lg shadow-[0_20px_50px_-12px_rgb(0_0_0/0.55)] transition-transform duration-300 ease-out group-hover/shot:-translate-y-2 motion-reduce:transform-none"
    />
  );
  const panel = `group/shot block overflow-hidden rounded-2xl px-5 pt-6 sm:px-9 sm:pt-10 ${className}`;
  return hasLink(project.link) ? (
    <a href={project.link} target="_blank" rel="noreferrer" aria-label={`Open ${project.title}`} className={panel} style={{ backgroundColor: project.tint }}>
      {picture}
    </a>
  ) : (
    <div className={panel} style={{ backgroundColor: project.tint }}>
      {picture}
    </div>
  );
}

function Links({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap gap-x-6">
      {hasLink(project.link) ? (
        <a
          href={project.link}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-11 items-center gap-1.5 font-medium text-paper underline decoration-signal decoration-2 underline-offset-[6px] transition-colors duration-200 hover:text-signal"
        >
          Visit site
          <span className="sr-only">: {project.title}</span>
          <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      ) : null}
      {hasLink(project.github) ? (
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-11 items-center gap-2 text-paper-dim transition-colors duration-200 hover:text-paper"
        >
          <GithubIcon size={17} />
          Source code
          <span className="sr-only">: {project.title}</span>
        </a>
      ) : null}
    </div>
  );
}

function Highlights({ items }: { items: string[] }) {
  return (
    <ul className="flex max-w-[62ch] list-disc flex-col gap-2.5 pl-5 text-[16px] leading-relaxed text-paper-dim marker:text-signal">
      {items.map((h) => (
        <li key={h} className="text-pretty">
          {h}
        </li>
      ))}
    </ul>
  );
}

function More({ items }: { items: string[] }) {
  return (
    <details className="group/more">
      <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 text-paper-dim transition-colors duration-200 hover:text-paper [&::-webkit-details-marker]:hidden">
        <Plus size={17} aria-hidden="true" className="transition-transform duration-200 group-open/more:rotate-45" />
        What I built
      </summary>
      <div className="pb-2 pt-3">
        <Highlights items={items} />
      </div>
    </details>
  );
}

const Stack = ({ tags }: { tags: string[] }) => <p className="text-[15px] text-paper-mute">{tags.join(', ')}</p>;

export default function Projects() {
  const [lead, ...cards] = PROJECTS.filter((p) => p.shot);
  const rest = PROJECTS.filter((p) => !p.shot);

  return (
    <section id="work" aria-labelledby="work-title" className="mx-auto max-w-[1280px] scroll-mt-16 px-5 py-16 md:px-10 md:py-24">
      <SectionHeader
        id="work-title"
        title="Selected work"
        aside={`${PROJECTS.length} products across learning, booking, AI and business tools. Most are live, so you can open them and try them.`}
      />

      <Reveal className="mt-12">
        <article className="grid items-center gap-x-12 gap-y-7 lg:grid-cols-12">
          <Shot project={lead} eager className="lg:col-span-7" />
          <div className="lg:col-span-5">
            <h3 className="text-[clamp(2rem,3.4vw,2.75rem)] leading-tight text-paper">{lead.title}</h3>
            <p className="mt-1 text-paper-mute">{lead.subtitle}</p>
            <p className="mt-4 text-lg leading-relaxed text-paper text-pretty">{lead.description}</p>
            <div className="mt-5">
              <Highlights items={lead.highlights} />
            </div>
            <div className="mt-5">
              <Stack tags={lead.tags} />
            </div>
            <div className="mt-3">
              <Links project={lead} />
            </div>
          </div>
        </article>
      </Reveal>

      <ul className="mt-16 grid items-start gap-x-8 gap-y-14 md:grid-cols-2">
        {cards.map((p) => (
          <li key={p.title}>
            <Reveal>
              <article>
                <Shot project={p} />
                <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-[1.75rem] leading-tight text-paper">{p.title}</h3>
                  <p className="text-[15px] text-paper-mute">{p.subtitle}</p>
                </div>
                <p className="mt-3 text-[17px] leading-relaxed text-paper-dim text-pretty">{p.description}</p>
                <div className="mt-3">
                  <Stack tags={p.tags} />
                </div>
                <div className="mt-2 flex flex-wrap items-start gap-x-6">
                  <Links project={p} />
                  <More items={p.highlights} />
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>

      <h3 className="mt-20 text-2xl text-paper">Also built</h3>
      <ul className="mt-5 border-t border-line">
        {rest.map((p) => (
          <li key={p.title} className="grid gap-x-8 gap-y-3 border-b border-line py-7 md:grid-cols-12">
            <div className="md:col-span-4">
              <h4 className="text-xl text-paper">{p.title}</h4>
              <p className="mt-1 text-[15px] text-paper-mute">{p.subtitle}</p>
            </div>
            <div className="md:col-span-8">
              <p className="max-w-[62ch] text-[17px] leading-relaxed text-paper-dim text-pretty">{p.description}</p>
              <div className="mt-2">
                <Stack tags={p.tags} />
              </div>
              <div className="mt-1 flex flex-wrap items-start gap-x-6">
                <Links project={p} />
                <More items={p.highlights} />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
