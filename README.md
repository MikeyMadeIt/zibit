# Zibit

**Play with bits. Understand computing.**

Zibit is an interactive Binary and CS Fundamentals Playground for CS students: flip bits in a live register (4/8/16/32-bit, signed and unsigned), convert between binary, octal, decimal and hex in every direction with step-by-step methods, add and subtract with visible carry/borrow, explore bitwise operations column by column, decode ASCII text, and practice in the Challenge Arena.

Live: https://zibit.vercel.app · Free, no account, EN/TL, dark-first with light theme.

> **Status:** Phase 1 sample of the approved blueprint — new shell/design system, Dashboard and Bit Playground are rebuilt; Number Lab, Logic Lab, Text Lab, Challenge Arena, Learn, Cheat Sheet and Settings are being rebuilt next.

## Run locally
Any static server, e.g. `npx serve .` — then open the printed URL.
Tests: `npm test`

## Stack
HTML/CSS/JavaScript (no build step), Inter + JetBrains Mono, Lucide icons, BigInt register math, edge OG/icon (`@vercel/og` pinned ^0.6.8), Vercel, localStorage only (`zibit_v2_*` keys). No accounts, no tracking, no analytics.

MIT © 2026 Michael Angelo Ricamata
