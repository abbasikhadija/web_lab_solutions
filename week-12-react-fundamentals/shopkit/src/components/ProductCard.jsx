// Activity D — a card styled with a CSS Module (class names can't clash with other files)
import styles from "./ProductCard.module.css";
import Badge from "./Badge";

export default function ProductCard() {
  // Static data for now — props will replace this in Week 14
  const product = {
    title: "Mechanical Keyboard",
    price: 12500,
    inStock: true,
  };

  return (
    // className, not class (class is a reserved word in JavaScript)
    <article className={styles.card}>
      <Badge text="New" />
      <h3 className={styles.title}>{product.title}</h3>
      <p className={styles.price}>Rs {product.price}</p>
      <p>{product.inStock ? "In stock" : "Out of stock"}</p>
      {/* disabled takes a JS boolean */}
      <button disabled={!product.inStock}>Add to cart</button>
    </article>
  );
}
