# Week 03 — CSS Fundamentals (solutions)

| Folder | Activity |
|--------|----------|
| `activity-a-external/` | Warm-up + A: inline styles moved to `styles.css` |
| `activity-b-box-model/` | B: content / padding / border / margin (+ styled card with CSS variables) |
| `activity-c-selectors/` | C: 7 selector types |
| `activity-d-specificity/` | D: specificity duel — answers for all 5 screenshots are in the CSS comments |

## Viva points
- **Three ways to add CSS**: inline (`style=""`), internal (`<style>`), external (`<link>`). External is best: one file styles many pages.
- **Box model** (inside → out): content → padding → border → margin.
  Padding is *inside* the border (gets the background), margin is *outside* (transparent).
- **Margin collapse**: vertical margins of neighbouring blocks merge into the larger one; horizontal never collapse.
- **Shorthand**: `margin: top right bottom left` (clockwise). `margin-inline: auto` centres a fixed-width box.
- **Specificity**: inline > id (1,0,0) > class / attribute / pseudo-class (0,1,0) > element / pseudo-element (0,0,1).
- **Cascade**: importance → specificity → source order (last wins).
- **Pseudo-class vs pseudo-element**: `:hover` = a *state* of an element; `::before` = a *part* of an element.
- Avoid `!important` and IDs in CSS — keep specificity flat with classes.
