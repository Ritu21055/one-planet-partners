import "./AboutUs.scss";

function AboutUs() {
  return (
    <section id="about" className="about-section">
      <img
        src="/images/about/bg-logo-figure.svg"
        alt=""
        className="about-bg-logo"
      />
      <div className="container position-relative">
        <div className="row align-items-center g-4">
          <div className="col-lg-8">
            <p className="about-label">
              <span className="about-dot"></span>
              About Us
            </p>

            <h2 className="about-quote">
              &ldquo;We are a world-class team of investment &amp;
              sustainability professionals. We aim to deliver competitive PE
              returns while embracing climate positivity.&rdquo;
            </h2>
          </div>

          <div className="col-lg-4 text-lg-end">
            <img
              src="/images/about/about-heading.jpg"
              alt="Sprout"
              className="about-pill-img"
            />
          </div>
        </div>

        <img
          src="/images/about/about-figure.jpg"
          alt="Climate solutions"
          className="about-team-img"
        />

        <div className="about-highlights">
          <div className="about-highlights-track">
            <div className="about-highlight-item">
              <span className="green-dot"></span>
              <span>Carry linked to sustainability KPIs</span>
            </div>

            <div className="about-highlight-item">
              <span className="green-dot"></span>
              <span>Distributed ownership</span>
            </div>

            <div className="about-highlight-item">
              <span className="green-dot"></span>
              <span>Best-in-class governance</span>
            </div>
          </div>
        </div>

        <p className="about-themes-title">
          Investment themes - private equity mid-market growth and buy-out
        </p>

        <div className="row g-4">
          <div className="col-md-4">
            <div className="theme-card">
              <span className="theme-num">01</span>
              <h3>Climate Technology</h3>
              <p>
                Scale-up capital for businesses that propagate climate
                positivity.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="theme-card">
              <span className="theme-num">02</span>
              <h3>Sustainable Growth</h3>
              <p>
                Growth capital and buy-out of high potential businesses; we
                underwrite both value creation and climate transition.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="theme-card">
              <span className="theme-num">03</span>
              <h3>Flexible Capital</h3>
              <p>
                Climate-related opportunities with asymmetric, favourable
                risk-reward equation (Pre-IPO, PIPE).
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutUs;
