import { faqs } from './faq';
import { profile } from './profile';
import type { Faq } from './types';

/**
 * The generalist positioning, on trial at /demo/. When it is approved, these values move into
 * profile.ts and faq.ts, and services, rescue, the share image and the agent files follow.
 * Keep each technology at the level it was used: built, freelance, or alongside teams.
 */
const [leadership, depth, delivery] = profile.pillars;
const [years, stacks, evidence] = profile.intro;
const twoWorlds =
  'I’m equally at home in two worlds most engineers pick one of: senior depth in both PHP/Laravel and Node.js/TypeScript.';
if (!stacks.startsWith(twoWorlds)) throw new Error('range.ts: the second intro paragraph in profile.ts has changed');

export const rangeProfile = {
  ...profile,
  positioning: 'Engineering & Digital Transformation Leader / Tech Lead — Generalist Software Developer',
  positioningShort: 'Engineering & Digital Transformation Leader · Tech Lead',
  /** Fills “I’m an … who ships with agents.” */
  role: 'engineering and digital transformation leader',
  intro: [
    years,
    'I’m a generalist: I work in the technology the product needs. I built GuruPro on Ruby on Rails at enterprise level without having used Rails before, and I have senior depth in both PHP/Laravel and Node.js/TypeScript.' +
      stacks.slice(twoWorlds.length),
    evidence,
  ],
  pillars: [
    leadership,
    {
      ...depth,
      title: 'Range, with real depth',
      body: `I pick up the stack a product needs and deliver in it. GuruPro was my first Ruby on Rails project, and I built it at enterprise level. ${depth.body}`,
    },
    delivery,
  ],
  marquee: profile.marquee.map((t) =>
    t === 'Laravel & Node.js at senior depth' ? 'Rails, Laravel, Node.js, Go, Rust: the stack fits the product' : t,
  ),
};

export const rangeStacks = 'PHP / Laravel · Node.js / TypeScript · Ruby on Rails · Go · Rust, and more with teams';

export const gurupro = {
  name: 'GuruPro',
  url: 'https://gurupro.com.au/',
  stack: 'Ruby on Rails',
  body: 'Built on Ruby on Rails at enterprise level, without any Rails experience before it.',
};

export const rangeLevels: { how: string; what: string[]; note: string }[] = [
  { how: 'Senior depth', what: ['PHP / Laravel', 'Node.js / TypeScript'], note: 'Compared side by side below' },
  { how: 'Freelance projects', what: ['Go', 'Rust'], note: 'Client work' },
  {
    how: 'Alongside teams',
    what: ['Flutter', 'React Native', 'Python', 'C', 'C#', 'C++'],
    note: 'Including React Native on the Indigenous Sentinels Network apps, Python on the Saudi health platform and C with the Eutelsat team',
  },
];

export const rangeFaqs: Faq[] = faqs.map((f) =>
  f.q === 'Laravel or Node.js?'
    ? {
        ...f,
        q: 'Which technologies do you work with?',
        a: `The ones the product needs. I built GuruPro on Ruby on Rails at enterprise level with no prior Rails experience, freelanced on Go and Rust projects, and worked alongside teams in Flutter, React Native, Python, C, C#, C++ and others. Laravel or Node.js? ${f.a}`,
      }
    : f,
);
