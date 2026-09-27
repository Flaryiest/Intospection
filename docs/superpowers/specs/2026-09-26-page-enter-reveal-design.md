# Page-enter reveal animation

Date: 2026-09-26
Scope: `web/` only

## Goal

Give each page a brief, calm entrance. When a page mounts, its title, subtitle,
and major content blocks fade in and rise a few pixels, one after another, over
well under a second. The effect should read as polish, not as a feature.

## Decisions

- Trigger: page enter only. No scroll-into-view tracking.
- Scope: page headers and top-level section blocks. Lists move as one unit,
  never item by item.
- Implementation: global CSS keyframe applied through a `data-reveal`
  attribute. No new components, hooks, dependencies, or inline styles.
- Replay: happens naturally on every route change because React Router
  remounts the page component. Navbar, footer, cursor canvas, and command
  palette live in `Layout.tsx` and never animate.
- Reduced motion: fully disabled under `prefers-reduced-motion: reduce`.

## Motion spec

Defined once in `web/src/index.css`, after the theme variables.

```css
@keyframes reveal {
    from {
        opacity: 0;
        transform: translateY(10px);
    }
    to {
        opacity: 1;
        transform: none;
    }
}

[data-reveal] {
    animation: reveal 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;
}

[data-reveal='1'] { animation-delay: 60ms; }
[data-reveal='2'] { animation-delay: 120ms; }
[data-reveal='3'] { animation-delay: 180ms; }
[data-reveal='4'] { animation-delay: 240ms; }
[data-reveal='5'] { animation-delay: 300ms; }
[data-reveal='6'] { animation-delay: 360ms; }
[data-reveal='7'] { animation-delay: 420ms; }

@media (prefers-reduced-motion: reduce) {
    [data-reveal] {
        animation: none;
    }
}
```

Notes on the choices:

- 400ms duration, 60ms step, 10px rise. A five-block page finishes in about
  650ms.
- `both` fill mode keeps a block invisible until its delay elapses, so later
  blocks do not flash before their turn.
- The `to` keyframe uses `transform: none`, not `translateY(0)`. A lingering
  transform would turn the block into a containing block for any
  `position: fixed` descendant. None exist today inside animated blocks, but
  this keeps that true by construction.
- Attribute selectors are used rather than a class so the rule lives in the
  global stylesheet and does not collide with CSS module hashing.
- Index 0 has no delay rule; it starts immediately.

## Block map

Each page assigns `data-reveal="n"` to the elements below. Everything not
listed is static.

### Home (`pages/home/home.tsx`)

| n | Element |
|---|---|
| 0 | `h1.title` |
| 1 | `p.subtitle` |
| 2 | `p.introText` |
| 3 | `div.sectionTwo` |

The two `.sectionDivider` hairlines stay static.

### Experiences (`pages/experiences/experiences.tsx`)

| n | Element |
|---|---|
| 0 | `h1.title` |
| 1 | `p.subtitle` |
| 2 | Work `section` and the `aside` column |
| 3 | Learning `section` |
| 4 | Someday `section` |
| 5 | Log `section` |

The aside sits beside Work in the two-column layout, so they share step 2 and
rise together. The `.divider` hairlines between sections stay static.

### Writing (`pages/writing/writing.tsx`)

| n | Element |
|---|---|
| 0 | `h1.title` |
| 1 | `p.subtitle` |
| 2 | `div.subscribe` |
| 3 | `div.articleList` |

The `.divider` stays static. The loading placeholder keeps its existing
`delayedLoading` behaviour and is not given `data-reveal`. The error and
empty-state messages are static.

### Article (`pages/writing/article.tsx`)

Only the loaded state animates.

| n | Element |
|---|---|
| 0 | back `Link` |
| 1 | `header.articleHeader` |
| 2 | `div.prose` |

Loading, error, and not-found branches are static.

### Artifacts (`pages/artifacts/artifacts.tsx`)

| n | Element |
|---|---|
| 0 | `h1.title` |
| 1 | `p.subtitle` |
| 2 | `TagFilter` root (attribute passed through, see below) |
| 3 | `div.tableWrap` |
| 4 | `p.count` |

`TagFilter` renders its own root `div`. Rather than wrap it, the component
accepts and spreads a `data-reveal` prop onto that root. The loading and error
text, the overlay, and the sidebar are untouched. The sidebar and overlay are
siblings of the animated blocks, not descendants, so their fixed positioning is
unaffected.

## Behaviour with async content

Artifacts and articles load through the cached loaders in `hooks/`. In
production `Layout.tsx` preloads both on first mount, so the lists are usually
present on the first paint of those pages and animate in sequence with the
header. When a list is still pending, the header animates alone, the loading
placeholder appears after its existing one-second delay, and the list block
animates at its own assigned delay when it renders. That reads as intentional
rather than as a glitch.

## Out of scope

- Scroll-triggered animation for content below the fold.
- Per-item stagger inside lists.
- Exit animations on route change.
- Any change to the navbar, footer, command palette, or cursor canvas.
- Any change to `api/`, `worker/`, or `scripts/`.

## Verification

CSS keyframes have no unit-testable surface, so verification is:

1. `npm run lint` in `web/` passes.
2. `npm run build` in `web/` passes (type check plus Vite build).
3. `npm test` in `web/` still passes.
4. Visual pass in the dev server on all five routes: blocks appear in the
   listed order, nothing flashes early, layout does not shift once the
   animation completes. Checked in light and dark themes.
5. With reduced motion enabled at the OS level, every page renders with no
   animation.
6. On Artifacts, opening the sidebar after the reveal completes still positions
   it against the viewport edge.
