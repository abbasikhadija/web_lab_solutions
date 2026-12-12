# Week 04 — CSS Layout (solutions)

| File | Activity |
|------|----------|
| `warmup.html` | Warm-up: box G added, `flex-direction: column` on flex |
| `gallery.html` | A: Flexbox wrapping gallery · B: `justify-content` (uncomment the block) |
| `grid-gallery.html` | C: Grid with `repeat(auto-fit, minmax(250px, 1fr))` |
| `breakpoints.html` | D: mobile-first media queries at 640 / 768 / 1024 / 1280 |
| `position.html` | E: static, relative, absolute, fixed, sticky |
| `homework/layout-clone.html` | HW 2: grey-box homepage (Grid shell + Flexbox inside) |
| `homework/responsive-profile/` | HW 3: Week 02 profile responsive at 320px |
| `homework/layout-debug.html` | HW 4: three bugs, broken → fixed in comments |

Test at 320 / 640 / 768 / 1024 / 1280 with DevTools device toolbar (Ctrl+Shift+M).

## Activity E — the three sentences
- **Static** is the default: boxes sit in normal HTML order and `top/left` do nothing.
- **Relative** keeps a gap (its original space stays reserved); **absolute** is removed from the flow, neighbours close the gap, and it is positioned from the nearest ancestor that has `position: relative` (or the page if none).
- **Fixed** follows the window (never scrolls); **sticky** follows its **parent** — it sticks only while the parent is on screen.

## HW 1 — Flexbox Froggy / Grid Garden
Play them at flexboxfroggy.com and cssgridgarden.com and screenshot the final screen (no code to submit).

## Viva points
- **Flexbox** = 1D (row *or* column). **Grid** = 2D (rows *and* columns).
- **Main axis** → `justify-content`; **cross axis** → `align-items`. With `flex-direction: column` they swap.
- `flex: 1 1 160px` = `flex-grow: 1; flex-shrink: 1; flex-basis: 160px`.
- `fr` = a fraction of the free space in a grid.
- `auto-fit + minmax()` = responsive columns with no media query.
- **Mobile-first**: base CSS for phones, then `@media (min-width: …)` adds layout for bigger screens.
- Use `gap` on the container instead of margins on children.
