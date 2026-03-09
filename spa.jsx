import "./HeroSection.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import heroImg from "../assets/ss1.jpg";
import img11 from "../assets/rr1.jpg";
import img12 from "../assets/ss1.jpg";
import img13 from "../assets/gg1.jpg";
import img14 from "../assets/cc1.jpg";


function HeroSection() {
  return (
    <>

      <div
        className="hero-section d-flex align-items-center justify-content-center text-center text-white"
        style={{ backgroundImage: `url(${heroImg})` }}
      >
        </div>

        
       
    <section className="restaurant-section">
      <div className="restaurant-container">

        <div className="restaurant-rating">
          ★ ★ ★ ★ ★
        </div>

        <p className="restaurant-subtitle">
        So Many Ways to Unwind
        </p>

        <h1 className="restaurant-title">
         Spa & Wellness
        </h1>

        <p className="restaurant-desc">
         nterdum et malesuada fames ac ante ipsum primis in faucibus. Praesent volutpat nibh ac sodales sodales. Nunc tincidunt erat sed nisi faucibus, eget sagittis libero imperdiet. Nunc risus magna, imperdiet gravida ultricies in, aliquam a tortor. Vestibulum tristique posuere magna, quis elementum neque luctus non. Aenean sed arcu efficitur, commodo justo ut, accumsan massa. Vivamus ac risus in felis imperdiet mollis id sit amet odio. Vestibulum dignissim finibus diam a commodo. Nulla quis miss dururana egestas semper. In sit amet nunc sed felis lacinia tempus sed quis ipsum.
        </p>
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
  
    </>
  );
}

export default HeroSection;
