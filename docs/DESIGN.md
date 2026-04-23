# Design System Baseline

## Brand colors

- `--color-background: #ffffff`
- `--color-surface: #f2f2f2`
- `--color-brand: #0f2747`
- `--color-brand-soft: #203e63`
- `--color-text: #122033`
- `--color-text-muted: #5d6b7b`
- `--color-border: rgba(15, 39, 71, 0.12)`

## Typography

- Display / H1: 56/64, weight 500
- H2: 40/48, weight 500
- H3: 28/38, weight 500
- H4: 22/32, weight 500
- Body: 16/28, weight 400
- Caption: 13/20, weight 500, tracked

## Spacing scale

- 8
- 12
- 16
- 24
- 32
- 48
- 64
- 96

## Grid

- Max content width: `1200px`
- Reading width: `760px`
- Outer gutter: `24px` mobile, `40px` desktop
- 12-column desktop grid with 24px gutters

## Core components

- Buttons: text-first, sharp edges, subtle border, restrained hover lift
- Download buttons: inline icon + label, same base anatomy as buttons
- Cards: low-chroma surfaces, no heavy shadows, focus on rhythm and type
- Lists: clear vertical cadence, timestamps in muted mono-style treatment
- Header: fixed, translucent white on top with deeper text on scroll

## Motion

- Opening animation should remain under 1800ms by default.
- Hover/focus transitions should stay in the 160-220ms range.
- Motion should reinforce confidence, not spectacle.

## Responsive notes

- H1 scales down to 40px on tablet, 32px on mobile.
- Card grids collapse from 3 columns to 2 to 1.
- Reading layouts collapse to a single centered column on tablet/mobile.
