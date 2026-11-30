# Mithila — Portfolio

A dual-identity portfolio: a UI/UX Design persona and a Research/Academic
persona, switched with the sun-and-flask toggle in the nav — not a
light/dark theme, but two complete visual systems (type, colour, layout,
motion) for two professional identities.

Built with React, Vite, TypeScript, Tailwind CSS v4 and Framer Motion.

**Design mode** (default, `/`): deep graphite background, warm off-white
type, one signal-coral accent. Space Grotesk carries the interface and body
copy; Fraunces (an expressive serif) is reserved for editorial moments.

**Research mode** (`/research`): warm paper background, ink text, a muted
navy accent. IBM Plex Mono carries structure and labels; Newsreader (a
text-optimised serif) carries the reading copy — publications, research
interests, education. See `src/lib/ModeSwitchContext.tsx` for how the
switch is orchestrated and `src/components/ModeTransition.tsx` for the
tile-wipe transition between the two.

## 1. Installation

Requires Node.js 20+.

```bash
npm install
```

## 2. Development

```bash
npm run dev
```

Opens at `http://localhost:5173`. Type-checking runs via `npm run build`
(see below) — the dev server does not block on type errors.

## 3. Production build

```bash
npm run build
```

Runs `tsc -b` then `vite build`. Output goes to `dist/`. Preview it locally
with:

```bash
npm run preview
```

## 4. Deployment

**Vercel / Netlify:** import the repo, framework preset "Vite", build command
`npm run build`, output directory `dist`. No environment variables or backend
are required.

Because this is a client-side router (`react-router-dom`), configure a SPA
fallback so deep links like `/work/ovijan` or `/research` resolve on refresh:

- **Vercel:** `vercel.json` in this repo already rewrites `/(.*)` → `/index.html`.
- **Netlify:** add a `public/_redirects` file containing `/*  /index.html  200`.
- **GitHub Pages:** GH Pages has no server-side rewrite, so either publish as
  a hash router (swap `BrowserRouter` for `HashRouter` in `src/main.tsx`) or
  add a `404.html` that redirects to `index.html`.

## 5. Replacing project images

Every project visual is currently a generated placeholder
(`src/components/VisualPlaceholder.tsx`) — a gradient field with a label, so
the layout, hover states and scroll reveal are all real and working without
needing real photography first.

To swap in real images:

1. Drop image files into `public/images/<project-slug>/`.
2. In `src/components/VisualPlaceholder.tsx`, replace the inner gradient
   `<div>` with an `<img>` (or `<picture>` for responsive sources), keeping
   the `absolute inset-0 object-cover` sizing so the reveal animation still
   clips correctly.
3. Add an `image` field to each project in `src/lib/data/projects.ts` and
   pass it through.

The three "Behind the Screen"-style empty slots and the Research mode's
Google Scholar / GitHub / ORCID links are still placeholders too — search
the codebase for `mithila.design`, `yourhandle` and `scholar.google.com` to
find every spot that expects a real URL.

Lumen (`/work/lumen`) is the first project using real images: files live in
`public/images/lumen/`, wired through the optional `cover` field on the
project and the optional `images` field on case-study sections. Projects and
sections without these fields keep the generated placeholder.

## 6. Editing project information

All project and case-study content lives in one place:
`src/lib/data/projects.ts`. Each project is a single object with its title,
category, year, description, tech/discipline tags, an alternating `layout`
value (`"full" | "split-left" | "split-right" | "vertical"`), a two-colour
`palette`, an `outcome` stat row, a `caseStudyStyle`, and the full
ten-section case study (`overview` → `outcome`). Optional fields: `cover` (image path), `info` (a "Project information" table),
and per-section `items` (lists) and `images`. Edit the strings directly —
no component code needs to change, **except** `caseStudyStyle` (see below).

Research mode's content — publications, research interests, education,
methods — lives in `src/lib/data/research.ts`, edited the same way.

Lab experiments live in `src/lib/data/experiments.ts`, and the résumé
timeline / process stages / skills list in `src/lib/data/timeline.ts`.

## 7. The five case-study styles

