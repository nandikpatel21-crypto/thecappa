import "./HeroSection.css";
import "./about.css";  
import 'animate.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import heroImg from "../assets/h2.jpg";
import img4 from "../assets/r1.jpg";
import img5 from "../assets/r2.jpg";
import img6 from "../assets/r3.jpg";
import img7 from "../assets/r4.jpg";
import img8 from "../assets/r5.jpg";
import img9 from "../assets/s1.jpg";
import img10 from "../assets/s2.jpg";
import { FaPhoneAlt, FaCheck, FaTimes } from "react-icons/fa";
import img18 from "../assets/ll1.png";
import img19 from "../assets/ll2.png";
import img20 from "../assets/ll3.png";
import img21 from "../assets/ll4.png";
import img22 from "../assets/ll5.png";

function HeroSection() {
  return (
    <>

      <div
        className="hero-section d-flex align-items-center justify-content-center text-center text-white"
        style={{ backgroundImage: `url(${heroImg})` }}
      >
        <div className="overlay"></div>

        <div className="hero-content position-relative">
           <div className="stars animate__animated animate__fadeInUpBig ">★★★★★</div>
          <p className="hero-subtitle animate__animated animate__fadeInUpBig">THE CAPPA LUXURY HOTEL</p>
          <h1 className="hero-title animate__animated animate__fadeInUpBig">ROOMS & SUITES</h1>
          
        </div>
      </div>


      
      {/* Room section */}

      <section className="room-section">
        <div className="container">


          <div className="text-center mb-5">
            <p className="room-subheading">THE CAPPA LUXURY HOTEL</p>
            <h2 className="room-title">Rooms & Suites</h2>
          </div>

          <div className="row g-4">

            {/* Room 1 */}
            <div className="col-lg-4 col-md-6">
              <div className="room-card">
                <img src={img4} alt="Junior Suite" />
                <div className="room-overlay">
                  <span className="price">150$ / NIGHT</span>
                  <h4>Junior Suite</h4>
                </div>
              </div>
            </div>

            {/* Room 2 */}
            <div className="col-lg-4 col-md-6">
              <div className="room-card">
                <img src={img5} alt="Family Room" />
                <div className="room-overlay">
                  <span className="price">200$ / NIGHT</span>
                  <h4>Family Room</h4>
                </div>
              </div>
            </div>

            {/* Room 3 */}
            <div className="col-lg-4 col-md-6">
              <div className="room-card">
                <img src={img6} alt="Double Room" />
                <div className="room-overlay">
                  <span className="price">250$ / NIGHT</span>
                  <h4>Double Room</h4>
                </div>
              </div>
            </div>

            {/* Room 4 */}
            <div className="col-lg-6">
              <div className="room-card large">
                <img src={img7} alt="Deluxe Room" />
                <div className="room-overlay">
                  <span className="price">300$ / NIGHT</span>
                  <h4>Deluxe Room</h4>
                </div>
              </div>
            </div>

            {/* Room 5 */}
            <div className="col-lg-6">
              <div className="room-card large">
                <img src={img8} alt="Luxury Suite" />
                <div className="room-overlay">
                  <span className="price">350$ / NIGHT</span>
                  <h4>Luxury Suite</h4>
                </div>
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


      
     <section className="brand-strip">
      <div className="container brand-container">
        <img src={img18} alt="Columbia Salon" />
        <img src={img19} alt="Fashion Revolution" />
        <img src={img20} alt="Timothy Rafi" />
        <img src={img21} alt="Timothy Rafi" />
        <img src={img22} alt="Timothy Rafi" />
      </div>
    </section>
 
    </>
  );
}

export default HeroSection;
