import type { Faq } from './types';

/** The VibeCode Rescue service: the landing page and the agent-facing files both read from here. */
export const rescue = {
  path: '/vibecode-app-rescue/',
  name: 'VibeCode Rescue',
  /** Browser tab and search results, where the name alone says too little */
  pageTitle: 'VibeCode Rescue for AI-built apps',
  description:
    'Vibe coding rescue by a senior engineer: technical assessment, repair, MVP production readiness and ongoing maintenance for apps built with AI tools.',
  lede:
    'Your app might be breaking in production, straining under real users, or one step from launch. I find what is holding it back, fix it, and leave you with a product you can keep building on.',
  audience: 'Founders and businesses with an app built using AI tools that has to work for real customers.',
  pricing: 'Every engagement is quoted individually, on the complexity of the application and the agreed scope. The assessment comes first.',
};

export const rescueProblems: { title: string; body: string }[] = [
  { title: 'It works on your machine and nowhere else', body: 'Builds fail, settings go missing, and the live app behaves differently from the one you tested.' },
  { title: 'People can see data they shouldn’t', body: 'Gaps in login, permissions and database rules that nobody notices until a customer does.' },
  { title: 'Payments and integrations drop things', body: 'Checkouts that half-complete, webhooks that never arrive or arrive twice, third-party services that fail silently.' },
  { title: 'Every fix breaks something else', body: 'You prompt for one change and two features stop working. Without tests, nothing catches it.' },
  { title: 'It slows down as people arrive', body: 'A database and structure that suited a demo and now struggle with real data and real traffic.' },
  { title: 'Nobody can safely change it', body: 'No automated tests, no deployment pipeline, no documentation, and no clear picture of how it fits together.' },
  { title: 'The MVP proved the idea, and now it has to be a business', body: 'Customers are interested. The product needs foundations that can carry them.' },
];

export interface RescueOffer {
  id: string;
  n: string;
  title: string;
  body: string;
  /** One line for the Services page */
  short: string;
  includes: string[];
  when: string;
}

export const rescueOffers: RescueOffer[] = [
  {
    id: 'technical-assessment',
    n: '01',
    title: 'Technical Assessment',
    body: 'I review the application you have, identify the critical risks, and give you a prioritized plan for fixing them.',
    short: 'the critical risks, and a prioritized plan to fix them',
    includes: ['Code, architecture and database review', 'Access control, data exposure and integration checks', 'Risks ranked by what they could cost you', 'A remediation roadmap in plain language'],
    when: 'You want to know where you stand, whatever state the app is in.',
  },
  {
    id: 'rescue-sprint',
    n: '02',
    title: 'Rescue Sprint',
    body: 'A focused push on the critical issues we agree from the assessment, to get production stable again.',
    short: 'agreed critical issues fixed, production stabilized, regression tests added',
    includes: ['Agreed critical issues resolved', 'Payments, webhooks and integrations repaired', 'Production stabilized', 'Automated regression tests around what was fixed'],
    when: 'The app is live, or nearly, and something important is broken.',
  },
  {
    id: 'production-ready',
    n: '03',
    title: 'Production-Ready Transformation',
    body: 'I improve the foundation where it holds and rebuild it where it doesn’t, so the product is ready to grow.',
    short: 'the foundation improved or rebuilt, with automated testing and deployment',
    includes: ['Architecture and data model put in order', 'Automated testing and deployment', 'Performance work where it matters', 'Documentation your next engineer can use'],
    when: 'The idea is proven and the codebase is the limit.',
  },
  {
    id: 'engineering-partnership',
    n: '04',
    title: 'Ongoing Engineering Partnership',
    body: 'AI-built app maintenance with a senior engineer who already knows the code, as your business changes.',
    short: 'maintenance, monitoring and continuous improvement',
    includes: ['Maintenance and monitoring', 'New features, reviewed and tested', 'Continuous improvement against a shared roadmap'],
    when: 'You want engineering looked after without hiring a team yet.',
  },
];

export const rescueSteps: { title: string; body: string }[] = [
  { title: 'Assessment', body: 'I review the application and how it runs today.' },
  { title: 'Prioritized plan', body: 'You see the risks in order, and we agree what gets done.' },
  { title: 'Engineering', body: 'Fixes and improvements, built against a written scope.' },
  { title: 'Testing and validation', body: 'Automated tests plus your own acceptance check.' },
  { title: 'Production delivery', body: 'Released through a repeatable deployment pipeline.' },
  { title: 'Maintenance', body: 'Monitoring and improvement for as long as you want it.' },
];

export const rescueReasons: { title: string; body: string; link: { label: string; href: string } }[] = [
  {
    title: 'A decade of production software',
    body: 'I have been shipping software professionally since 2016, across healthcare, satellite operations, EdTech and FinTech.',
    link: { label: 'See all case studies', href: '/work/' },
  },
  {
    title: 'Systems that could not go down',
    body: 'Asset platforms integrated into Saudi Arabia’s National Health Command Center, and the operations dashboard for Eutelsat’s satellite ground estate.',
    link: { label: 'Read the health platform story', href: '/work/nhcc-apm/' },
  },
  {
    title: 'Your stack is not a barrier',
    body: 'I built an enterprise platform on Ruby on Rails with no prior Rails experience, and I have freelanced on Go and Rust projects. Two stacks at senior depth: Laravel/PHP and Node.js/TypeScript, with React, Next, Vue and Nuxt on the front.',
    link: { label: 'See where each is proven', href: '/#stacks' },
  },
  {
    title: 'AI does the building. I do the engineering.',
    body: 'I work with AI every day too. The difference is what surrounds it: a written PRD, specialist builder, reviewer and tester agents, automated tests, CI/CD, and a human who answers for the result.',
    link: { label: 'How the system works', href: '/blog/ai-orchestrated-delivery-system/' },
  },
];

export const rescueFaqs: Pick<Faq, 'q' | 'a'>[] = [
  {
    q: 'Will you tell me to rebuild everything?',
    a: 'Only if the assessment shows that a rebuild is the sounder choice, and you will see the reasons. Where the existing foundation holds, I improve it.',
  },
  {
    q: 'What does it cost?',
    a: 'It depends on how complex the application is and how much needs doing, so I quote each engagement individually. We start with the assessment, and its findings set the scope of anything after it.',
  },
  {
    q: 'Which tools and technologies do you work with?',
    a: 'It does not matter which AI tool wrote the code. My deepest experience is in Laravel/PHP and Node.js/TypeScript, with React, Next, Vue and Nuxt. I have also built an enterprise platform on Ruby on Rails and freelanced on Go and Rust projects. If yours is built on something else, name it in the enquiry and I will tell you whether I am the right person for it.',
  },
  {
    q: 'I’m not technical. Is that a problem?',
    a: 'No. Describe what you see happening and what you want instead. The assessment explains the risks and the options in plain language, so you can decide what is worth paying for.',
  },
  {
    q: 'Isn’t AI how I got into this?',
    a: 'AI writes code quickly, and it also writes vulnerabilities quickly: Veracode’s 2025 study found that 45% of AI-generated code samples contained OWASP Top 10 vulnerabilities. Review, automated tests and human judgement are what make the speed safe to use.',
  },
];
