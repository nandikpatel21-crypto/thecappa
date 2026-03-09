import "./HeroSection.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import "./Contact.css";
import 'animate.css';
import heroImg from "../assets/h3.jpg";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";



function HeroSection() {
  return (
    <>

      <div
        className="hero-section d-flex align-items-center justify-content-center text-center text-white"
        style={{ backgroundImage: `url(${heroImg})` }}
      >
         <div className="overlay"></div>

        <div className="hero-content position-relative">
          <p className="hero-subtitle animate__animated animate__fadeInUpBig">Get in touch</p>
          <h1 className="hero-title animate__animated animate__fadeInUpBig">Contact Us</h1>
          </div>
          </div>

              <section className="contact-section">
      <div className="contact-container">

        {/* LEFT */}
        <div className="contact-left">
          <h2 className="contact-title">The Cappa Luxury Hotel</h2>

          <p className="contact-desc">
            Hotel ut nisl quam nestibulum ac quam nec odio elementum
            sceisque the aucan ligula. Orci varius natoque penatibus
            et magnis dis parturient monte nascete ridiculus mus
            nellent esque habitant morbine.
          </p>

          <div className="contact-info">
            <div className="info-item">
              <FaPhoneAlt className="phone-icon" />
              <div>
                <small>Reservation</small>
                <p>855 100 4444</p>
              </div>
            </div>

            <div className="info-item">
              <FaEnvelope className="phone-icon"/>
              <div>
                <small>Email Info</small>
                <p>info@luxuryhotel.com</p>
              </div>
            </div>

            <div className="info-item">
              <FaMapMarkerAlt className="phone-icon"/>         
                      <div>
                <small>Address</small>
                <p>
                  1616 Broadway NY, New York 10001<br />
                  United States of America
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="contact-right">
          <h2 className="contact-title">Get in touch</h2>

          <form className="contact-form">
            <div className="form-row">
              <input type="text" placeholder="Your Name *" />
              <input type="email" placeholder="Your Email *" />
            </div>

            <div className="form-row">
              <input type="text" placeholder="Your Number *" />
              <input type="text" placeholder="Subject *" />
            </div>

            <textarea placeholder="Message *"></textarea>

            <button type="submit">SEND MESSAGE</button>
          </form>
        </div>

      </div>
    </section>

    </>
  );
}

export default HeroSection;
