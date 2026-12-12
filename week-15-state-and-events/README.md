# Week 15 — State and Events (solutions)

Project: `state-lab/` → `npm install` → `npm run dev`. Use the tabs at the top.

| Component | Activity / Task |
|-----------|-----------------|
| `BrokenCounter.jsx` | Warm-up: why `let count` doesn't update the page |
| `Counter.jsx` | A: +1 / −1 / Reset, +3 with updater form, snapshot log |
| `SignupForm.jsx` | B: one state object, one `handleChange`, validation, clear on success |
| `Catalogue.jsx` | Session goal: search + filter + cart with useState |
| `TodoApp.jsx` | HW 1: add, toggle, delete, filter, remaining count |
| `MultiStepForm.jsx` | HW 2: 3 steps, state in parent, validate before Next |

## Viva points
- **State**: data that belongs to a component and survives re-renders. Changing it with the setter **re-renders** the component.
- `const [value, setValue] = useState(initial)` — `initial` is used on the first render only.
- **State is a snapshot**: right after `setCount`, `count` still has the old value in that render.
- **Updater form** `setCount(c => c + 1)` — use when the new value depends on the old one.
- **Immutable updates**: add `[...arr, x]`, remove `arr.filter(...)`, update `arr.map(...)`, sort `[...arr].sort()`. Never `push/splice` state.
- **Controlled input**: `value={state}` + `onChange={e => setState(e.target.value)}`. Without onChange it becomes read-only. Start text at `""`, not `undefined`.
- `onClick={handleClick}` ✓ passes the function; `onClick={handleClick()}` ✗ calls it during render.
- **Rules of Hooks**: call hooks only at the top level of a component (not in if/for/loops).
- **Lifting state up**: keep shared state in the closest common parent; pass values + setters down as props.
- **Derived data** (filtered list, totals) is calculated during render — don't store it in state.
