# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev        # Start dev server (localhost:4321)
pnpm build      # Production build to dist/
pnpm preview    # Preview production build locally
```

No test or lint commands are configured.

## Architecture

Single-page portfolio site for Alldz Systems — a Spanish-language business software company. Built with **Astro 5 + Tailwind CSS v4** (no UI frameworks; pure Astro components with vanilla JS).

**Entry point:** `src/pages/index.astro` composes all sections in order:
`Nav → Hero → Capacidades → Proyectos → ERP → Proceso → Diferenciadores → CTA → Footer`

**Layout:** `src/layouts/Layout.astro` is a thin HTML shell that loads Google Fonts (DM Serif Display, DM Sans, JetBrains Mono) and applies `src/styles/global.css`.

**Styling:** Tailwind CSS v4 is configured via Vite plugin in `astro.config.mjs` — there is **no `tailwind.config.js`**. Design tokens (colors, fonts) are defined as CSS custom properties in `src/styles/global.css` using the `@theme` block.

**Interactivity pattern:** Each component is self-contained — animations and scroll effects use `IntersectionObserver` and scroll event listeners in `<script>` tags within the `.astro` file itself. There is no shared JS module or store.

**Content:** All data (project cards, capability items, process steps, differentiators) is **hardcoded** as JS objects/arrays inside each component. There are no Astro content collections.

**Notable components:**
- `ERP.astro` — complex sticky-scroll section (310vh height) with image crossfade and progress tracking driven by scroll position.
- `Proyectos.astro` — cursor-following spotlight effect per card, mixed grid layout.
- `Nav.astro` — scroll-triggered background blur and logo scale transition.
