<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

<!-- BEGIN:portfolio-rules -->
# Nothing Ever Happens Portfolio — Agent Rules

## Design Constraints (NON-NEGOTIABLE)
- **Colors**: ONLY `#000000` and `#FFFFFF`. No other colors, no gradients mixing other hues.
- **Headings**: ONLY these 5 phrases allowed as section headers: `NOTHING`, `ITS OVER`, `WEST HAS FALLEN`, `WOULD YOU PLEASE LOOK AT THE TIME`, `NOTHING EVER HAPPENS`
- **Assets**: ONLY use files from `/public/images/` and `/public/videos/`. Do NOT generate or fetch external images.
- **Typography**: Cinematic scale. Headings use `clamp()` at massive sizes. Chaos is the goal.

## Component Rules
- Use shadcn components from `@/components/ui` where possible (Button, Card, Badge, Dialog, etc.)
- Use custom components from `@/components` (ScrollVelocity, LetterGlitch, SplitText, ProfileCard, etc.)
- All new components go in `@/components/`
- Client-side animations/interactions MUST be in `"use client"` components

## Layout Rules
- NO navbar. NO footer nav. NO CTA buttons that make sense.
- Absolute positioning is preferred over grid/flex for the chaotic feel
- Overlap elements. Rotate elements. Break every convention.
- The page must scroll vertically but sections can spill horizontally

## Motion Rules
- Use `motion/react` for all animation (NOT `framer-motion`)
- Use GSAP + ScrollTrigger for scroll-driven effects
- Use existing ScrollVelocity component for marquee strips

## Code Quality
- TypeScript strictly — no `any` unless absolutely unavoidable
- All image paths: `/images/filename` (Next.js serves from `/public`)
- All video paths: `/videos/filename`
- `"use client"` at top of any file using hooks, motion, or browser APIs
<!-- END:portfolio-rules -->
