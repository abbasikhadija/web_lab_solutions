// Activity C + D — turns an ARRAY of products into an array of <ProductCard>s
import ProductCard from "./ProductCard";

function ProductList({ products, onAddToCart }) {
  // Early return = empty state, keeps the main JSX clean
  if (products.length === 0) {
    return <p className="empty">No products match.</p>;
  }

  return (
    <div className="grid">
      {products.map((product) => (
        // key = a stable, unique id so React can track each card
        // {...product} spreads every field as a prop: title={...} price={...} etc.
        <ProductCard key={product.id} {...product} onAddToCart={onAddToCart} />
      ))}
    </div>
  );
}

export default ProductList;
