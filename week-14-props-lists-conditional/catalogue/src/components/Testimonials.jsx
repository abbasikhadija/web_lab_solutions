// Homework Task 2 — one component, six testimonials via .map()
import { testimonials } from "../data/testimonials";
import Card from "./Card";

function Testimonials() {
  return (
    <section>
      <h2>What customers say</h2>
      <div className="grid">
        {testimonials.map((t) => (
          // Card uses children: the quote goes inside
          <Card key={t.id} title={t.name}>
            <blockquote>"{t.quote}"</blockquote>
          </Card>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
