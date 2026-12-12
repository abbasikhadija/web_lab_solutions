// Homework Task 1 — 8 variations of the same Button on one page
import Button from "./Button";

function ButtonShowcase() {
  return (
    <section>
      <h2>Button variations</h2>
      <div className="button-row">
        <Button label="Primary" />
        <Button label="Secondary" variant="secondary" />
        <Button label="Danger" variant="danger" />
        <Button label="Small" size="sm" />
        <Button label="Large" size="lg" />
        <Button label="Disabled" disabled />
        <Button label="With icon" icon="★" />
        <Button label="Delete" variant="danger" size="sm" icon="🗑" onClick={() => alert("Deleted!")} />
      </div>
    </section>
  );
}

export default ButtonShowcase;
