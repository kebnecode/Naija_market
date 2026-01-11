import React from 'react';
import { Container, Row, Col, Nav } from 'react-bootstrap';

const Footer = () => {
  return (
    <footer className="bg-dark text-light mt-5 py-4">
      <Container>
        <Row>
          <Col md={4} sm={6} xs={12}>
            <h5 className="nigeria-flag-green mb-3">Nigeria Marketplace</h5>
            <p>
              Nigeria's premier online marketplace connecting buyers and sellers nationwide.
              Supporting local businesses and promoting economic growth.
            </p>
          </Col>
          <Col md={2} sm={6} xs={12}>
            <h6 className="mb-3">Quick Links</h6>
            <Nav className="flex-column">
              <Nav.Link href="/" className="text-light">Home</Nav.Link>
              <Nav.Link href="/products" className="text-light">Products</Nav.Link>
              <Nav.Link href="/about" className="text-light">About Us</Nav.Link>
              <Nav.Link href="/contact" className="text-light">Contact</Nav.Link>
            </Nav>
          </Col>
          <Col md={2} sm={6} xs={12}>
            <h6 className="mb-3">Customer Service</h6>
            <Nav className="flex-column">
              <Nav.Link href="/help" className="text-light">Help Center</Nav.Link>
              <Nav.Link href="/returns" className="text-light">Returns</Nav.Link>
              <Nav.Link href="/shipping" className="text-light">Shipping Info</Nav.Link>
              <Nav.Link href="/faq" className="text-light">FAQ</Nav.Link>
            </Nav>
          </Col>
          <Col md={4} sm={6} xs={12}>
            <h6 className="mb-3">Contact Info</h6>
            <p>
              <strong>Address:</strong> Lagos, Nigeria<br />
              <strong>Email:</strong> info@nigeriamarketplace.com<br />
              <strong>Phone:</strong> +234 800 000 0000
            </p>
            <div className="mt-3">
              <p className="mb-0"><small>&copy; {new Date().getFullYear()} Nigeria Marketplace. All rights reserved.</small></p>
            </div>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;