import { EDUCATION, EXPERIENCE, PROFILE, PROJECTS, SKILLS } from '@/lib/data';
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from '@/lib/site';

/** Tells search engines who the site is about. Uses only what the page already shows. */
export default function StructuredData() {
  const personId = `${SITE_URL}/#person`;
  const siteId = `${SITE_URL}/#website`;
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': siteId,
        url: `${SITE_URL}/`,
        name: PROFILE.name,
        description: SITE_DESCRIPTION,
        inLanguage: 'en',
        publisher: { '@id': personId },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}/#page`,
        url: `${SITE_URL}/`,
        name: SITE_TITLE,
        isPartOf: { '@id': siteId },
        mainEntity: { '@id': personId },
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: PROFILE.name,
        url: `${SITE_URL}/`,
        image: `${SITE_URL}${PROFILE.avatar}`,
        jobTitle: PROFILE.role,
        description: SITE_DESCRIPTION,
        address: { '@type': 'PostalAddress', addressLocality: 'Kathmandu', addressCountry: 'NP' },
        worksFor: { '@type': 'Organization', name: EXPERIENCE[0].company },
        alumniOf: EDUCATION.map((e) => ({ '@type': 'CollegeOrUniversity', name: e.institution })),
        knowsAbout: SKILLS.filter((s) => s.category !== 'Developer Tools').map((s) => s.name),
        sameAs: [PROFILE.github, PROFILE.linkedin],
      },
      {
        '@type': 'ItemList',
        name: `Projects by ${PROFILE.name}`,
        itemListElement: PROJECTS.map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'CreativeWork',
            name: p.title,
            description: p.description,
            ...(p.link !== '#' && { url: p.link }),
          },
        })),
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      // "<" is escaped so the text can never close the script tag
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
