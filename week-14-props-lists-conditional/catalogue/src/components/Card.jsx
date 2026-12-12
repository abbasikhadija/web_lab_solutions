// children = whatever JSX is placed between <Card> and </Card>
function Card({ title, children }) {
  return (
    <section className="card">
      <h3>{title}</h3>
      <div>{children}</div>
    </section>
  );
}

export default Card;
