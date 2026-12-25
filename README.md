# M. Mursaleen — portfolio

Content-dense, motion-rich portfolio built with Astro 7, Three.js, GSAP and Lenis. Static output, deployed to GitHub Pages.

**Look:** off-white paper (`#f7f7f7`), deep forest-green ink (`#022016`), acid-yellow highlighter accent (`#f6e016`), warm peach surfaces (`#eed6c8`). Uppercase Archivo display type at weight ~640 and 0.9 line-height; Geist for text; JetBrains Mono for labels. Sections with the `ink` class invert to dark green. Tokens live in `src/styles/tokens.css`; the WebGL palette reads the `--gl-*` tokens at runtime.

## Single source of truth

- `knowledgebase/mursaleen-knowledge-base.md` is the editorial source. Every fact on the site traces back to it.
- `src/data/*.ts` is the machine source. The homepage, the case-study pages, and every agent-facing file (`/resume.json`, `/work.json`, `/llms.txt`, `/llms-full.txt`, `/AGENTS.md`, `/openapi.json`) are generated from these modules, so numbers cannot drift between the human and machine views.
- `src/content/work/*.mdx` holds long-form case-study prose. Each file's `slug` must match an entry in `src/data/caseStudies.ts` (enforced at build).
- `src/content/blog/*.mdx` holds posts.

## Structure

```
src/data/         facts: profile, timeline, caseStudies, chapters, stats, clients, stack, aiSystem, evidence, impact, services, rescue, faq, books, sources
src/components/   home/* homepage sections: Hero → Drop → IntroFacts → Marquee → Orchestrator (how I deliver, incl. stack and offers) → Journey (work and journey, incl. impact thread) → Volunteering → Contact → AgentReady → Faq → Writing → Reading · ui/* shared pieces · gl/GlHost.astro WebGL host
src/layouts/      Base (shell, fonts, SEO, canvas, motion bootstrap) · CaseStudy · Article · Page
src/lib/motion/   GSAP + Lenis: declarative data-reveal / data-counter / data-scramble / data-parallax / data-draw / data-tilt
src/lib/gl/       one shared WebGLRenderer drawing into [data-gl] hosts via scissor viewports; scenes: globe, satellites, field
src/lib/gl/drop/  "The Drop": full-viewport scroll-driven descent (own renderer + EffectComposer bloom/vignette, procedural rocks, Reflector water); mounted by components/home/Drop.astro
src/pages/        routes plus static endpoints (*.ts exporting GET)
public/           favicon, robots.txt, .well-known/agent-card.json, textures/land-512.jpg (NASA Blue Marble, downsampled), og/
```

## The Drop section

`src/components/home/Drop.astro` is a 600vh scroll container with a sticky canvas. `src/lib/gl/drop/scene.ts` rebuilds the drop.peachworlds.com scene from its scene state using the original Peach Worlds assets in `public/drop/` (rock, hand, ring and animated sphere GLBs with Draco compression, studio EXR environment, looping gradient video), used with permission from Peach Worlds. The water effect (`src/lib/gl/vendor/`) is vendored from three.js r187 because r188 removed it. Water normal maps are from the three.js examples (MIT); Draco decoders are in `public/draco/`. Timeline: camera descends y 11.4 → −0.4, the sphere shrinks, ignites into an animated gradient between 27.7% and 32.3%, a glowing ring rotates between 19% and 35%, rubble and a reflective floor wait at the bottom. Text beats are `[data-beat="start-end"]` overlays faded by scroll progress. The Drop sits inside the introduction, right after the first-person hero copy: the opening beat announces the three pillars, three beats carry them, the closing beat points to the delivery section. Under reduced motion or without WebGL the section collapses to normal flow with all beats visible.

## orgnzm.studio pieces (used with permission)

- `src/components/home/Journey.astro` + `src/lib/motion/sections/rockSequence.ts`: the pinned stone (under the globe/satellite scene) that turns from ice to bloom to bare rock as the timeline and its nested case-study cards scroll past. The original is a 361-frame Lottie image sequence; the even frames are unpacked to `public/org/rock/NNN.webp` (181 files, 6.5 MB) and drawn on a canvas by scroll progress, loaded coarse-to-fine.

## Satellite scene and navigation

