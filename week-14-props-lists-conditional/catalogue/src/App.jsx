// Week 14 — product grid from a data file, using props + .map() + conditionals.
import { useState } from "react";
import { products } from "./data/products";
import ProductList from "./components/ProductList";
import FilterStrip from "./components/FilterStrip";
import ButtonShowcase from "./components/ButtonShowcase";
import Testimonials from "./components/Testimonials";

export default function App() {
  // HW Task 4: a WORKING filter control needs state (useState is next week's topic).
  // The simple version from the notes would be:  const category = "input";
  const [category, setCategory] = useState("all");

  // Activity B: parent owns the handler; each card calls it with its own id/title
  function handleAddToCart(id, title) {
    console.log("Adding", id);
    alert("Added " + title);
  }

  // Filter BEFORE .map(): "all" keeps everything
  const visibleProducts =
    category === "all" ? products : products.filter((p) => p.category === category);

  // Activity D: to prove the empty state, temporarily pass products={[]} below.
  return (
    <main className="container">
      <h1>Catalogue</h1>
      <p>{visibleProducts.length} products</p>

      <FilterStrip selected={category} onSelect={setCategory} />
      <ProductList products={visibleProducts} onAddToCart={handleAddToCart} />

      <ButtonShowcase />
      <Testimonials />
    </main>
  );
}
