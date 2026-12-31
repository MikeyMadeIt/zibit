# Zibit graphics sources & licenses

Researched 2026-12-31 for the pixel graphics pass. Rule: free/licensed only,
no copying unlicensed art.

## Used in the site
- **Pixelarticons** — free icon set by Gerrit Halfmann,
  https://github.com/halfmage/pixelarticons — **MIT License**.
  Selected icons embedded in `assets/js/icons.js` with the MIT notice.
  (The Pro set is paid and is not used.)
- **Press Start 2P, Pixelify Sans, DotGothic16, Silkscreen, VT323** — Google Fonts,
  **SIL Open Font License 1.1**. Loaded from Google Fonts CDN.
- **Large generated mascot/scene pictures** — removed in v13 (Michael:
  sprite/pixel art only, no big picture). No longer shipped in the site.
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

## v13 pixel typography (researched 2026-12-31)
All text is pixel type now, chosen for readability at UI sizes:
- **DotGothic16** (Fontworks) — body/UI text. Based on a 16x16 bitmap
  gothic; even strokes make it readable for longer retro text.
  Google Fonts, SIL OFL 1.1.
- **Pixelify Sans** (Stefie Justprince) — headings/nav/buttons; variable
  weights 400-700 give hierarchy within one pixel family. SIL OFL 1.1.
- **Silkscreen** (Jason Kottke) — small labels/kickers. SIL OFL 1.1.
- **VT323** — numeric readouts/terminal values. SIL OFL 1.1.
- **Press Start 2P** (CodeMan38) — logo/boot only (too wide for body).
  SIL OFL 1.1.
- Considered: Handjet (OFL, dot-matrix but glitch reports in some apps),
  Departure Mono (OFL, self-host only, crisp at multiples of 11px) —
  not adopted; Google Fonts CDN keeps loading simple.

## DaFont Bitmap audit (Michael's source, 2026-12-31)
Checked https://www.dafont.com/bitmap.php per-font labels + author notes.
DaFont labels are indications only; the author's license governs.
- **Pixel Operator** (Jayvee Enaguas) — DaFont: Public domain/GPL/OFL;
  author note: **CC0 1.0**. Commercial-safe candidate, very readable.
  Not adopted: no official CDN; self-hosting a binary font through the
  text-only GitHub connector would need base64 embedding. DotGothic16
  (OFL, Google Fonts) covers the same readable-body role.
- **Dogica / Dogica Pixel** (Roberto Mocci) — **SIL OFL 1.1**, commercial
  allowed, credit not required for raster use. Same self-host issue.
- **Kiwi Soda** (jeti) — **CC BY 4.0**, commercial allowed with credit;
  bouncy display face, too playful for body text.
- **W95FA** (MadeByArne/FontsArena) — **SIL OFL 1.1**; Windows-95 UI
  look, off-identity for Zibit.
- **Rejected — Free for personal use:** Daydream, Minecraftia,
  Determination, Pix32, Pixelta, and most Style-7 Pixel-7 family.
  Not used anywhere.
- **Not adopted despite "100% Free" label:** Minecraft, VCR OSD Mono,
  Alagard, Rainy Hearts, Upheaval, Perfect DOS VGA 437 — label alone is
  not a license text, and Minecraft/VCR names carry third-party
  trademark associations. OFL Google Fonts equivalents preferred.

## 1001Fonts Pixel audit (Michael's source, 2026-12-31)
Checked https://www.1001fonts.com/pixel-fonts.html (595 fonts).
- **Home Video / Pixeloid Sans / Pixeloid Mono** (GGBotNet) — listed
  Public domain/GPL/OFL on DaFont; GGBotNet releases are CC0/OFL.
  Commercial-safe candidates. Not adopted: self-host/binary-embed issue
  as above; Pixelify Sans + DotGothic16 (OFL CDN) cover the roles.
- **EXEPixelPerfect, pixelFJ8pt1** — 1001Fonts Free For Commercial Use
  License (FFC): commercial use + webfont conversion + app embedding
  allowed, no modification/redistribution of the font itself.
  License-safe but tiny native grids (8-9px), weaker body readability.
