import "./HeroSection.css";
import "./about.css";
import 'animate.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import heroImg from "../assets/h3.jpg";
import img1 from "../assets/h4.jpg";
import img2 from "../assets/h5.jpg";
import img3 from "../assets/p1.png";
import img9 from "../assets/s1.jpg";
import img10 from "../assets/s2.jpg";
import { FaPhoneAlt, FaCheck, FaTimes } from "react-icons/fa";
import { FaCar, FaParking, FaConciergeBell, FaSwimmer, FaWifi, FaUtensils } from "react-icons/fa";
import img11 from "../assets/e1.jpg";
import img12 from "../assets/e2.jpg";
import img13 from "../assets/e3.jpg";

function HeroSection() {
  return (
    <>

      <div
        className="hero-section d-flex align-items-center justify-content-center text-center text-white"
        style={{ backgroundImage: `url(${heroImg})` }}
      >
        <div className="overlay"></div>

        <div className="hero-content position-relative">
          <p className="hero-subtitle animate__animated animate__fadeInUpBig">LUXURY HOTEL</p>
          <h1 className="hero-title animate__animated animate__fadeInUpBig">ABOUT US </h1>
          
        </div>
      </div>

      {/* LUXURY SECTION */}
      <section className="luxury-section container">
        <div className="row align-items-center">

          <div className="col-lg-6 luxury-text">
            <div className="stars">★★★★★</div>
            <p className="luxury-subheading">UNIQUE PLACE TO RELAX & ENJOY</p>

            <h2 className="luxury-title">
              Enjoy a Luxury Experience
            </h2>

            <p className="luxury-desc">
              Welcome to the best five-star deluxe hotel in New York. Hotel
              elementum sesue the aucan vestibulum aliquam justo in sapien
              rutrum volutpat. Donec in quis the pellentesque velit.
            </p>

            <p className="luxury-desc">
              Hotel ut nisl quam nestibulum ac quam nec odio elementum sceisue
              the aucan ligula. Orci varius natoque penatibus et magnis dis
              parturient monte nascete ridiculus mus.
            </p>

            <div className="reservation-box d-flex align-items-center">
              <span className="phone-icon"><img src={img3}></img></span>
              <div>
                <p className="mb-0 small text-muted">Reservation</p>
                <h4 className="mb-0 reservation-number">855 100 4444</h4>
              </div>
            </div>
          </div>



          <div className="col-lg-6 luxury-images mt-5 mt-lg-0">
            <div className="img-box">
              <div className="image-box1">
                <img src={img1} alt="Restaurant" className="img-fluid" />
              </div>
              <div className="image-box2 mt-4">
                <img src={img2} alt="Hotel Room" className="img-fluid" />
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* EXTRA SERVICE */}

      <section className="extra-section">
        <div className="container">
          <div className="row align-items-center">

            <div className="col-lg-4 extra-left">
              <p className="extra-sub">BEST PRICES</p>
              <h2 className="extra-title">Extra Services</h2>
              <p className="extra-text">
                The best prices for your relaxing vacation. The ut nisl quam
                vestibulum ac quame odion elementum sceise the aucan.
              </p>
              <p className="extra-text">
                Orci varius natoque penatibus et magnis disney parturient monte
                nascete ridiculus mus nellen etesque habitant morbine.
              </p>

              <div className="extra-contact">
                <FaPhoneAlt className="phone-icon" />
                <div>
                  <span>For information</span>
                  <h4>855 100 4444</h4>
                </div>
              </div>
            </div>


            <div className="col-lg-8">
              <div className="row g-4">

                {/* CARD 1 */}
                <div className="col-md-6">
                  <div className="service-card">
                    <img src={img9} alt="Room Cleaning" />
                    <div className="service-content">
                      <h3>Room cleaning</h3>
                      <h4>$50 <span>/ month</span></h4>
                      <ul>
                        <li><FaCheck /> Hotel ut nisan the duru</li>
                        <li><FaCheck /> Orci miss natoque vasa ince</li>
                        <li className="disabled"><FaTimes /> Clean sorem ipsum morbin</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* CARD 2 */}
             <div className="col-md-6">
                  <div className="service-card">
                    <img src={img10} alt="Drinks Included" />
                    <div className="service-content">
                      <h3>Drinks included</h3>
                      <h4>$30 <span>/ daily</span></h4>
                      <ul>
                        <li><FaCheck /> Hotel ut nisan the duru</li>
                        <li><FaCheck /> Orci miss natoque vasa ince</li>
                        <li className="disabled"><FaTimes /> Clean sorem ipsum morbin</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
 

      {/* Facilities section */}

      <section className="facilities-section">
        <div className="container">
          <p className="facilities-subtitle">OUR SERVICES</p>
          <h2 className="facilities-title">Hotel Facilities</h2>

          <div className="facilities-grid">
            <div className="facility-card">
              <FaCar className="facility-icon" />
              <h4>Pick Up & Drop</h4>
              <p>We’ll pick up from airport while you comfy on your ride, mus nellentesque habitant.

              </p>
            </div>

            <div className="facility-card">
              <FaParking className="facility-icon" />
              <h4>Parking Space</h4>
              <p>Fusce tincidunt nis ace park norttito sit amet space, mus nellentesque habitant.

              </p>
            </div>

            <div className="facility-card">
              <FaConciergeBell className="facility-icon" />
              <h4>Room Service</h4>
              <p>Fusce tincidunt nis ace park norttito sit amet space, mus nellentesque habitant.

              </p>
            </div>

            <div className="facility-card">
              <FaSwimmer className="facility-icon" />
              <h4>Swimming Pool</h4>
              <p>Swimming pool tincidunt nise ace park norttito sit space, mus nellentesque habitant.

              </p>
            </div>

            <div className="facility-card">
              <FaWifi className="facility-icon" />
              <h4>Fibre Internet</h4>
              <p>Wifi tincidunt nis ace park norttito sit amet space, mus nellentesque habitant.

              </p>
            </div>

            <div className="facility-card">
              <FaUtensils className="facility-icon" />
              <h4>Breakfast</h4>
              <p>Wifi tincidunt nis ace park norttito sit amet space, mus nellentesque habitant.

              </p>
            </div>
          </div>
        </div>
      </section>  


       <section className="team-section">
      <p className="team-subtitle">PROFESSIONALS</p>
      <h2 className="team-title">Meet The Team</h2>

      <div className="team-container">
        {/* Card 1 */}
        <div className="team-card">
          <img src={img11} alt="team" />
          <div className="team-info">
            <h4>Valentina Rose</h4>
            <p>Guest Relations</p>
            <span>valentina@hotel.com</span>
          </div>
        </div>

        {/* Card 2 */}
        <div className="team-card">
           <img src={img12} alt="team" />
          <div className="team-info">
            <h4>Micheal White</h4>
            <p>Guest Service Department</p>
            <span>micheal@hotel.com</span>
          </div>
        </div>

        {/* Card 3 */}
        <div className="team-card">
          <img src={img13} alt="team" />
          <div className="team-info">
            <h4>Olivia Martin</h4>
            <p>Reservations Manager</p>
             <span>olivia@hotel.com</span>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}

export default HeroSection;
