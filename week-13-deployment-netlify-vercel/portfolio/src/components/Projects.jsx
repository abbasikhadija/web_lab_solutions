// Section 2 — projects, rendered from an array with .map()
const projects = [
  { id: 1, title: "E-commerce Website", text: "MERN shop with cart and checkout." },
  { id: 2, title: "To-do App", text: "Vanilla JS to-do list saved in localStorage." },
  { id: 3, title: "ShopKit", text: "React components practice app built with Vite." },
];

function Projects() {
  return (
    <section id="projects" className="section">
      <h2>Projects</h2>
      <div className="cards">
        {projects.map((p) => (
          <article key={p.id} className="card">
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
