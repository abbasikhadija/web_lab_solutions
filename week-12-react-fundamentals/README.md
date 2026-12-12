# Week 12 — React Fundamentals (solutions)

| Project | Covers |
|---------|--------|
| `shopkit/` | Activities A–D: Greeting, Header, Footer, Hero (JSX variables), ProductCard ×3 with CSS Module, optional Badge |
| `homework-ui-library/` | HW: full homepage with **React Bootstrap** (Navbar, Hero, Features, Footer) + its own README |

Run either one:
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # must succeed with no errors
```
How the projects were created: `npm create vite@latest shopkit` → choose React → JavaScript.

## Viva points
- **Component**: a JavaScript function, name starting with a Capital letter, that returns JSX.
- **JSX**: HTML-like syntax in JavaScript; compiled to `React.createElement` calls. Not HTML.
- JSX differences: `className`, `htmlFor`, `onClick={fn}`, `style={{ color: "red" }}`, self-closing `<br />`.
- `{ }` holds a JS **expression** (value), not statements — put `if/for` above the `return`.
- **One root element** per component — or a Fragment `<>…</>`.
- `export default` + `import X from "./X"` to share components between files.
- **Vite**: dev server with HMR (hot module replacement); `npm run build` makes `dist/`.
- `main.jsx` calls `createRoot(document.getElementById("root")).render(<App />)`.
- **CSS Modules** (`*.module.css`): class names are made unique per component, so they can't clash.
- `StrictMode` renders twice in development — double logs are normal.
