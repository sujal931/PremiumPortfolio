import { DEPLOYMENT, LIBRARIES, SKILLS, type Skill } from '@/lib/data';
import { SectionHeader } from '@/components/fx/motion';

const byCat = (c: Skill['category']) => SKILLS.filter((s) => s.category === c).map((s) => s.name);

const GROUPS = [
  { title: 'Languages', items: byCat('Languages') },
  { title: 'Frameworks', items: byCat('Frameworks') },
  { title: 'DevOps & Cloud', items: byCat('DevOps & Cloud') },
  { title: 'GenAI', items: byCat('GenAI') },
  { title: 'Hosting & storage', items: DEPLOYMENT },
  { title: 'Libraries', items: LIBRARIES },
  { title: 'Daily tools', items: byCat('Developer Tools') },
];

export default function Skills() {
  return (
    <section id="stack" aria-labelledby="stack-title" className="mx-auto max-w-[1280px] scroll-mt-16 px-5 pb-16 pt-4 md:px-10 md:pb-24">
      <SectionHeader id="stack-title" title="Tools I use" aside="What I reach for, grouped by the job it does." />

      <dl className="mt-10">
        {GROUPS.map((g) => (
          <div key={g.title} className="grid gap-x-12 gap-y-3 border-t border-line py-6 md:grid-cols-12 md:items-baseline">
            <dt className="font-display text-xl font-semibold tracking-[-0.03em] text-paper md:col-span-4">{g.title}</dt>
            <dd className="md:col-span-8">
              <ul className="flex flex-wrap gap-2">
                {g.items.map((t) => (
                  <li key={t} className="rounded-md bg-ink-3 px-3 py-1.5 text-[15px] text-paper">
                    {t}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
