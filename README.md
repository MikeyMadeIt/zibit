# zibit

**The learn binary by tapping it.** Flip bits on an LED register and read the same value four ways — binary, octal, decimal, hex. Convert between any pair (binary↔hex, hex↔binary, octal↔hex, octal↔binary, decimal↔anything) with the method shown step by step: grouping, positional expansion, repeated division. Plus addition/subtraction with carry, two's complement, bitwise operations, ASCII, and timed bit games.

Live: https://zibit.vercel.app · Free, no account, EN/TL, light/dark.

## Run locally
Any static server, e.g. `npx serve .` — then open the printed URL.
Tests: `npm test`

## Stack
HTML/CSS/JS, signal-bench design (warm paper + ink + signal orange, Space Grotesk / IBM Plex Mono), Phosphor icons, edge OG/icon (`@vercel/og` pinned ^0.6.8), Vercel, localStorage only (`zibit_*` keys).

MIT © 2026 Michael Angelo Ricamata
