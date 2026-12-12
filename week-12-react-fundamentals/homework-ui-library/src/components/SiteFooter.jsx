// Footer: copyright + a few links
import { Container, Nav } from "react-bootstrap";

function SiteFooter() {
  return (
    <footer id="contact" className="bg-dark text-light py-4 mt-5">
      <Container className="d-flex flex-column flex-md-row justify-content-between align-items-center">
        <p className="mb-2 mb-md-0">&copy; 2026 Sultan Studio</p>
        <Nav>
          <Nav.Link href="https://github.com/sultanshahdev" className="text-light">GitHub</Nav.Link>
          <Nav.Link href="mailto:sultan@example.com" className="text-light">Email</Nav.Link>
          <Nav.Link href="#" className="text-light">Privacy</Nav.Link>
        </Nav>
      </Container>
    </footer>
  );
}

export default SiteFooter;
