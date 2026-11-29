# Sling: braided Balearic sling guide and calculator
[![en](https://img.shields.io/badge/lang-en-red.svg)](README.md) [![pt-br](https://img.shields.io/badge/lang-pt--br-green.svg)](README.pt-br.md)

**Use it online:** https://augustobosa.github.io/sling/

Free, open-source website that teaches how to braid a **sling** (Balearic style, split pouch) step by step. Available in Portuguese and English. You choose the cord, the sling size and enter your height, and get:

- cutting list: how many strings, how long, and how much of the roll it uses;
- the sling drawn to scale, with every length;
- animated braids (3-strand, 4 and 8-strand round, 4-strand flat for the pouch) you can play or step through;
- illustrated steps: finger loop, adding a core to thicken the cord, split pouch, taper and the cracker tip;
- a checklist that is saved in the browser.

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

## License

MIT.
