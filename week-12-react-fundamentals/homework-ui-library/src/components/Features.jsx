// Features: 3 cards in Bootstrap's grid (Row / Col)
import { Container, Row, Col, Card } from "react-bootstrap";

function Features() {
  return (
    <section id="services" className="py-5">
      <Container>
        <h2 className="text-center mb-4">Services</h2>
        {/* xs={1} = 1 card per row on phones, md={3} = 3 per row on tablets+ */}
        <Row xs={1} md={3} className="g-4">
          <Col>
            <Card className="h-100">
              <Card.Body>
                <Card.Title>Web Design</Card.Title>
                <Card.Text>Clean, mobile-first layouts that look good on every screen.</Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col>
            <Card className="h-100">
              <Card.Body>
                <Card.Title>React Apps</Card.Title>
                <Card.Text>Interactive single-page apps built with reusable components.</Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col>
            <Card className="h-100">
              <Card.Body>
                <Card.Title>Backend APIs</Card.Title>
                <Card.Text>REST APIs with Node.js, Express and MongoDB.</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Features;
