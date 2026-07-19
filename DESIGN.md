# DESIGN SYSTEM — Nothing Ever Happens Portfolio

## Philosophy
This is NOT a normal portfolio. It is a monument to **maximum chaos** — deliberately unorganized, unexpectable, and brutally cinematic. A True Chud does not care about clean layouts or whitespace. He knows: *Nothing Ever Happens.*

## Colors
Strictly **TWO** colors only:
- `#000000` — The Void
- `#FFFFFF` — The Light

No gradients mixing other hues. Only black and white. Stark. Brutal. Honest.

## Typography
- **Display / Hero**: `Black Han Sans` — monstrous weight, cinematic scale
- **Body / Mono**: `Geist Mono` — cold, terminal, indifferent
- **Accent / Rotated**: `Inter` — clean chaos when rotated or skewed
- Sizes: Use `clamp()` aggressively. Think `clamp(4rem, 20vw, 20rem)` for headings.
- Letterforms may be: rotated, inverted, stretched, scattered, overlapped

## Allowed Headings (Eye-Catchers ONLY)
1. `NOTHING`
2. `ITS OVER`
3. `WEST HAS FALLEN`
4. `WOULD YOU PLEASE LOOK AT THE TIME`
5. `NOTHING EVER HAPPENS`

## Layout Principles
- **NO grid system** — absolute and fixed positioning everywhere
- **NO padding conventions** — elements bleed to edges or float arbitrarily
- **Overlap everything** — text on images on gifs on video
- **Rotate freely** — elements at -45deg, 90deg, -15deg, etc.
- **Mix sizes violently** — tiny text next to enormous text
- **Scroll layers** — parallax, velocity scroll, fixed backgrounds

## Sections (Chaotically Ordered)
1. **HERO** — Fullscreen LetterGlitch bg, massive "NOTHING EVER HAPPENS" headline, video autoplay
2. **MARQUEE STRIP** — ScrollVelocity with all 5 key phrases cycling
3. **THE COLLAPSE** — ITS OVER section, gifs scattered absolutely
4. **THE WEST** — WEST HAS FALLEN, video loop, profile card
5. **THE CLOCK** — WOULD YOU PLEASE LOOK AT THE TIME, clock gif, CircularText
6. **THE VOID** — NOTHING section, final ScrollVelocity, closing statement
7. **FOOTER** — One line. Nothing.

## Assets (from /public)
### Images
- `billions-must-love-nature.png`
- `billions-must-love.jpg`
- `billions-must-read.jpeg`
- `book-of-nothing-happened.jpeg`
- `chud-face-square.jpg`
- `chud-in-suit.jpeg`
- `error-404-happening-not-found.png`
- `i-need-more-knowledge.png`
- `take-rest-king-its-summer.png`
- `the-west-has-fallen-square.webp`

### GIFs (use liberally)
- `a-chud-does-not-concern-himself-with-what-happens.gif`
- `chud-crying-river.gif`
- `chud-egypt.gif`
- `chud-enjoy-drink.gif`
- `chud-love-frame.gif`
- `chud-music-party.gif`
- `chud-shush.gif`
- `chud-vibing.gif`
- `chuddha-medidation.gif`
- `chuddha-sacrifice.gif`
- `look-at-the-time-nothing-clock.gif`
- `matrix-agent-chud.gif`
- `monarchy-chud.gif`
- `what-if-it-wont.gif`

### Video
- `chudjak-animated-west-has-fallen.mp4`

## Motion
- Use `motion/react` for scroll-driven animations
- Use GSAP ScrollFloat for text entrances
- Use ScrollVelocity for marquee strips (multiple, different speeds)
- Cursor: custom crosshair or none
- No loading spinners. Nothing loads. Nothing ever happens.

## Interaction
- Minimal hover states — invert color only
- No navigation bar (True Chuds don't navigate)
- No CTAs (he has nothing to offer and doesn't care)
- One easter egg: clicking anywhere on the hero triggers the shush gif
