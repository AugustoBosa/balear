# Design — Balear

World: **Catálogo de museu**. The sling treated as a documented object in an archaeological collection: technical drawings in several views, inventory numbers, a data sheet (ficha), scale bars, sources. Sober, precise, professional. History reads like a catalogue entry, physics like a lab plate, the guide like a conservator's assembly sheet.

Chosen over Warak'a (rejected: Andean theme did not fit, colors too strong, felt amateur) from prototypes in `.impeccable/prototipos/`.

## Color

Strategy: **Restrained**. White ground, grey plates, near-black ink, one bronze-green accent for links, selection and the thing being measured or edited.

| Token | Light | Dark | Role |
|---|---|---|---|
| `--fundo` | `#FFFFFF` | `#151514` | page ground |
| `--placa` | `#F3F2EE` | `#1F1F1D` | plates (figures, panels) |
| `--tinta` | `#1E1E1E` | `#ECEAE4` | text, line work |
| `--tinta-2` | `#62615C` | `#A9A69E` | secondary text, captions |
| `--fio` | `#D9D7D0` | `#34332F` | rules, borders |
| `--bronze` | `#4F6B52` | `#9DBB9F` | accent: links, active, measured values |
| `--bronze-claro` | `#E3EAE1` | `#243126` | accent fills (stone in drawings, tints) |
| `--alerta` | `#9B2C1F` | `#F08A7A` | errors, danger |

No second accent. Physics groups in charts use ink weights and the bronze, not new hues.

## Type

- **Libre Franklin** 800 for titles (tracking -0.025em, max 4.5rem), 400/500 for body (17–18px, measure 65–72ch), 700 for labels.
- **Spline Sans Mono** 400/500 for inventory numbers, measurements, units and data, tabular figures. Never decorative.
- Wordmark: BALEAR, Libre Franklin 800, uppercase, letter-spacing 0.18em.

## Composition

- Every page opens with a catalogue header: inventory line in mono (e.g. `Inv. 001 · funda de tranças`), title, one-paragraph dek, a 1px ink rule.
- Figures live on **plates** (`--placa`, 2px radius) labelled `Prancha N` top-right and lettered views (`a · vista geral`). Dimension lines in bronze. Scale bar where the drawing is to scale.
- Data sheets (`ficha`): two-column definition rows, label in `--tinta-2`, value in body or mono, hairline separators. Fichas can hold inputs (editable fields look like the rows they sit in).
- Sections of the site are numbered with roman numerals (I História, II Física, III Guia) because the collection is ordered; nothing else gets numbers except real step sequences.
- No cards as structure, no shadows, no colored side borders. Elevation = plate color only.

## Components

- Nav: wordmark left, literal nouns (História, Física, Guia), theme and language as drawn icon buttons; active link underlined 2px in ink.
- Buttons: primary = ink fill, white text, 3px radius; secondary = text link in bronze with underline.
- Inputs: white field, 1px `--fio` border, focus 2px bronze outline.
- Callouts: plate tint with a 1px rule on top; danger uses `--alerta` text.
- Icons: authored SVG, 1.75px stroke, round caps.

## Motion

One moment per page, quiet: plate line drawings draw in once (stroke dash) on first view; data updates ease numbers. Physics page owns the larger animations (flight, sling rotation). Easing `cubic-bezier(.16,1,.3,1)`. `prefers-reduced-motion`: drawings fully drawn, no movement.

## Browser surfaces

Selection: bronze-claro with ink text. Caret: bronze. Scrollbar: `--fio` thumb. Links underline 1px, offset 3px, bronze.
