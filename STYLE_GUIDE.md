# World Cup 2026 Site Style Guide

## Theme

The site should feel like a modern football broadcast desk: pitch-side, high contrast, data-rich, and calm enough for scanning fixtures and tables. Use football cues through color, spacing, and subtle pitch-line geometry rather than decorative clutter.

## Color Palette

Use the CSS variables in `src/styles.css` as the source of truth.

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--pitch` | `#0b5d3b` | `#0a4f34` | Primary brand color, hero headings, active accents |
| `--pitch-2` | `#0f7a4c` | `#0d6c46` | Secondary pitch color and support accents |
| `--bg` | `#f5f3e8` | `#08130f` | Page background |
| `--surface` | `#fffdf4` | `#111c17` | Cards, controls, panels |
| `--surface-2` | `#ebe6d4` | `#192822` | Secondary controls and quiet blocks |
| `--surface-3` | `#d9d1b8` | `#233930` | Flags, status pills, compact fills |
| `--text` | `#101c16` | `#fbf8ea` | Main text |
| `--muted` | `#5c625b` | `#b9c0b5` | Metadata, helper text, timestamps |
| `--line` | `rgba(16, 28, 22, 0.14)` | `rgba(255, 255, 255, 0.12)` | Borders and dividers |
| `--accent` | `#f2c94c` | `#f4c95d` | Floodlight gold, favorite states, highlights |
| `--danger` | `#c0392b` | `#ff715b` | Rivalry, warning, decisive tags |
| `--blue` | `#2374ab` | `#65a9e8` | Calendar and information tags |
| `--purple` | `#6f4bb2` | `#a184d8` | Must-watch and special story tags |
| `--green` | `#1f8f5f` | `#54c98d` | Host nation and positive states |

## Color Rules

- Use `--pitch` for primary brand moments and high-confidence actions.
- Use `--accent` sparingly for attention, favorites, and "must notice" highlights.
- Keep large backgrounds on `--bg`; keep content surfaces on `--surface`.
- Use `--muted` for metadata only. Do not use it for important labels or actions.
- Use semantic tone classes for tags: `tone-red`, `tone-amber`, `tone-blue`, `tone-green`, `tone-purple`, and `tone-slate`.

## Layout

- Keep the app information-dense, especially match cards, tables, filters, and team cards.
- Use 8px or smaller border radii for cards and panels.
- Prefer full-width bands for page sections. Cards should frame repeated items or focused tools, not entire page sections.
- Keep pitch-line background treatments subtle and low contrast.

## Typography

- Use the existing system sans stack from `src/styles.css`.
- Headings should be bold and compact.
- Eyebrows are uppercase, 0.8rem, and use the brand/accent color.
- Body copy should remain easy to scan with `line-height: 1.65`.
- Do not use negative letter spacing.

## Components

- Primary links and buttons should use `--pitch` with chalk text.
- Secondary links and icon buttons should use `--surface` with a `--line` border.
- Cards should use `--surface`, `--line`, and `--shadow`; table and dense utility cards can drop the shadow.
- Filter controls should sit on a pitch-tinted band with white/chalk controls.
- Favorite cards use a gold border treatment, not a heavy fill.

## Accessibility

- Preserve light and dark theme tokens together when adding new colors.
- Maintain visible borders on controls and cards.
- Keep important text on high-contrast pairs: `--text` on `--surface`, or `--chalk` on `--pitch`.
- Do not communicate status by color alone; keep readable labels inside tags and pills.