Each project declares a `caseStudyStyle`, and `src/pages/CaseStudy.tsx`
dispatches to a matching template in `src/components/case-studies/` — five
genuinely different page designs sharing one `Project` shape, not one
template with five colour swaps:

| Style        | Component                | Character                                              |
|--------------|---------------------------|---------------------------------------------------------|
| `editorial`  | `EditorialCaseStudy.tsx`  | Sticky marginal labels, italic serif headings — a magazine feature. |
| `bento`      | `BentoCaseStudy.tsx`      | A scannable mosaic grid instead of a linear scroll.     |
| `cinematic`  | `CinematicCaseStudy.tsx`  | Full-bleed dark panels, big scroll-driven headline moments. |
| `brutalist`  | `BrutalistCaseStudy.tsx`  | A fixed 3-colour palette, Archivo Black, thick borders, hard-stepped motion — independent of the site's own design tokens. |
| `pixel`      | `PixelCaseStudy.tsx`      | Press Start 2P, a 4-colour retro palette, beveled "8-bit panel" boxes. |

`raw-signal` (Neo-Brutalism) and `8bit-arcade` (Pixel Art) are personal
style-exploration projects, not client work — that's stated in their own
`category` field on purpose. If you add a sixth project, pick whichever of
the five styles fits its content best, or add a new one by creating another
component in `case-studies/` and a new case in the `CaseStudy.tsx` switch.

## 8. Adding new projects

Add a new object to the `projects` array in `src/lib/data/projects.ts` with
a unique `slug`, the next `number`, and a `caseStudyStyle`. It will
automatically appear in the Work section, get its own route at
`/work/<slug>`, and slot into the "Next Project" link at the bottom of every
case study. No routing changes are needed.

## Notes on scope

- **Résumé PDF:** the "View Resume" button in the Experience section links
  to `/resume.pdf`. Add a real file at `public/resume.pdf` to make it work —
  it 404s harmlessly until then.
- **Contact links:** the email address and LinkedIn/GitHub/Scholar/ORCID
  URLs in `src/sections/Contact.tsx`, `src/sections/ResearchContact.tsx`,
  `src/sections/ResearchHero.tsx` and `src/components/Footer.tsx` are
  placeholders — update them to real profiles.
- **OG image:** `public/og-image.svg` is a lightweight placeholder for link
  previews. Some platforms (notably LinkedIn and iMessage) don't render SVG
  `og:image` tags — swap in a 1200×630 PNG/JPG at the same path before
  relying on rich link previews there.
- **Motion library:** Framer Motion's `useScroll`/`useTransform` covers
  every scroll-linked effect used here (hero compression, section reveals,
  image clip-masks, magnetic buttons, the mode-switch tile wipe), so GSAP
  was left out to keep the dependency list lean.
- **Custom cursor / heavy hover / horizontal drag** are all gated behind a
  `pointer: fine` + `hover: hover` media query check
  (`src/hooks/useFinePointer.ts`), inert on touch devices, and additionally
  switched off entirely in Research mode (`src/components/CustomCursor.tsx`)
  as part of that persona's more restrained character. All scroll/entrance
  motion respects `prefers-reduced-motion` throughout, including the
  mode-switch transition, which falls back to a plain crossfade.
- **`package.json` / `tsconfig.json`** were reconstructed from the imports
  actually used in `src/` — if you add a new dependency, remember to
  `npm install` it (it won't appear here automatically).

## Structure

```
src/
  components/   Navbar, CustomCursor, ScrollProgress, MagneticButton,
                Marquee, RevealText, VisualPlaceholder, SectionLabel,
                PageTransition, Loader, Footer, ModeSwitch, ModeTransition
  components/case-studies/  the five case-study page templates + shared nav chrome
  sections/     Hero, Introduction, Work, About, Process, Experience,
                Experiments, Contact,
                ResearchHero, ResearchInterests, ResearchFeatured,
                Publications, ResearchCredentials, ResearchContact
  pages/        Home, CaseStudy, Lab, Research
  lib/          ModeSwitchContext.tsx
  lib/data/     projects.ts, experiments.ts, timeline.ts, research.ts — all editable content
  hooks/        useFinePointer, useMode
```

