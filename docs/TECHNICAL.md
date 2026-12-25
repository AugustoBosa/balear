# Balear: technical documentation
[![en](https://img.shields.io/badge/lang-en-red.svg)](TECHNICAL.md) [![pt-br](https://img.shields.io/badge/lang-pt--br-green.svg)](TECHNICAL.pt-br.md)

[Back to README](../README.md)

**Use it online:** https://augustobosa.github.io/balear/

**Status:** finished on 2026-12-25. Improvements may come later.

Free, open-source website about the **sling**, in 6 languages (Portuguese, English, Spanish, French, German and Italian), with five pages:

- **Home**: the sling as catalogue entry 001, with an editable data sheet (height, cord, size, braid) and a technical drawing of *your* sling to scale.
- **History and peoples**: sourced entries from the Neolithic to today (Egypt, Assyria, Rhodes, the Balearics, Rome, the Andes, the Pacific, Tibet), filterable by region; probable readings are marked as such.
- **Physics**: your sling's release speed (v = 2πrf), an editable table of projectiles (sling stones, arrows, firearms) with energy, momentum and energy per area, bar charts (log/linear), trajectories with and without air drag, and a slow-motion 50 m race. Everything is saved in the browser.
- **Throwing**: six techniques (underhand, overhand, figure 8, sidearm, overhead and the single turn described by Vegetius), each in slow motion from the side, front, top and a rotatable 3D view, and in four frames, with steps, common mistakes and a practice plan.
- **Build guide**: a 12-step wizard (basic info, cutting, making, fit and test), each step showing only what matters right then, with a "done" tick that feeds the checklist. You choose the cord, the sling size and enter your height, and get:

- cutting list: how many strings, how long, and how much of the roll it uses;
- the sling drawn to scale, with every length;
- animated braids (3-strand, 4 and 8-strand round, 4-strand flat for the pouch) you can play or step through;
- illustrated steps: finger loop, adding a core to thicken the cord, split pouch, taper and the cracker tip;
- a checklist that is saved in the browser.

**Accessibility:** a menu next to the language turns on color blind mode (colors checked for protanopia, deuteranopia and tritanopia), more contrast and less motion; the last two follow your system until you choose. The whole site works with the keyboard.

**Cords:** ramie (Tex 990), twisted nylon, linen/hemp, cotton twine no. 6 and no. 8, jute, wool, paracord 550, or a custom cord (diameter and roll length). Diameters are market averages: measure yours.

**Sizes:** short, medium and long. Diodorus Siculus says Balearic slingers carried three slings for different ranges; the source gives no measurements, so the factors (arm × 0.75 / 1.0 / 1.3) are estimates and live in `app/src/model/tamanhos.ts` for calibration.

Everything runs in the browser. No account, no server; height, choices, checklist, language and theme are stored in `localStorage`.

> **Safety:** a sling throws stones hard enough to cause serious injury. Practice in an open area with soft balls first, and never aim at people, animals or property.

## Run

```bash
cd app
npm install
npm run dev      # http://localhost:5173
npm test         # cutting math, braid engine, storage, i18n
npm run build    # builds app/dist (static site)
```

## Translations

Same scheme as [rodante](https://github.com/AugustoBosa/rodante): Portuguese and English are written inline as `tr('pt', 'en')`; other languages go in `app/src/locales/<code>.ts`, keyed by the English sentence, and fall back to English.

```bash
npm run i18n:faltando          # what is missing in each catalog
node scripts/i18n-chaves.mjs --json > frases.json   # every sentence, input for a new language
```

To add a language: a file in `src/locales/`, an import and a line in `IDIOMAS`/`CATALOGOS` (`src/i18n.ts`), and its flag in `src/ui/SeletorIdioma.tsx`. The test in `src/i18n.test.ts` fails while a catalog is incomplete.

## Deploy

GitHub Pages serves the `gh-pages` branch, built by `.github/workflows/deploy.yml` on every push to `main`.

## Design

Visual direction "museum catalogue" (white ground, grey plates, near-black ink, one bronze-green accent; Libre Franklin + Spline Sans Mono).

## License

MIT.
