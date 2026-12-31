# Zibit

**Play with bits. Understand computing.**

Zibit is an interactive Binary and CS Fundamentals Playground for CS students, styled as a retro pixel arcade console. Flip bits in a live register, clear 12 quest levels plus an endless random arcade, convert between binary/octal/decimal/hex in every direction with step-by-step methods, add and subtract with visible carry/borrow, encode two's complement, explore bitwise operations column by column, encode/decode ASCII text, practice in the Challenge Arena, learn from 9 short lessons, and cram with a searchable Cheat Sheet.

Live: https://zibit.vercel.app · Free, no account, EN/TL, dark arcade theme + light paper theme.

## Pages
Dashboard (live bit console, daily challenge, level map) · Bit Playground (4/8/16/32-bit, signed/unsigned) · Levels (12 quests, random replays, endless generator, XP/hearts/SFX) · Number Lab (all conversion pairs, arithmetic, two's complement) · Logic Lab (AND/OR/XOR/NOT/shifts + truth tables) · Text Lab (ASCII encode/decode) · Challenge Arena (random 10-question sessions) · Learn (9 lessons with Try It Yourself) · Cheat Sheet (searchable, printable) · Settings (theme, language, sound, animation, progress export/import/reset).

## Run locally
Any static server, e.g. `npx serve .` — then open the printed URL.
Tests: `npm test`

## Stack
HTML/CSS/JavaScript (no build step), embedded CC0 pixel fonts (Pixel Operator, Home Video) + Press Start 2P/Silkscreen HUD labels, Pixelarticons (MIT), original individual pixel sprites (one image each, see ASSETS.md), BigInt register math, edge OG/icon (`@vercel/og` pinned ^0.6.8), Vercel, localStorage only (`zibit_v2_*` keys). No accounts, no tracking, no analytics.

MIT © 2026 Michael Angelo Ricamata

## Project layout
`index.html` (shell + boot) · `assets/css/` (fonts, app) · `assets/js/`
(app, core math, pixel icons, sprite data URIs) · `assets/img/` (halftone
backgrounds per theme, individual sprite PNGs) · `api/` (edge OG + icon) ·
`tools/` (background generator) · `tests/` (`npm test`).
Source sprite sheets in `assets/img-src/`, `tools/` and `tests/` are
repo-only (`.vercelignore`) and are not deployed.
