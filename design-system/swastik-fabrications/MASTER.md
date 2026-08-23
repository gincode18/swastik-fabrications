# Swastik Fabrications — Master Design System

> Authored from the verified UI/UX Pro Max rule library because this installation does not include the optional searchable data script.

## Surface and strategy

**Primary surface:** Decide / Learn marketing experience.

The composition must persuade high-consideration B2B buyers through project scale, process clarity, and real photography. Each section should land one idea and move the visitor toward a project discussion.

**Positioning:** Heavy engineering × luxury wedding infrastructure.

## Visual direction

- **Style:** editorial architecture portfolio with industrial precision.
- **Mood:** established, restrained, warm, materially rich, never flashy.
- **Composition:** asymmetric editorial layouts, large photographs, thin rules, numbered labels, and deliberate whitespace.
- **Avoid:** generic icon-card grids, glassmorphism, tech gradients, invented metrics, decorative dashboard UI, and wedding-planner florals.

## Color tokens

| Token | Value | Use |
|---|---|---|
| Canvas | `#F2F0EA` | Main warm architectural background |
| Paper | `#FAF9F5` | Elevated content surfaces |
| Ink | `#171916` | Primary text and dark sections |
| Steel | `#596059` | Secondary copy |
| Line | `#D6D3C9` | Dividers and quiet borders |
| Brass | `#A77A3E` | Single premium accent |
| Brass light | `#D3B17B` | Dark-surface accent and focus detail |
| Pine | `#27352C` | Optional deep natural supporting tone |

Primary text and actions must maintain WCAG AA contrast. Brass is an accent, not a body-text color on light surfaces.

## Typography

- **Display/headings:** Cormorant Garamond, self-hosted by `next/font`, medium/semibold. Architectural and premium without becoming bridal.
- **Body/navigation/UI:** Manrope, self-hosted by `next/font`, regular/medium/semibold. Clear, contemporary, engineering-led.
- **Labels:** uppercase Manrope at 11–12px with 0.14–0.18em tracking.
- **Body:** minimum 16px on mobile, 1.6–1.75 line-height, 60–72 character measure.
- **Hero:** fluid `clamp()` scale; avoid single-word orphan wrapping.

## Layout

- Max content width: `1440px`; reading width: `680px`.
- Gutters: 20px mobile, 32px tablet, 48–64px desktop.
- Section rhythm: 80px mobile, 120–160px desktop.
- Use a 12-column desktop grid and asymmetric spans.
- Photography keeps explicit aspect ratios to prevent CLS.
- Sticky navigation must not cover keyboard-focused elements.

## Photography

- Use only supplied Swastik project imagery.
- Sequence visual story as: scale → completed venue → details/craft.
- Hero uses exterior photograph with restrained dark scrim and left/bottom focal copy.
- Interior images should be cropped around ceiling geometry and spatial volume.
- Every meaningful image gets factual alt text; decorative duplicates use empty alt.
- `next/image` must include `sizes`; only hero preloads.

## Components

- **Buttons:** squared architectural shape (2–4px radius), at least 48px tall, clear primary/secondary hierarchy.
- **Cards:** primarily image-and-rule compositions; avoid floating rounded boxes.
- **Section labels:** two-digit index + uppercase descriptor.
- **Project imagery:** edge-to-edge inside its composition, with restrained captions.
- **Process:** linear numbered sequence with strong typographic hierarchy, not icons.

## Motion

- **Cinematic, not chaotic:** motion carries the venue story from exterior scale into interior transformation.
- Hero uses a 29-second, silent, web-optimized showreel derived from the supplied project video; the original remains untouched.
- Framer Motion powers masked hero entrances, kinetic typography, scroll progress, editorial reveals, media parallax, and the marquee.
- Primary conversion copy and CTAs must remain visible without hydration; animation is progressive enhancement.
- 180–1,150ms durations depending on distance, using transform/opacity/clip-path only.
- Desktop may use a subtle decorative cursor halo; touch devices retain normal touch behavior.
- Never animate layout dimensions or block input.
- `prefers-reduced-motion: reduce` pauses the hero video at its poster frame and disables marquee, parallax, cursor, and reveal motion.

## Responsive and accessibility rules

- Mobile-first; verify at 375px, tablet, and desktop.
- No horizontal scrolling.
- Every tap target at least 44×44px (48px preferred).
- Visible `:focus-visible` outline with sufficient contrast.
- Semantic headings progress sequentially.
- Include a skip link.
- Mobile conversion actions remain reachable without obscuring content.
- Do not rely on hover or color alone.

## Content integrity

No unverified statistics, client names, locations, certifications, testimonials, contact details, or technical guarantees. Missing launch content is tracked in `CONTENT_TODOS.md`.
