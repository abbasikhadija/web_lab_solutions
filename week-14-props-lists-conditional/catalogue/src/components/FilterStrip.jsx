// Homework Task 4 — category buttons. This component does NOT own the selected
// category; the parent does. It receives the value and a function to change it.
const categories = ["all", "input", "display", "accessory"];

function FilterStrip({ selected, onSelect }) {
  return (
    <div className="button-row">
      {categories.map((cat) => (
        <button
          key={cat}
          type="button"
          className={cat === selected ? "btn btn--primary btn--sm" : "btn btn--secondary btn--sm"}
          onClick={() => onSelect(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}

export default FilterStrip;
