# Week 05–06 — JavaScript Fundamentals (solutions)

Run any file with `node <file>.js` from this folder.

| File | Covers |
|------|--------|
| `warmup.js` | Warm-up |
| `basics.js` | A: const / let / === drill with predictions |
| `helpers.js` | B: getInitials, isPalindrome, countWords |
| `conditionals.js` | C: letterGrade, displayCount with `??` |
| `arrays.js` | D: average, above-average names, some/every, non-mutating sort |
| `objects.js` | E: in-stock titles, total, `groupBy` with reduce, destructuring/spread |
| `calculator.js` | F + HW 4: validated tip calculator, default 15%, `formatBill` |
| `lab.js` | **In-class lab** — everything in one file, PASS/FAIL tests for errors |
| `gradebook.js` | HW 1 |
| `predict.js` | HW 2 — predictions explained |

HW 3 (freeCodeCamp Basic JavaScript) is done on the website — screenshot the completion.

## Viva points
- **const vs let vs var**: const can't be reassigned (but objects inside can be mutated); let can; var is function-scoped and hoisted — avoid it.
- **== vs ===**: `==` converts types first (coercion); `===` checks value **and** type.
- **Falsy values**: `false, 0, -0, 0n, "", null, undefined, NaN`. Everything else (including `[]`, `{}`, `"0"`) is truthy.
- **`??` vs `||`**: `??` falls back only on null/undefined; `||` on any falsy value (so it wrongly replaces 0).
- **`?.`** optional chaining: returns undefined instead of crashing on a missing property.
- **map / filter / find / reduce** don't mutate; **push / pop / splice / sort** do.
- **Spread** `{...obj}` / `[...arr]` makes a *shallow* copy.
- **Arrow function** returning an object needs parentheses: `() => ({ name })`.
- **throw / try / catch**: throw creates an error; catch handles it so the program keeps running.
- `toFixed()` returns a **string**.
