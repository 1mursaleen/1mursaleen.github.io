import type { MarkdownHeading } from 'astro';

/** One stop on a page's section map (components/ui/SectionMap.astro). */
export interface MapItem {
  id: string;
  label: string;
}

/** The homepage's sections, shared by its thin section bar and its map. */
export const homeSections: MapItem[] = [
  { id: 'top', label: 'Intro' },
  { id: 'deliver', label: 'Delivery' },
  { id: 'work', label: 'Work' },
  { id: 'volunteering', label: 'Volunteering' },
  { id: 'contact', label: 'Contact' },
];

/** Sections of the reorganized homepage being tried out at /demo/. */
export const demoSections: MapItem[] = [
  { id: 'top', label: 'Intro' },
  { id: 'work', label: 'Work' },
  { id: 'stacks', label: 'Stacks' },
  { id: 'deliver', label: 'AI delivery' },
  { id: 'writing', label: 'Writing' },
  { id: 'services', label: 'Services' },
  { id: 'volunteering', label: 'Volunteering' },
  { id: 'reading', label: 'Reading' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
  { id: 'agent-ready', label: 'For agents' },
];

/**
 * Short map labels for long-form headings, keyed by the heading as written in the MDX.
 * A heading that is not listed shows in full and wraps.
 */
const short: Record<string, string> = {
  // Case studies
  'The client': 'Client',
  'The clients': 'Clients',
  'The operator': 'Operator',
  'The program': 'Program',
  'The company and the moment': 'Company',
  'The engagement': 'Engagement',
  'The Tanbits account': 'Account',
  'The scope': 'Scope',
  'The result': 'Result',
  'The delivery model': 'Delivery',
  'The engineering': 'Engineering',
  'The hard problems': 'Hard parts',
  'The full story': 'Full story',
  'The constraint that shaped everything': 'Constraint',
  'The EdTech context around it': 'Context',
  'What I built, precisely': 'What I built',
  'My role beyond the code': 'My role',
  'Program outcomes, framed honestly': 'Outcomes',
  'Why it is hard': 'Why hard',
  'Why this matters': 'Why it matters',
  'Why I include it': 'Why it’s here',
  'Where it sits in my career': 'My career',
  'Working inside a satellite organization': 'Inside the org',
  'Why it is the counterpart to Mortgage Automator': 'Counterpart',
  // Blog
  '1. The PRD is the contract': 'Contract',
  '2. The orchestrator pattern': 'Orchestrator',
  '3. File-based durable state': 'State',
  '4. Validated output': 'Validation',
  '5. Full lifecycle, not just code generation': 'Lifecycle',
  '6. Throughput': 'Throughput',
  '7. What the studies say, including the inconvenient ones': 'Studies',
  'The toolchain, last': 'Toolchain',
};

export const mapFromHeadings = (headings: MarkdownHeading[]): MapItem[] =>
  headings.filter((h) => h.depth === 2).map((h) => ({ id: h.slug, label: short[h.text] ?? h.text }));
