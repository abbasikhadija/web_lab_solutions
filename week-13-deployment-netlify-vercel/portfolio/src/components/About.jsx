// Section 1 — hero / intro. Image lives in /public so the path is "/avatar.svg".
function About() {
  return (
    <section id="about" className="section about">
      <img src="/avatar.svg" alt="Illustrated avatar of Sultan at a laptop" width="160" height="160" />
      <div>
        <h1>Hi, I'm Sultan</h1>
        <p>
          Full Stack Developer (MERN). I build responsive websites and web apps
          with React, Node.js, Express and MongoDB.
        </p>
      </div>
    </section>
  );
}

export default About;