- **Rejected — personal use only:** Arcade Classic (Pizzadude, readme:
  non-commercial only), Pixelta (Blankids), Game Paused DEMO (demo).
- Rule kept: only OFL/CC0/CC-BY or explicit commercial licenses ship.

## Pixelrepo audit (Michael's source, 2026-12-31)
Checked https://pixelrepo.com/ + https://pixelrepo.com/licenses.
- Free Asset License v1.0: personal + commercial use and modification
  allowed, **attribution required** ("Assets by Pixelrepo"), no
  redistribution/resale/repackaging, no AI training.
- Paid collections: commercial license on purchase (not bought).
- No fonts found; catalog is game sprites/items/UI pieces.
- Not adopted: embedding assets in a public GitHub repo risks the
  no-redistribution clause, attribution would be required in-product,
  and game-item sprites do not fit Zibit's bit-register identity.
  Original Zibi sprite + Pixelarticons (MIT) remain the art system.

## CraftPix audit (Michael's source, 2026-12-31)
Checked https://craftpix.net/categorys/pixel-art-sprites/ +
https://craftpix.net/file-licenses/.
- **Freebie products:** unlimited personal/commercial projects, sell
  games with assets, modification allowed, **no attribution required**.
- **Forbidden:** reselling/redistributing source art files (incl.
  slightly modified) in a way usable by another end user; no AI
  training use. Premium/paid: same shape, purchase required.
- Not adopted: Zibit is a public open-source repo — committing CraftPix
  sprite files would redistribute source art, which the license bans.
  Only safe if assets stay out of the repo / are not extractable, which
  conflicts with this project's open-source setup. Original Zibi sprite
  remains the mascot; CraftPix freebies are a future option for a
  closed-source game build.

