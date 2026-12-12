# Week 07 — DOM and Events (solutions)

Open every file with **Live Server**.

| File | Covers |
|------|--------|
| `activity-a-b/` | A: select & change · B: list from an array, "Git" on click |
| `events.html` | `input` + `submit` events, `preventDefault` |
| `storage.html` | localStorage — one key, one value |
| `todo.html` | C + D: to-do saved under one key, Enter adds, empty-state message |
| `homework/todo-upgrade.html` | HW 1: done checkbox, filters, double-click edit, clear completed, count (all 5) |
| `homework/live-search.html` | HW 2: 20 items, case-insensitive filter, empty state |

## Warm-up (type in the Console)
```js
document.querySelector("h1").textContent = "DOM works";
document.querySelectorAll("a").length; // 2
document.body.style.backgroundColor = "pink";
```

## Viva points
- **DOM**: the browser's live tree of objects built from the HTML. JS changes the DOM, not the `.html` file.
- **querySelector** = first match or `null`; **querySelectorAll** = NodeList of all matches.
- **textContent vs innerHTML**: textContent is plain text (safe); innerHTML parses HTML — never use with user input (XSS risk).
- **Script placement**: at end of `<body>` or with `defer`, otherwise elements don't exist yet → `null`.
- **addEventListener(type, handler)**; `e.target` = element that triggered it, `e.currentTarget` = element the listener is on.
- **`e.preventDefault()`** on form submit stops the page reload.
- **input vs change**: input fires every keystroke; change fires when the value is committed.
- **localStorage** stores only strings → `JSON.stringify` to save arrays/objects, `JSON.parse` to load.
- Store a list under **one key** (`"todos"`), not `todo1`, `todo2`…
