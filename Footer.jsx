import "./Footer.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Row, Col } from "react-bootstrap";
import { FaPhoneAlt, FaInstagram, FaFacebookF, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

function Footer() {
  return (
    <footer className="footer-section text-light">
      <Container>
        <Row className="gy-5">
          {/* About Hotel */}
          <Col md={4}>
            <h4>About Hotel</h4>
            <p>
              Welcome to the best five-star deluxe hotel in New York. Hotel
              elementum sesue the aucan vestibulum aliquam justo in sapien
              rutrum volutpat.
            </p>
            <div className="language-box">
              English 🌐
            </div>
          </Col>

          {/* Explore Links */}
          <Col md={4}>
            <h4>Explore</h4>
            <ul className="footer-links">
              <li>Home</li>
              <li>Rooms & Suites</li>
              <li>Restaurant</li>
              <li>Spa & Wellness</li>
              <li>About Hotel</li>
              <li>Contact</li>
            </ul>
          </Col>

          {/* Contact */}
          <Col md={4}>
            <h4>Contact</h4>
            <p>1616 Broadway NY, New York 10001<br />United States of America</p>

            <h3 className="phone">
              <FaPhoneAlt /> 855 100 4444
            </h3>

            <p className="email">info@luxuryhotel.com</p>

            <div className="social-icons">
              <FaInstagram />
              <FaXTwitter />
              <FaYoutube />
              <FaFacebookF />
            </div>
          </Col>
        </Row>

        <div className="footer-bottom text-center">
          © Copyright 2026 by <span>NIYEXAwebstudio.com</span>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
