// Hero: headline, support text, primary CTA button
import { Container, Button } from "react-bootstrap";

function Hero() {
  return (
    <section className="hero py-5 text-center">
      <Container>
        <h1 className="display-5 fw-bold">Websites that work for your business</h1>
        <p className="lead">
          I design and build fast, responsive web apps with React and Node.js.
        </p>
        {/* variant="primary" and size="lg" are Bootstrap props */}
        <Button variant="primary" size="lg" href="#contact">
          Start a project
        </Button>
      </Container>
    </section>
  );
}

export default Hero;
