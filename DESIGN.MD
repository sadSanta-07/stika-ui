---
name: Stika (working name)
colors:
  mat: '#236b53'
  sheet: '#f3f5f4'
  ink: '#1b1b1b'
  ink-soft: '#4a5550'
  line: '#d6dbd8'
  accent: '#ff4f9a'
  tape: '#fff04d'
  sky: '#3cc8ff'
typography:
  display: { family: 'Bricolage Grotesque', size: 72px, weight: 800, line-height: 1.05, tracking: -0.03em }
  h1: { family: 'Bricolage Grotesque', size: 48px, weight: 800, line-height: 1.1, tracking: -0.02em }
  h2: { family: 'Bricolage Grotesque', size: 28px, weight: 600, line-height: 1.2 }
  h3: { family: 'Bricolage Grotesque', size: 20px, weight: 600, line-height: 1.3 }
  body: { family: 'Bricolage Grotesque', size: 16px, weight: 400, line-height: 1.55 }
  small: { family: 'Bricolage Grotesque', size: 14px, weight: 400, line-height: 1.5 }
  code: { family: 'JetBrains Mono', size: 14px, weight: 400, line-height: 1.5 }
spacing:
  base: 4px
  scale: [0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 96]
radius: { sm: 6px, md: 10px, lg: 18px, full: 999px }
elevation:
  sheet: '0 1px 0 rgb(0 0 0 / 0.25), 0 8px 16px -8px rgb(0 0 0 / 0.5)'
  lift: '0 1px 0 rgb(0 0 0 / 0.3), 0 16px 24px -10px rgb(0 0 0 / 0.55)'
  sticker: '0 2px 2px rgb(0 0 0 / 0.18)'
motion:
  ease-stick: 'cubic-bezier(0.22, 1.5, 0.36, 1)'
  ease-ui: 'cubic-bezier(0.2, 0, 0, 1)'
  duration-ui: 150ms
  duration-settle: 450ms
---

# stika-ui Design System

Tokens live in `src/app/globals.css`. This file explains how to use them. If the two disagree, fix `globals.css` first, then update this file.

## 1. Concept

The site is a **cutting mat**: a deep green, gridded work surface, the thing every sticker is cut and arranged on. Content sits on it as **sheets** (paper), and stickers sit on top of both with a white die-cut border. The product is "draw a sticker, drop it on a page," so the interface looks like the table where that happens.

Spend the boldness on one thing: the stickers. Everything else stays quiet. No gradients, no decorative illustration other than stickers, no emoji in UI chrome.

## 2. Color

| Token | Hex | Role |
| --- | --- | --- |
| `mat` | `#236b53` | Page background. Always with the grid (`.mat`). |
| `sheet` | `#f3f5f4` | Paper: cards, docs, code panels, and text on the mat. |
| `ink` | `#1b1b1b` | Text on sheets and on `accent`/`tape`/`sky` fills. |
| `ink-soft` | `#4a5550` | Secondary text on sheets. |
| `line` | `#d6dbd8` | Borders and dividers on sheets. |
| `accent` | `#ff4f9a` | Primary action (marker pink). One per view. |
| `tape` | `#fff04d` | Highlights, focus ring, "new" marks (label-tape yellow). |
| `sky` | `#3cc8ff` | Links and secondary highlights on sheets. |

Contrast: `sheet` on `mat` is 5.8:1, `ink` on `accent` is 5.7:1. Never put `sheet` text on `accent` or `tape`. Never put `accent` text on `sheet`; use `ink` or `sky`-underlined links.

Single theme. There is no dark mode, because the mat is the dark surface.

## 3. Typography

One family, Bricolage Grotesque, in a heavy weight for display and a regular weight for body. JetBrains Mono for code and install commands.

- `text-display` and `text-h1`: weight 800, tight tracking. Sentence case only.
- `text-h2`, `text-h3`: weight 600.
- Body: 16px, regular. Keep lines under 70 characters.
- Do not use all-caps labels, eyebrow text above headings, or a single colored word inside a headline.

