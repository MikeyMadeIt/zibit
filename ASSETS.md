# Zibit graphics sources & licenses

Researched 2026-12-31 for the pixel graphics pass. Rule: free/licensed only,
no copying unlicensed art.

## Used in the site
- **Pixelarticons** — free icon set by Gerrit Halfmann,
  https://github.com/halfmage/pixelarticons — **MIT License**.
  Selected icons embedded in `assets/js/icons.js` with the MIT notice.
  (The Pro set is paid and is not used.)
- **Press Start 2P, Pixelify Sans, Silkscreen, VT323** — Google Fonts,
  **SIL Open Font License 1.1**. Loaded from Google Fonts CDN.
- **Zibi mascot + terminal-room scene** — original generated pixel art made
  for Zibit (`assets/img/`, sources in `assets/img-src/`).
- **Zibi sprite sheet** — original 4-frame 32x32 sheet drawn for Zibit
  (`assets/img/zibi-sprite.png`), animated with CSS `steps()`.

## Tools / techniques researched (not copied)
- **Piskel** — https://github.com/piskelapp/piskel — **Apache License 2.0**
  sprite/pixel-art editor. Its workflow (frame-by-frame sprites, PNG
  spritesheet export, onion skinning) is the model for Zibi's sprite sheet.
  No Piskel code or art is included; artwork you create with it is yours.
- **Pixelorama** — https://github.com/orama-interactive/pixelorama —
  **MIT License** pixel-art editor (sprites, tiles, animation, spritesheet
  export). Future option for hand-editing sprites.
- **Kenney Pixel UI Pack / UI Pack Pixel Adventure** — https://kenney.nl —
  **CC0 1.0** (public domain, commercial use, no attribution required).
  Nine-slice panels/buttons inspired the stepped-corner CSS; no Kenney
  image assets are included, to keep Zibit's own phosphor-terminal look.
  Safe to adopt later if wanted.
- **NES.css** — MIT CSS framework; pixel borders/buttons reference only.
  Not included (its character sprites are third-party IP).
- **Departure Mono** — SIL OFL 1.1 pixel monospace; candidate if VT323 is
  ever replaced (self-hosted, sizes in multiples of 11px).

## Deliberately not used
- **Lospec palettes** — no site-wide license grant; per-palette terms vary.
  Zibit's palette is original. Only use a Lospec palette whose own page
  explicitly grants use (e.g. CC0-tagged).
- **Aseprite** — proprietary license for official builds; not used.
- Any itch.io / OpenGameArt pack without a clear CC0/MIT/CC-BY license
  stated on its own page.
