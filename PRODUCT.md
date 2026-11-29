# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Two audiences, weighted equally:
- **Makers and hobbyists** who will braid their own sling from twine they already have (the project started from one roll of 30 m ramie twine, Tex 990). They read the guide at the workbench, often on a phone, hands busy.
- **History and science curious** who arrive for the story of slingers across peoples, or for the physics (speed, energy, how a stone compares with an arrow or a bullet).
The site is a reference portal about slings: learn, understand, build.

## Product Purpose
Balear explains the sling end to end: where it came from and who used it, why it hits as hard as it does, and how to make one that fits your body and your cord. Success: a visitor either finishes a working sling, or leaves with a correct, sourced picture of the weapon's history and physics.

## Positioning
A free, sourced, interactive reference that joins three things usually found apart: a history of slinging across peoples, editable physics comparisons (sling vs arrows vs firearms), and a build guide that computes every cut from the user's height, cord and sling size.

## Operating Context
- Guide used at the workbench, mid-braid, on a phone; measurements must be readable at a glance.
- Physics page used by tinkering: editing mass, speed, diameter and comparing.
- History page read linearly or browsed by region/era.
- No account, no server; all state in the browser (localStorage). Shared by link.

## Capabilities and Constraints
- 5 pages: Home, History & peoples, Physics, Build guide, Throwing techniques. Hash routes (`#/`, `#/historia`, `#/fisica`, `#/guia`, `#/arremesso`) on GitHub Pages.
- Throwing: 6 techniques (underhand, overhand, figure 8, sidearm, overhead, single turn) animated from one 3D pose model (`app/src/model/mecanicas.ts`) projected to side, front, top and a draggable 3D view; 4 study frames each, practice plan.
- Stack: Vite + React + TypeScript in `app/`, same structure and i18n scheme as the sibling project rodante (`tr('pt','en')` inline; other languages in `src/locales/` later).
- Languages now: pt-BR and English. Spanish, French, German, Italian after validation.
- Build guide: a step wizard (basic info → cutting → making → fit and test), one step per screen with its own done tick; cutting calculator (height, cord type from 8 presets or custom, roll length, short/medium/long size, 3/4/8-strand braid, strings per strand, core), animated braids, illustrated steps, saved checklist.
- Physics: editable projectile table (mass, speed, diameter, drag), energy, momentum, energy per area, trajectory with/without drag, sling release speed from length and rotation rate.
- Offline-friendly static site, no external runtime services.

## Brand Commitments
- Name: **Balear** (same in every language), after the Balearic slingers.
- Voice: educational and enthusiastic about craft and sport, with clear safety warnings, **without softening history or the real potential for harm**. State plainly that slings kill and maimed people in war; give the numbers.

## Evidence on Hand
- Build math and presets: `app/src/model/` (calc, materiais, tamanhos), tested.
- Braid engine: `app/src/braid/engine.ts`. Illustrations: `app/src/ui/`.
- Historical claims must cite ancient or academic sources (Diodorus V.18, Strabo III.5, Xenophon Anabasis III, Vegetius, 1 Samuel 17, Judges 20:16, Lachish reliefs, Tutankhamun's tomb). Uncertain claims are marked uncertain.
- Physics presets are typical published values, labelled as approximate. No invented measurements, testimonials or records.

## Product Principles
1. Every number is traceable: sourced, or computed in front of the user with editable inputs.
2. The workbench comes first in the guide: one step, one picture, one measurement at a time.
3. Honest about danger: respect the weapon's history and lethality; safety notes are plain, not hedged.
4. Works anywhere: phone, offline, no login; choices persist in the browser.
5. Translation-ready: no text outside `tr()`.

## Accessibility & Inclusion
Readers with ADHD in mind (short steps, visible progress, next action obvious). Respect `prefers-reduced-motion` for all animations; keyboard focus visible; WCAG AA contrast in light and dark themes.
