// Activity B — delete the bad effects.
// BEFORE: items, total and isEmpty were all state, and two useEffects kept them in sync.
//         That causes extra renders and can go out of sync.
// AFTER:  only `items` is state. total and isEmpty are DERIVED — calculated during render.
import { useState } from "react";

function CartTotals() {
  const [items, setItems] = useState([]);

  // Derived values: no useState, no useEffect
  const total = items.reduce((s, i) => s + i.price, 0);
  const isEmpty = items.length === 0;

  function addItem() {
    const price = Math.floor(Math.random() * 1000) + 100;
    setItems([...items, { id: Date.now(), price }]);
  }

  return (
    <div>
      <h2>Cart (derived state)</h2>
      <button type="button" onClick={addItem}>Add random item</button>
      <button type="button" onClick={() => setItems([])}>Clear</button>
      {isEmpty ? <p>Cart is empty.</p> : <p>{items.length} items — Total: Rs {total}</p>}
    </div>
  );
}

export default CartTotals;