## 4. Components

**Sheet** (`.sheet`): `sheet` background, `ink` text, `rounded-lg`, `shadow-sheet`. All cards and doc panels. Do not nest sheets.

**Sticker button** (`.sticker-button`): `accent` fill, 2px `sheet` border, `rounded-md`, `shadow-sticker`. On hover it lifts 2px and takes `shadow-lift`; on press it sinks. Secondary buttons use `sheet` fill with `ink` text and the same border treatment. Minimum height 44px.

**Input**: `sheet` fill, 1px `line` border, `rounded-sm`, padding `10px 12px`. Focus shows a 3px `ink` ring on sheets.

**Code block**: `ink` background, `sheet` text, JetBrains Mono 14px, `rounded-md`, padded 16px, with a copy button.

**Sticker** (`<Sticker>`): any art wrapped in a white die-cut border and `shadow-sticker`. Use `peel` on stickers people can interact with. Peel values live in `src/lib/peel/peel.config.ts`.

**Link**: `sky` on sheets, underlined; `sheet` underlined on the mat. Hover thickens the underline.

## 5. Layout

- Container: max 1200px, centered. Section padding 96px vertical on desktop, 48px on mobile. Horizontal padding 24px.
- Left-align text. Center only the hero sticker cluster.
- Hero: the mat fills the viewport, a large headline sits on the left, and a handful of stickers are scattered on the right, draggable. The stickers are the content; do not add a screenshot beside them.
- Sticker gallery: masonry-ish grid on the mat, no cards around the stickers. Each sticker has its name underneath in small `sheet` text.
- Spacing follows the 4px scale only.

## 6. Elevation

| Level | Token | Use |
| --- | --- | --- |
| Flat | none | Text on the mat |
| Sticker | `shadow-sticker` | Stickers, buttons at rest |
| Sheet | `shadow-sheet` | Cards, doc panels |
| Lift | `shadow-lift` | Hovered buttons and cards, dragged stickers |

## 7. Motion

- Interface transitions: 150ms with `ease-ui`.
- `ease-stick` (overshoots slightly) is only for stickers: drop, peel settle, pickup. Never use it on buttons, menus, or page transitions.
- One orchestrated moment on load: the hero stickers drop onto the mat in sequence. No scroll-triggered fade-ins on sections.
- Honor `prefers-reduced-motion`; `globals.css` already shortens all animation to near-zero.

## 8. Do and don't

Do:

- Use token classes: `bg-mat`, `bg-sheet`, `text-ink`, `rounded-lg`, `shadow-sheet`, `ease-stick`.
- Put every sticker through `<Sticker>` so it gets the die-cut border.
- Keep one `accent` button per view.
- Write button labels as the action: "Copy code", "Publish sticker".

Don't:

- Hardcode hex values, pixel radii, or shadows in components.
- Place text directly on the mat except `sheet`-colored headings and short captions.
- Use more than three sticker colors competing in one view.
- Add gradients, glassmorphism, or dark-mode variants.

## 9. Responsive

- Breakpoints: 640px (single to two columns), 1024px (full layout).
- Display scales 72px to 44px and h1 48px to 32px below 640px.
- Hero stickers drop to three on mobile and are still draggable (`touch-none` on the draggable wrapper).
- Touch targets 44px minimum, 8px apart.

## 10. Agent prompt guide

1. Read this file and `globals.css` before writing UI.
2. Use only token classes. If a value is missing, add a token to `globals.css` and document it here.
3. Page surface is `.mat`; content blocks are `.sheet`; primary action is `.sticker-button`.
4. Stickers go in `src/components/stickers/` (one file per sticker, exported from `index.ts`), wrapped by `<Sticker>` from `src/components/sticker/`.
5. Tweak the peel effect in `src/lib/peel/peel.config.ts`, not inside components.
