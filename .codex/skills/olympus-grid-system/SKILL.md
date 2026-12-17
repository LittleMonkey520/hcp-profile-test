---
name: olympus-grid-system
description: Size and align page-level Olympus regions using exported grid columns, gutters, and responsive spans.
---

The exported Olympus grid has up to 12 equal columns, 16px outer margins, and 16px gutters. Content spans 3–12 columns. Use 12, 6, 4, or 3 where they fit, and center or offset narrower regions as needed. The guides show 1440px (lg), 375px (sm), and an 8px guide. Other breakpoint values are unspecified. In Figma, Control-G shows the AppShell template's grid overlay.

- `Grid` from `@/components/zeta/layouts/grid` already implements the horizontal inset, gutter, and row gap, each defaulting to 16px. Use one `Grid columns={12}` as the route page root, with each section in a `GridItem span`. Avoid `p-*`, `px-*`, and `gap-*` on or around the grid; they add or override spacing and can misalign sections. Use `py-*` for vertical padding and the `margin` prop to change the horizontal inset.
- Let the page grid use the available shell canvas width. Do not add `max-w-*`, `mx-auto`, or equivalent centered maximum-width page wrappers unless the user or design reference calls for them. Narrower sections, components, and dialogs may be intentional; size those to their content without constraining the whole page.
- Keep sibling sections in that same grid. If a feature renders multiple sections, return their `GridItem`s in a fragment rather than nesting another `Grid` inside a `GridItem`.
- Align page headers, panels, full-width sections, and supporting rails to shared columns within the existing canvas. For content within a section, prefer a matching Olympus layout or published composition; use CSS grid when the catalog has no matching layout.
- Use existing project primitives or tokens for grid spacing and component tokens within each region. Keep shell chrome, navigation, dialogs, and component internals outside the page grid unless an explicit change is permitted by `shell-constraints.json`.
- Follow the reference or established project reflow at narrow widths. Retain task hierarchy and access to supporting content. Ask for the intended behavior if neither source covers a requested breakpoint.

Check alignment and overflow at the requested widths, including the narrowest. For code changes, use the project's design-system guard in `.codex/skills/design-system-guard/SKILL.md` for verification.
