---
name: Portfolio - Muhammad Gleam Mulyawan
description: A robot line-follower track. One line writes the name, then leads to every project.
colors:
  crimson: "oklch(0.45 0.15 27.5)"
  crimson-dark-theme: "oklch(0.55 0.15 15)"
  field: "oklch(0.948 0.0053 106.5)"
  ink: "oklch(0.22 0.008 106.5)"
  field-shade: "oklch(0.895 0.009 106.5)"
  ink-soft: "oklch(0.43 0.01 106.5)"
  paper: "oklch(0.985 0 0)"
typography:
  display:
    fontFamily: "Onest, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 4.2vw, 3.75rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Onest, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 2.7vw, 2.4rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Onest, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
  caption:
    fontFamily: "Onest, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
rounded:
  zone: "0px"
  pill: "9999px"
components:
  button-default:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.field}"
    rounded: "{rounded.pill}"
    height: "56px"
    padding: "0 28px"
  button-default-hover:
    backgroundColor: "{colors.crimson}"
    textColor: "{colors.paper}"
  button-on-primary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
  zone:
    backgroundColor: "{colors.crimson}"
    textColor: "{colors.paper}"
    rounded: "{rounded.zone}"
---

# Design System: Portfolio - Muhammad Gleam Mulyawan

## Overview

**Creative North Star: "The Line-Follower Track"**

Gleam won a robotic line-follower competition, and the site is the track. One unbroken line enters at the left edge, writes "gleam", then runs past every project to a finish zone where the visitor gets in touch. A small robot drives the name on load and follows the line as the visitor scrolls. The line is the only decoration, so everything else stays plain.

## Colors

Tokens live in `app/globals.css`. The palette predates the redesign and was kept at the owner's request.

- **Field / ink:** page and text. The dark theme swaps them, so the tape turns white.
- **Crimson:** the robot, zones (hero project, finish), selected and hover states. Used as solid areas or not at all.
- **Field shade:** ground for illustrations, screenshots and inputs.
- **Ink soft:** secondary text only.

No second accent colour. Links turn crimson on hover through `link-hover`, which is a lighter rose in the dark theme so it stays readable. Never use plain crimson for body-size text on the dark field.

## Typography

Onest throughout, loaded with `next/font`. Hierarchy comes from size and weight: 800 for headings, 600 for links and short facts, 400 for prose. Prose is capped near 58 characters. Headings stand alone: no label above them, no section numbers.

## Layout

- Board width is 1440px, centred. Side padding is 20px on phones and 56px on wide screens.
- The line lives in fixed columns: 31px from the left or right edge on phones; 7.6%, 50% and 92.7% on wide screens.
- Every section keeps the current column empty. On phones that means 64px of padding on the line's side.
- `--tape` (11px to 30px) sets the line's width. Corners and the robot scale from it.
- Sections differ in size and side. Do not repeat one image-and-text row down a page.

## Elevation & Depth

Flat. No shadows, blur or transparency layers. The line passes behind content; the robot drives above it. Panels that float (Live Room, page search) use a solid field and a 3px ink border.

## Shapes

Zones, images and panels have square corners. Buttons are pills. The line turns with a radius of twice its width.

## Components

- **Track** (`components/track.tsx`): wraps a page and draws the line through every `[data-track-turn]` in document order. Pages without the word begin with `TrackStart`. Inside `[data-track-invert]` the line turns light.
- **Turn:** the spacer between sections that moves the line to another column.
- **Robot:** a racing line follower from above, with two white rear wheels and a crescent sensor bar on a neck. It also marks the current page in the phone menu, the missing page, and loading.
- **ProjectVisual** (`components/project-art.tsx`): a real screenshot, or a flat drawing captioned "Illustration" when none exists.
- **Footer:** a low crimson band with the call to action, then a checkered finish line across the full page. The links and the parked robot share the strip behind it. The last column before the footer must be the right one.
- **Icon** (`app/icon.svg`): a white "g" in tape strokes on crimson. `favicon.ico` and `apple-icon.png` are rendered from it.
- **Button:** ink pill that turns crimson on hover; `onPrimary` for crimson zones; `cta` for the one main action.

Motion is the robot and little else. It holds still when the visitor asks for reduced motion.

## Do's and Don'ts

- **Do** put LinkedIn first wherever there is a main action.
- **Do** label drawings as illustrations.
- **Do** add projects in `lib/projects.ts`; the pages read from there.
- **Don't** run the line across text.
- **Don't** add glass, gradients, shadows, rounded cards or monospace labels.
- **Don't** fade sections in on scroll.
- **Don't** publish figures without a source.
