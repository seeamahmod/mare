# Maré

Website for Maré, a family real estate agency for Lisbon, Cascais and Comporta, built from the Maré Figma design. Maré is a concept brand, not a real agency, and the homes are not real listings.

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS v4 · GSAP (ScrollTrigger) · Lenis smooth scroll · Nucleo icons

## Motion

The idea is the tide, which is what "maré" means.

- The hero photos fill their arches from the bottom, like water rising. On small screens the level follows the scroll
- A thin waterline rises and settles into the section edges
- A tide mark moves down beside the four buying steps and lights each one up
- Numbers count up, and photos drift at the speeds given in the Figma layer names
- When `prefers-reduced-motion` is set, all of this is turned off

## Pages

`/` · `/buy` · `/buy/:slug` · `/neighbourhoods` · `/neighbourhoods/:slug` · `/new-developments` · `/sell` · `/buying-guide` · `/advisors` · `/advisors/:slug` · `/journal` · `/journal/:slug` · `/about` · `/careers` · `/contact` · `/book-a-viewing` · `/privacy` · `/terms`

Every page is pre-rendered to HTML at build time. Forms check what you type and never send it. The purchase cost estimator uses the 2026 IMT tables for mainland Portugal and is an estimate, not tax advice.

## Scripts

```bash
npm install
npm run dev
npm run build    # type check, build and pre-render into dist
npm run preview
```

## License

MIT © 2026 Seeam Ahmod. Photographs keep their own licences.