## v14 handheld-console + arcade levels (2026-12-31)
Michael: use the sources he gave, visibly. What actually shipped:
- **Pixel Operator** (Jayvee Enaguas, from DaFont's Bitmap list) — **CC0 1.0**
  (license verified in font metadata). Subset to WOFF2 and embedded in
  `assets/css/fonts.css`; now the body/UI pixel text everywhere.
- **Home Video** Regular (GGBotNet, from 1001Fonts' Pixel list;
  official repo `ggbotnet/fonts-cc0`) — **CC0 1.0**. Embedded WOFF2;
  headings/display. (Home Video Bold is a reverse-block face; not used
  for headings.)
- **Press Start 2P + Silkscreen** — SIL OFL 1.1 via Google Fonts;
  HUD/level labels.
- **Original sprite sheet** generated for Zibit (Zibi robot 4 frames +
  star/heart/chip/bolt/cartridge/potion/key/chest item sprites),
  chroma-keyed and sliced Piskel-style, animated with CSS `steps()`.
  Item-sprite/UI language follows Pixelrepo/CraftPix catalogs; no
  third-party art copied (their licenses ban source redistribution,
  and this repo is public).
- **NES.css** (MIT) evaluated: pixel-border/chunky-button language
  adapted in our own CSS; framework not imported (would fight our
  tokens/fonts). **Pixelarticons** (MIT) already in use.
- **Kaplay / Phaser** (both MIT) evaluated: full game engines are
  overkill for DOM levels; not adopted. **p5.js** (LGPL-2.1) not
  needed. **Howler.js** (MIT) not needed: SFX are original WebAudio
  square-wave blips in jsfxr style (jsfxr itself is Unlicense).
- **itch.io / OpenGameArt**: per-asset licenses vary; only CC0/MIT/
  CC-BY packs would be adopted, none needed this round.

## v15 full build: individual sprites
- Every sprite is now ONE individual image (one pic each): 5 Zibi poses
  (idle/blink/wave/happy/celebrate) + star, heart, chip, bolt, cartridge,
  potion, key, chest, coin, gem, sword, shield, book, calculator, flask,
  crown. Each lives as its own PNG in `assets/img/sprite-*.png` and its own
  data URI export in `assets/js/images.js`.
- They were drawn programmatically pixel-by-pixel for Zibit (Piskel-style
  workflow: small grid, limited palette, nearest-neighbor scaling).
  No combined sprite sheet is displayed anywhere; the old sheet/strip and
  big generated pictures were removed. Animation swaps individual pose
  images instead of sliding a sheet.
- No third-party art is copied. Pixelrepo/CraftPix remain catalog/language
  references only (their licenses ban source redistribution in a public repo).

## v16 sprite restoration (2026-12-31)
- Michael: v15 programmatic sprites "pumanget", magulo, mobile first.
- Restored the original generated Zibi/item sprite art (created for Zibit)
  and generated a matching second set (book, calculator, coin, gem, shield,
  sword, crown, flask). Sheets sliced by connected components, chroma-keyed,
  shipped as ONE sprite per image/data URI in `assets/js/images.js` +
  individual PNGs in `assets/img/sprite-*.png`.
- Repo check: Kenney Pixel UI / Robot Pack (CC0), OpenGameArt CC0 packs and
  Pixelarticons (MIT, already used) remain license-safe options; CraftPix /
  Pixelrepo source art still not redistributed in this public repo.
- CSS rewritten mobile-first as one clean system (no layered overrides).

## v48 bit-horizon background (2026-12-31)
- Michael rejected the v47 mosaic. New background is original generated
  pixel art: aurora ribbons, bit-stars (0/1/sparkles), pixel moon/sun,
  stepped clouds, and a two-layer skyline "bit horizon" whose rooflines
  dissolve upward in a Bayer ordered-dither pixel fade; corners/edges fade
  the same way and the centre stays calm for reading.
- Generated by our own `tools/generate-background.mjs` (deterministic seed)
  into `assets/img/bg-bit-horizon-dark.svg` / `-light.svg`.
- Technique references checked online: Nightgrain
  (https://github.com/winchxyz/nightgrain, MIT) and Pixel Dither
  (https://pixel-dither.roshanprasad.design/, MIT) for Bayer dithering.
  No code, palette, or artwork was copied from them; the Bayer matrix is
  the classic public-domain ordered-dither pattern.

## v49 bit-horizon strengthening + boot background fix (2026-12-31)
- Michael asked for the background improved further and reported the loading
  screen background had disappeared. Root cause: the critical inline boot CSS
  used the `background:` shorthand after app.css, resetting the art image.
  Boot now paints the horizon art directly in critical CSS (both themes),
  preloads the active theme's SVG, and the boot card sits on a translucent
  pixel panel over the scene.
- Art strengthened in `tools/generate-background.mjs`: moon/sun, clouds and
  new floating bit-islands moved into the portrait-safe centre band (mobile
  cover-crop no longer hides them), midground data-hills, falling-bit rain,
  shooting pixel streaks, taller skyline, stronger aurora/stars/windows and a
  horizon glow line. A calm-centre veil in CSS keeps text readable.

## v50 background lower opacity + boxless loading screen (2026-12-31)
Bit-horizon art lowered to 52% opacity (dark) / 46% (light) with a stronger
calm-centre veil; home console scene muted with a translucent veil. Loading
screen panel/box removed — sprite, logo, register and progress sit directly
on the scene with drop/text shadows for readability.

## v51 halftone bit-waves background (2026-12-31)
Michael supplied halftone dot-wave references and asked for a dark version
tugma sa Zibit system, plus a light version. The shipped background is
original generated art — no reference image, code, or palette copied:
flowing halftone waves where dot diameter + opacity follow a smooth wave
field (dense crests at corners/edges, calm centre), recolored navy/teal/
blue/coral (dark) and cream/blue/teal (light). Generated by our own
`tools/generate-background.mjs` into `assets/img/bg-halftone-waves-dark.svg`
/ `-light.svg` (~107 KiB raw, ~24 KiB gzip each; dots are round-cap strokes).
Replaces the v48–v50 bit-horizon art. Loading screen uses the same art with
no box; its register tiles flip 0/1 + change color while loading and land
on 00101010 = 42 (reduced-motion / motion-off skips the boot entirely).

## v52 boot bits = Playground tiles + tighter halftone (2026-12-31)
Loading register tiles now match the Bit Playground `.bit` tile exactly
(size/radius/font/LED dot/ON glow, theme tokens): no flip or transform —
slow ON/OFF color fade only (0.45s background), one wave step per progress
segment below it, landing on 00101010 = 42. Halftone background regenerated
with a slightly tighter dot pitch (STEP 13 -> 11, dikit-dikit konti;
~143 KiB raw, ~32 KiB gzip each).

## v53 smaller/closer halftone + new OG card (2026-12-31)
Halftone dots regenerated smaller and closer (STEP 11 -> 9, max diameter
8.9 -> 6.7, lower dot opacity) and the art layer lowered again in CSS
(body .78 dark / .74 light, boot .80 / .76). Desktop (>=1024px) scales the
art with clamp(1400px,115vw,1750px) instead of cover-stretching, so dot
size stays consistent on wide screens. OG image rebuilt tugma sa system:
halftone dot-wave background, Bit Playground register panel with Playground
tiles (LED dot, nibble gap), tool chips, original Zibi sprite in its tile,
URL + free/no-account. The old equation text was removed from the card.

## v55 finer theme pixels + subtler halftone (2026-12-31)
Michael liked the pixel-dissolve theme switch but asked for smaller boxes:
theme pixel cells are now ~22px on phones / ~28px on desktop (was 44/60),
with 20ms-quantized wave delays, three base shades per theme and rarer
accents. Halftone background regenerated finer and subtler: STEP 9 -> 8
with staggered rows, max dot diameter 6.7 -> 5.6, lower dot opacity, and
the art layer lowered again in CSS (body .68 dark / .64 light, boot
.72 / .68) with a slightly stronger calm-centre veil. Desktop art scale
clamp(1500px,108vw,1800px) so dots stay fine on wide screens.

## v56 smooth theme switch + deeper OG + boot scene (2026-12-31)
Michael reported the theme animation lagged and the OG looked flat, then
asked for a loading background distinct from the system background. Theme
dissolve rebuilt on a single canvas + rAF (was 700-1,700 DOM cells each
with its own stepped transition); page colour transitions and animations
freeze while the theme commits underneath. OG card gained depth: stacked
offset frames, gradients, layered wordmark shadows, glowing register
tiles, sprite platform/shadow, floating pixels. Loading screen now has
its own original pixel scene (aurora ribbons, pixel moon/sun, stepped
clouds, bit-stars, skyline horizon) generated by
`tools/generate-boot-scene.mjs` into `assets/img/bg-boot-scene-*.svg`,
distinct from the site halftone background; still no box.

## v57 boot scene halftone blend (2026-12-31)
Michael liked the loading scene and asked for it to echo the system
background a little. `tools/generate-boot-scene.mjs` now bakes a faint
halftone dot-wave layer under the aurora/moon/skyline scene: same ramp,
accents and blob/band wave field family as
`tools/generate-background.mjs`, at roughly half the effective opacity,
with crests pulled into the portrait-safe centre band (mobile cover-crop)
plus desktop corners, and a calm centre where Zibi/logo/register sit.
One SVG per theme as before (~115 KiB raw each), still no box, scene
unchanged on top.

## v58 system background scene echo (2026-12-31)
Michael clarified the direction: the system background itself should echo
the loading screen a little, so after loading there is a beautiful
continuation. `tools/generate-background.mjs` now bakes a faint echo of
the boot pixel scene over the halftone dot waves — aurora ribbons,
bit-stars with sparse 0/1 glyphs, ghost moon/sun, stepped clouds, data
hills and a two-layer skyline horizon with lit windows — at a fraction
of the boot opacity, full-width so ribbons/skyline survive the portrait
centre crop, calm centre retained. Frame shortened 1680x1050 -> 1680x900
so aurora and skyline both fit desktop viewports. Same deterministic
generator, one SVG per theme (~237 KiB raw each). Boot scene moon also
moved right/up with a star-free centre so nothing sits behind the
Zibi wordmark.
