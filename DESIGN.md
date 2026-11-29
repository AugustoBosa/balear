# Design — Balear

World: **Warak'a**. The Andean braided sling: long cords braided in stepped geometric patterns, dyed with cochineal, q'olle gold and chilca green over undyed and black alpaca, a woven pouch in the middle, tassels at the ends. The site is built the way a warak'a is: patterned bands organize everything, each page is a segment of the cord, and the pouch holds what matters.

## Color

Strategy: **Full palette**. Each dye owns a role and a page; color fills whole regions (hero fields, band strips), never a sprinkle on neutral.

| Token | Hex | Role |
|---|---|---|
| `--lana` | `#F2EEE6` | undyed wool: reading ground (light theme) |
| `--alpaca` | `#14110F` | black alpaca: ink; reading ground (dark theme) |
| `--cochinilla` | `#B0124A` | cochineal crimson: Home, primary action |
| `--qolle` | `#E8A317` | q'olle gold: History; **the thing that moves** (stone, live value) |
| `--chilca` | `#1D6B5A` | chilca green: Physics |
| `--anil` | `#283A8C` | indigo: Guide |
| `--pardo` | `#7A5634` | natural brown alpaca: secondary ink, rules |

Rules: gold appears on anything in motion or being edited (the stone, the sling tip, the focused field). Text on dyed fields is wool white or alpaca black, whichever passes 4.5:1 (cochineal, chilca, anil take white; qolle takes black). Dark theme swaps ground and ink; dyes stay.

## Type

- Display: **Unbounded** 700/900. Wide geometric, built from the same stepped geometry as the braid. Max 6rem, tracking -0.02em, uppercase only for the wordmark.
- Body: **Atkinson Hyperlegible** 400/700. Chosen for readers with ADHD and low vision; 17–18px, measure 65–72ch.
- Measurements and data: **Spline Sans Mono** 500, tabular figures. Only for numbers, units and code, never as decoration.

## Pattern (signature material)

`Faixa` (band): a stepped-diamond braid pattern generated from a cell grid, `|x-cx| + |y-cy|` rings cycling through dyes. Used as: the nav strip, section seams, the sling's cords. Variants: `losango` (diamond), `zigue` (chevron), `olho` (eye). Bands are structure (dividers, cords, progress), never wallpaper behind text.

## Composition

- Home: one giant warak'a crosses the first viewport diagonally; its segments are the links to History, Physics, Guide; the pouch holds the stone. The working action (height + cord → measurements) sits in the crimson field.
- Each page opens on its dye field with a band seam below; reading content on wool/alpaca ground.
- Cards are not the structure. Callouts use a tinted field and a band edge on top, not a colored left border.
- Radius: 6px on controls, 12px on panels. Elevation: borders only, no soft shadows.

## Components

- Nav: band strip (8px) on top; wordmark left; literal nouns (História, Física, Guia); language and theme as drawn icon buttons. Active page underlined by a short band in its dye.
- Buttons: primary = cochineal fill, white text; secondary = 1.5px ink outline. Focus ring 3px gold, 2px offset.
- Inputs: wool fill, ink outline; focused outline gold.
- Icons: authored SVG, 1.75px stroke, round caps. No emoji or unicode glyphs as icons.

## Motion

One authored moment per page. Home: the sling sways and, on "Soltar", releases the stone along a trajectory that prints its speed and energy. Elsewhere: band seams draw in once. Easing: `cubic-bezier(.16,1,.3,1)`. `prefers-reduced-motion`: everything static, final states shown.

## Browser surfaces

Selection: gold on alpaca. Caret: cochineal. Scrollbar: pardo thumb on ground. Links underline with 3px offset in the page dye.
