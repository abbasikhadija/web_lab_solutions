# Week 14 — Props, Lists & Conditional Rendering (solutions)

Project: `catalogue/` → `npm install` → `npm run dev`.

| Where | Activity / Task |
|-------|-----------------|
| `ProductCard.jsx` | A: props only, no hardcoded product · B: `onAddToCart` callback · D: Free-delivery badge + Sold-out label |
| `data/products.js` + `ProductList.jsx` | C: 8 products in a data file, `.map()` with `key={product.id}` · D: empty state |
| `App.jsx` | Parent handler `handleAddToCart`, filter before map |
| `Button.jsx` + `ButtonShowcase.jsx` | HW 1: variant / size / disabled / icon / `...rest`, 8 variations |
| `Testimonials.jsx` + `Card.jsx` | HW 2: 6 testimonials via `.map()`, `children` |
| `FilterStrip.jsx` | HW 4: category buttons filter the grid |

**Test D (empty state):** in `App.jsx` change `products={visibleProducts}` to `products={[]}`, save, look, then undo.
**Test C:** add a 9th object to `products.js` → a 9th card appears with no change to `App`.

## Viva points
- **Props**: read-only inputs passed from parent to child. A child must not change its props.
- **Data flows down, events flow up**: parent passes data + a function; the child calls the function (`onAddToCart(id)`).
- Naming: prop `onSomething`, handler `handleSomething`.
- **`children`**: the JSX placed between a component's opening and closing tags.
- **`key`**: a stable unique id on the outer element in `.map()` so React can track items. Not `index` if the list can reorder; never `Math.random()`.
- **Conditional rendering**: `cond ? <A/> : <B/>`, `cond && <A/>`, or an early `return`.
- Pitfall: `{cart.length && <Cart/>}` prints `0` — write `{cart.length > 0 && <Cart/>}`.
- `{...product}` spreads all object fields as props.
