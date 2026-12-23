import { Fragment } from 'react';
import { EXPERIENCE } from '@/lib/data';
import { SectionHeader } from '@/components/fx/motion';

/* Make the numbers in each bullet read first: 15,000+, 99.9%, 6+, 40% … */
function Emphasize({ text }: { text: string }) {
  const parts = text.split(/(?<![A-Za-z\d])(\d[\d,.]*(?:\+|%))/g);
  return (
    <>
      {parts.map((part, i) =>
        /^\d[\d,.]*(?:\+|%)$/.test(part) ? (
          <span key={i} className="font-medium text-paper">
            {part}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="mx-auto max-w-[1280px] scroll-mt-16 px-5 py-16 md:px-10 md:py-24">
      <SectionHeader
        id="experience-title"
        title="Experience"
        aside="Four teams in a year, from intern pull requests to owning production services."
      />

      <ol className="mt-12 border-t border-line">
        {EXPERIENCE.map((job) => (
          <li key={job.company} className="grid gap-x-12 gap-y-5 border-b border-line py-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <h3 className="text-2xl leading-tight text-paper">{job.company}</h3>
              <p className="mt-1.5 text-[17px] text-paper">{job.role}</p>
              <p className={`mt-3 text-[15px] ${job.period.includes('Present') ? 'text-signal' : 'text-paper-dim'}`}>{job.period}</p>
              <p className="mt-0.5 text-[15px] text-paper-mute">{job.location}</p>
            </div>
            <div className="md:col-span-8">
              <ul className="flex max-w-[70ch] list-disc flex-col gap-3 pl-5 text-[16.5px] leading-relaxed text-paper-dim marker:text-paper-mute">
                {job.highlights.map((h) => (
                  <li key={h} className="text-pretty">
                    <Emphasize text={h} />
                  </li>
                ))}
              </ul>
              <p className="mt-5 pl-5 text-[15px] text-paper-mute">
                <span className="sr-only">Tech stack: </span>
                {job.techStack.join(', ')}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
