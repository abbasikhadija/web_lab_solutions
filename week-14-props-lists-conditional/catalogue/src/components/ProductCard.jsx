// Activities A, B, D — ProductCard has NO product data of its own.
// Everything comes in through props (destructured in the parameters).
import Button from "./Button";

// Format numbers as Pakistani rupees, e.g. "Rs 12,500"
const formatPrice = (price) =>
  new Intl.NumberFormat("en-PK", { style: "currency", currency: "PKR", maximumFractionDigits: 0 }).format(price);

function ProductCard({ id, title, price, image, inStock, onAddToCart }) {
  return (
    <article className="card">
      <img src={image} alt={title} width="400" height="300" />
      <h3>{title}</h3>
      <p className="price">{formatPrice(price)}</p>

      {/* Activity D: && shows the badge only when the condition is true */}
      {price > 10000 && <span className="badge">Free delivery</span>}

      {/* Activity D: ternary picks between two labels */}
      <p className={inStock ? "stock" : "stock sold-out"}>{inStock ? "In stock" : "Sold out"}</p>

      {/* Activity B: the child CALLS the parent's function (events flow up) */}
      <Button label="Add to cart" disabled={!inStock} onClick={() => onAddToCart(id, title)} />
    </article>
  );
}

export default ProductCard;
