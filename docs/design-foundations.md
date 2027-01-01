# Homepage pilot design foundations

Phase 1 provides values for the first redesigned homepage header and hero. It
does not opt any existing screen into the new theme.

## Figma sources

- [Style guide](https://www.figma.com/design/u2TMf86InPIVwCbUneNrND/Bloquera-_-Website-_-Learning-Platform?node-id=15-8)
  and [Components](https://www.figma.com/design/u2TMf86InPIVwCbUneNrND/Bloquera-_-Website-_-Learning-Platform?node-id=7-123).
- Homepage / Default:
  [desktop](https://www.figma.com/design/u2TMf86InPIVwCbUneNrND/Bloquera-_-Website-_-Learning-Platform?node-id=37-614),
  [tablet](https://www.figma.com/design/u2TMf86InPIVwCbUneNrND/Bloquera-_-Website-_-Learning-Platform?node-id=37-1343),
  [mobile](https://www.figma.com/design/u2TMf86InPIVwCbUneNrND/Bloquera-_-Website-_-Learning-Platform?node-id=37-1807).

Figma MCP was rate-limited. The values below were read from the signed-in
editor’s variable collections, layer inspector, component instances and effect
style properties. Standalone hero explorations were excluded.

## Palette

| Figma primitive | Value | Figma semantic binding → CSS alias |
| --- | --- | --- |
| `neutral/0` | `#FFFFFF` | `bg/page` → `--bloquera-bg-page`; `text/inverse` → `--bloquera-text-inverse` |
| `navy/900` | `#001558` | `text/primary` → `--bloquera-text-primary`; also the base color of `Shadow/Overlay` |
| `blue/500` | `#0067FF` | `text/accent` → `--bloquera-text-accent`; `action/primary` → `--bloquera-action-primary`; `border/accent` → `--bloquera-border-accent` |

The [token stylesheet](../styles/tokens.css) declares each primitive once.
Use the semantic aliases in components. Colors that were not needed for these
verified roles are not imported from the broader palette.

## Layout, type and effects

Dimensions are in CSS pixels. CSS variable names in the tables use the
`--bloquera-` prefix; mode-based names end in `-desktop`, `-tablet` or `-mobile`.

| Figma source | CSS name before mode suffix | Desktop | Tablet | Mobile |
| --- | --- | ---: | ---: | ---: |
| Approved homepage frame width (review only) | — | 1440 | 834 | 390 |
| `layout/container` | `container` | 1200 | 770 | 350 |
| `layout/margin` | `margin` | 120 | 32 | 20 |
| `layout/gutter` | `gutter` | 24 | 24 | 16 |
| Site header instance height | `header-height` | 80 | 72 | 64 |
| `type/hero/size` | `hero-size` | 96 | 76 | 42 |
| `type/hero/line` | `hero-line` | 92 | 74 | 44 |

Container widths are reference inner widths, not fixed widths to apply at every
viewport. The three frame widths are review targets, **not CSS breakpoints**.
The mobile header's instance padding is asymmetric (20 left, 8 right); don't
treat it as a change to the symmetric 20 px page margin. The desktop heading
instance uses `Heading/Hero · 96/92`; the tablet and mobile type numbers in the
table come from the Responsive collection.

| Figma source | CSS name | Value / verified application |
| --- | --- | --- |
| `space/2`, `/3`, `/4`, `/5`, `/8` | `space-2`, `space-3`, `space-4`, `space-5`, `space-8` | 8, 12, 16, 20, 32. Desktop intro gap: 32. Desktop CTA group gap: 12. Desktop CTA padding: 20 inline / 12 block, with an 8 gap. Desktop and mobile lesson-preview insets/gaps: 16 and 12 respectively. |
| Desktop hero Button instances | `button-height` | 44 for Start free and Watch lesson 1.1. |
| `radius/md`, `radius/lg` | `radius-md`, `radius-lg` | 12 for the CTA controls; 20 for the desktop and mobile lesson previews. |
| Outline Button instance stroke | `border-width-control` | 1, inside, `border/accent`. |
| `Shadow/Overlay` | `shadow-overlay` | Drop shadow `0 24px 64px 0`, `navy/900` at 18% opacity. Verified on the desktop and mobile lesson previews. |

## Fonts and opt-in

[The root layout](../app/layout.tsx) uses `next/font/google`: Space Grotesk
(variable) for `--bloquera-font-reading` and IBM Plex Mono (400) for
`--bloquera-font-label`. Next.js fetches the fonts at build time and serves them
from the app. Both have `preload: false`; exporting the generated family
variables does not apply either font to existing content. The aliases are only
defined under `[data-bloquera-theme]`.

Apply the attribute to the future pilot region, not to `<html>` or `<body>`.
Assign the reading and label font aliases explicitly to the appropriate text.
No selectors override the legacy stylesheet or register global Tailwind theme
aliases. There is no themed region in the shipped Phase 1 markup.

## Not encoded

- The actual CSS transition points and container behavior between reference
  sizes belong to the responsive header and hero implementation.
- Tracking and complete text-style metrics for hero body copy, navigation,
  labels and buttons, and any IBM Plex Mono weights beyond regular were not
  fully verified. No inferred values ship here.
- CTA interactive state details and artwork-specific strokes, gradients and
  effects were not mapped. Confirm them against the relevant component states
  and approved frames when those elements are implemented.
