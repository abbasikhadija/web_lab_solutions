// Session goal — interactive catalogue: search + category filter + cart, all with useState.
import { useState } from "react";

const products = [
  { id: 1, title: "Mechanical Keyboard", price: 12500, category: "input" },
  { id: 2, title: "Wireless Mouse", price: 4200, category: "input" },
  { id: 3, title: '27" Monitor', price: 45000, category: "display" },
  { id: 4, title: "USB-C Hub", price: 6800, category: "accessory" },
  { id: 5, title: "Webcam HD", price: 8900, category: "accessory" },
];

function Catalogue() {
  const [query, setQuery] = useState(""); // controlled search box
  const [category, setCategory] = useState("all");
  const [cart, setCart] = useState([]); // array of product ids

  // Derived: filter during render (not stored in state)
  const visible = products.filter((p) => {
    const matchesText = p.title.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = category === "all" || p.category === category;
    return matchesText && matchesCategory;
  });

  const cartTotal = cart
    .map((id) => products.find((p) => p.id === id))
    .reduce((sum, p) => sum + p.price, 0);

  return (
    <div>
      <h2>Catalogue</h2>
      <input type="search" placeholder="Search…" value={query} onChange={(e) => setQuery(e.target.value)} />
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="all">All</option>
        <option value="input">Input</option>
        <option value="display">Display</option>
        <option value="accessory">Accessory</option>
      </select>

      {visible.length === 0 ? (
        <p>No products match.</p>
      ) : (
        <ul>
          {visible.map((p) => (
            <li key={p.id}>
              {p.title} — Rs {p.price}{" "}
              {/* immutable add: new array with the id at the end */}
              <button type="button" onClick={() => setCart([...cart, p.id])}>Add</button>
            </li>
          ))}
        </ul>
      )}

      <p>
        Cart: {cart.length} items — Rs {cartTotal}{" "}
        {cart.length > 0 && <button type="button" onClick={() => setCart([])}>Clear cart</button>}
      </p>
    </div>
  );
}

export default Catalogue;