- `src/lib/gl/scenes/satellites.ts` (orbit chapter and the Eutelsat case study): a modeled spacecraft (gold bus, gridded solar wings, parabolic dish, mast) in an inclined orbit around a land-dotted Earth, holding a signal beam on the Paris ground station while in view, with two small companions, the OneWeb-style LEO shell and the GEO ring. Camera orbit is steered by scroll progress.
- `src/components/ui/Nav.astro`: the top bar on every page, holding the page links, with the VibeCode Rescue page first. Below 980px they sit behind a Menu button (`<details>`, no JavaScript needed).
- `src/components/ui/SectionNav.astro`: thin bar under the top bar, on the homepage only (`/` and `/ai/`), holding the in-page `#` links. A small script marks the current section; the progress line is CSS (`animation-timeline: scroll()`). Bar heights are `--nav-h` and `--subnav-h` in `tokens.css`, which also set where anchored sections stop.
- `src/components/ui/SectionMap.astro`: the map on the left edge of every page with sections (≥1100px): progress line, a dot per section, ink that flips over dark sections. Pages pass their stops through the layout's `sections` prop; case studies and posts build theirs from their `##` headings, with short labels in `src/data/pageMap.ts`. Content keeps clear of it through `--map-lane`.

## Motion tiers

`<html data-motion-tier>` is set inline before first paint:

- `full`: Lenis smooth scroll, SplitText reveals, WebGL scenes at DPR ≤ 2.
- `lite` (coarse pointer, low memory, save-data): reveals and counters, globe only, DPR ≤ 1.25, no Lenis.
- `static` (prefers-reduced-motion): no JS motion, no WebGL download, all content visible as rendered.

All content is server-rendered and visible without JavaScript. Motion only adds emphasis.

## The /ai address

The homepage is also served at `/ai/` (GitHub Pages redirects `/ai` there), so a shared link signals AI at a glance. `src/pages/ai.astro` renders `index.astro`; there is no second copy to maintain. Its canonical URL is the root and it is left out of the sitemap.

## The /demo address

`/demo/` is the reorganized homepage on trial (`src/pages/demo.astro`, `src/components/demo/`). It keeps every piece of the current homepage. It is `noindex` and left out of the sitemap. When it is approved, move those components over their counterparts in `src/components/home/`, make `demoSections` the `homeSections`, point the stack link in `src/data/rescue.ts` at `/#stacks`, move the values in `src/data/range.ts` (the generalist positioning) into `profile.ts` and `faq.ts`, carry that wording to the services, rescue page, share image and agent files, and delete the demo.

## Sources

The source list (`src/data/sources.ts`) is a section of the Services page, `/services/#sources`. `/sources/` redirects there (`redirects` in `astro.config.mjs`).

## The VibeCode Rescue page

`/vibecode-app-rescue/` sells one service. Its copy lives in `src/data/rescue.ts`, which also feeds the fourth entry in `services.ts` and the agent files. The enquiry form (`src/components/ui/RescueEnquiry.astro`, fields in `src/lib/rescueEnquiry.ts`) has no backend: it opens a pre-filled email in the visitor's mail app. The service is commercial only and stays out of `/resume.json`.

## Commands

```sh
npm install
npm run dev       # localhost:4321
npm run build     # dist/
npm run preview
npm run check     # astro check (types)
```

## Deploy

`.github/workflows/deploy.yml` builds on push to `main` and publishes to GitHub Pages. The site URL is configured in `astro.config.mjs` (`site`). To serve at the root of `1mursaleen.github.io`, the repository must be named `1mursaleen.github.io`; the old `resume` and `books` project repos should be archived or redirected so only one public timeline exists.

## Dependency updates

- `.github/dependabot.yml` opens grouped npm and GitHub Actions update PRs monthly; security fixes arrive as they are published. `.github/workflows/ci.yml` builds and type-checks every PR.
- `overrides` in `package.json` lifts `css-select`, `css-what` and `domutils` to patched releases. Remove it once `svgo` depends on them itself.
- TypeScript stays on 6 until `@astrojs/check` accepts 7.

## Honesty guardrails (do not edit away)

- NHCC: platforms *integrated into* the National Health Command Center, not the NHCC itself.
- ISN: *Tribally-governed, federally-partnered*.
- Eutelsat: *contract*, overlapping Tanbits.
- Coverage: *near-total, CI-enforced*.
- AI gains: cited studies with counterweights, never a flat "10x".
- Legacy percentage metrics marked `[VERIFY]` in the knowledge base are not published.

## Abbreviations

`src/integrations/abbr.ts` runs after the build and rewrites every HTML page so the first use of each abbreviation in `src/data/abbr.ts` reads `Full form (ABBR)` and later uses are `<abbr title>`; headings only ever get the `<abbr>` form. Text endpoints use `expandText` from `src/lib/abbr.ts`. `node scripts/check-abbr.mjs` verifies `dist/`.
