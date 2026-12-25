import { profile } from '../data/profile';
import { rescue, rescueOffers, rescueFaqs } from '../data/rescue';
import { gurupro, rangeLevels } from '../data/stack';
import type { CaseStudy } from '../data/types';

export function personJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.positioning,
    description: profile.oneLiner,
    email: `mailto:${profile.email}`,
    telephone: profile.phone,
    url: profile.site,
    sameAs: [profile.github],
    address: { '@type': 'PostalAddress', addressCountry: 'PK' },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'National University of Computer and Emerging Sciences (FAST-NUCES)',
      url: profile.education.url,
    },
    worksFor: { '@type': 'Organization', name: 'Tanbits', url: 'https://tanbits.com' },
    knowsAbout: [
      'Engineering leadership',
      'Digital transformation',
      'Generalist software development',
      'Laravel',
      'PHP',
      'Node.js',
      'TypeScript',
      gurupro.stack,
      ...rangeLevels.filter((l) => l.how !== 'Senior depth').flatMap((l) => l.what),
      'AI-orchestrated software delivery',
      'Healthcare systems',
      'Satellite ground segment software',
    ],
  };
}

export function caseStudyJsonLd(cs: CaseStudy, url: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: cs.title,
    description: cs.summary,
    url,
    author: { '@type': 'Person', name: profile.name, url: profile.site },
    about: cs.client,
    keywords: cs.stack.join(', '),
  };
}

export function articleJsonLd(opts: { title: string; description: string; url: string; datePublished: string; dateModified?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: opts.title,
    description: opts.description,
    url: opts.url,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified ?? opts.datePublished,
    author: { '@type': 'Person', name: profile.name, url: profile.site },
  };
}

export function rescueJsonLd() {
  const url = `${profile.site}${rescue.path}`;
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: rescue.name,
      serviceType: 'Vibe coding rescue and production engineering',
      description: rescue.description,
      url,
      provider: { '@type': 'Person', name: profile.name, url: profile.site },
      audience: { '@type': 'Audience', audienceType: rescue.audience },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: rescue.name,
        itemListElement: rescueOffers.map((o) => ({
          '@type': 'Offer',
          url: `${url}#${o.id}`,
          itemOffered: { '@type': 'Service', name: o.title, description: o.body },
        })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Services', item: `${profile.site}/services/` },
        { '@type': 'ListItem', position: 2, name: rescue.name, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: rescueFaqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ];
}
