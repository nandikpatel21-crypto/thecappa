import "./HeroSection.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'animate.css';
import heroImg from "../assets/h1.jpg";
import img1 from "../assets/h4.jpg";
import img2 from "../assets/h5.jpg";
import img3 from "../assets/p1.png";
import img4 from "../assets/r1.jpg";
import img5 from "../assets/r2.jpg";
import img6 from "../assets/r3.jpg";
import img7 from "../assets/r4.jpg";
import img8 from "../assets/r5.jpg";
import img9 from "../assets/s1.jpg";
import img10 from "../assets/s2.jpg";
import { FaPhoneAlt, FaCheck, FaTimes } from "react-icons/fa";
import { FaCar, FaParking, FaConciergeBell, FaSwimmer, FaWifi, FaUtensils } from "react-icons/fa";
import img11 from "../assets/rr1.jpg";
import img12 from "../assets/ss1.jpg";
import img13 from "../assets/gg1.jpg";
import img14 from "../assets/cc1.jpg";
import img15 from "../assets/b1.jpg";
import img16 from "../assets/b2.jpg";
import img17 from "../assets/b3.jpg";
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
          <p className="hero-subtitle animate__animated animate__fadeInUpBig" >THE ULTIMATE LUXURY EXPERIENCE</p>
          <h1 className="hero-title animate__animated animate__fadeInUpBig">Enjoy The Best <br />Moments of Life </h1>
          <button className="btn btn-outline-light hero-btn animate__animated animate__fadeInUpBig">
            ROOMS & SUITES
          </button>
        </div>
      </div>

      {/*LUXURY SECTION*/}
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


      {/* booking section */}

      <section className="search-section">
        <div className="container">
          <p className="search-subtitle">CHECK NOW</p>
          <h2 className="search-title">Search Rooms</h2>

          <div className="search-box">
            <div className="search-item">
              <label>Check in</label>
              <input type="date" />
            </div>

            <div className="search-item">
              <label>Check out</label>
              <input type="date" />
            </div>

            <div className="search-item">
              <label>Adults</label>
              <select>
                <option>1 Adult</option>
                <option>2 Adults</option>
                <option>3 Adults</option>
              </select>
            </div>

            <div className="search-item">
              <label>Children</label>
              <select>
                <option>0</option>
                <option>1</option>
                <option>2</option>
              </select>
            </div>

            <div className="search-item">
              <label>Rooms</label>
              <select>
                <option>1 Room</option>
                <option>2 Rooms</option>
                <option>3 Rooms</option>
              </select>
            </div>

            <button className="search-btn">CHECK NOW</button>
          </div>
        </div>
      </section>

      {/* Experience section */}

      <section className="experience-section">
        <div className="container">


          {/* Restaurant */}
          <div className="experience-row">
            <div className="experience-img">
              <img src={img11} alt="Restaurant" />
            </div>

            <div className="experience-content">
              <p className="experience-subtitle">DISCOVER</p>
              <h2>The Restaurant</h2>
              <p>
                Restaurant inilla duiman at elit finibus viverra nec a lacus themo
                the nesudea seneoice muscipit non sagie the fermen ziverra tristue
                duru the ivite dianne onen nivami acestion augue artine.
              </p>
              <button>LEARN MORE</button>
            </div>
          </div>

          {/* Spa */}
          <div className="experience-row reverse">

            <div className="experience-content">
              <p className="experience-subtitle">EXPERIENCES</p>
              <h2>Spa Center</h2>
              <p>
                Spa center inilla duiman at elit finibus viverra nec a lacus themo
                the nesudea seneoice muscipit non sagie the fermen ziverra tristue
                duru the ivite dianne onen nivami acestion augue artine.
              </p>
              <button>LEARN MORE</button>
            </div>
            <div className="experience-img">
              <img src={img12} alt="Spa Center" />
            </div>

          </div>

          <div className="experience-row">
            <div className="experience-img">
              <img src={img13} alt="Restaurant" />
            </div>

            <div className="experience-content">
              <p className="experience-subtitle">Modern</p>
              <h2>Fitness Center</h2>
              <p>
                Restaurant inilla duiman at elit finibus viverra nec a lacus themo the
                nesudea seneoice misuscipit non sagie the fermen ziverra tristiue duru
                the ivite dianne onen nivami acsestion augue artine.
              </p>
              <button>LEARN MORE</button>
            </div>
          </div>


          <div className="experience-row reverse">

            <div className="experience-content">
              <p className="experience-subtitle">EXPERIENCES</p>
              <h2>The Health Club & Pool</h2>
              <p>
                The health club & pool at elit finibus viverra nec a lacus themo the
                nesudea seneoice misuscipit non sagie the fermen ziverra tristiue duru
                the ivite dianne onen nivami acsestion augue artine.
              </p>
              <button>LEARN MORE</button>
            </div>
            <div className="experience-img">
              <img src={img14} alt="Spa Center" />
            </div>
          </div>
        </div>
      </section>

      <section className="blog-section">
      <div className="container">
        <p className="blog-subtitle">HOTEL BLOG</p>
        <h2 className="blog-title">Our News</h2>

        <div className="blog-grid">

          {/* Card 1 */}
          <div className="blog-card">
            <div className="blog-img">
              <img src={img15} alt="Restaurant" />
              <div className="date-badge">
                <span>DEC</span>
                <h4>02</h4>
              </div>
            </div>
            <div className="blog-content">
              <p className="blog-category">RESTAURANT</p>
              <h3>Historic restaurant renovated</h3>
            </div>
          </div>

          {/* Card 2 */}
          <div className="blog-card">
            <div className="blog-img">
              <img src={img16} alt="Spa" />
              <div className="date-badge">
                <span>DEC</span>
                <h4>04</h4>
              </div>
            </div>
            <div className="blog-content">
              <p className="blog-category">SPA</p>
              <h3>Benefits of Spa Treatments</h3>
            </div>
          </div>

          {/* Card 3 */}
          <div className="blog-card">
            <div className="blog-img">
              <img src={img17} alt="Bathroom" />
              <div className="date-badge">
                <span>DEC</span>
                <h4>06</h4>
              </div>
            </div>
            <div className="blog-content">
              <p className="blog-category">BATHROOMS</p>
              <h3>Hotel Bathroom Collections</h3>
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
