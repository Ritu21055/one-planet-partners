import "./Social.scss";

function Social() {
  return (
    <section id="social" className="social-section">
      <div className="container">
        <p className="social-label">
          <span className="social-dot"></span>
          Our Social Voice
        </p>

        <h2 className="social-heading">
          Boost innovation with our social presence
        </h2>

        <div className="row g-4">
          <div className="col-md-6 col-lg-3">
            <div className="social-card">
              <div className="social-card-top">
                <div>
                  <p className="social-brand">ONE PLANET PARTNERS</p>
                  <p className="social-date">April 21, 2024</p>
                </div>
                <img
                  src="/images/social-media/linkedin.png"
                  alt=""
                  className="social-icon"
                />
              </div>

              <img
                src="/images/social-media/social-media-1.jpg"
                alt=""
                className="social-img"
              />

              <p className="social-text">
                As India advances toward its ambitious target of net-zero
                emissions by 2050, this World Environment Day ...
              </p>
            </div>
          </div>

          <div className="col-md-6 col-lg-3">
            <div className="social-card">
              <div className="social-card-top">
                <div>
                  <p className="social-brand">ONE PLANET PARTNERS</p>
                  <p className="social-date">April 21, 2024</p>
                </div>
                <img
                  src="/images/social-media/x.png"
                  alt=""
                  className="social-icon"
                />
              </div>

              <img
                src="/images/social-media/social-media-2.jpg"
                alt=""
                className="social-img"
              />

              <p className="social-text">
                Wind energy is rapidly becoming a key global power source, with
                the industry installing a record of new capacity ...
              </p>
            </div>
          </div>

          <div className="col-md-6 col-lg-3">
            <div className="social-card">
              <div className="social-card-top">
                <div>
                  <p className="social-brand">ONE PLANET PARTNERS</p>
                  <p className="social-date">April 21, 2024</p>
                </div>
                <img
                  src="/images/social-media/linkedin.png"
                  alt=""
                  className="social-icon"
                />
              </div>

              <img
                src="/images/social-media/social-media-3.jpg"
                alt=""
                className="social-img"
              />

              <p className="social-text">
                Investing in green financing today helps create a future where
                both the environment and the economy ...
              </p>
            </div>
          </div>

          <div className="col-md-6 col-lg-3">
            <div className="social-card">
              <div className="social-card-top">
                <div>
                  <p className="social-brand">ONE PLANET PARTNERS</p>
                  <p className="social-date">April 21, 2024</p>
                </div>
                <img
                  src="/images/social-media/x.png"
                  alt=""
                  className="social-icon"
                />
              </div>

              <img
                src="/images/social-media/social-media-4.jpg"
                alt=""
                className="social-img"
              />

              <p className="social-text">
                Embracing the spirit of innovation and sustainability, we look
                at the International Day of Zero Waste ...
              </p>
            </div>
          </div>
        </div>

        <div className="climate-dots">
          <span className="climate-dot"></span>
          <span className="climate-dot"></span>
          <span className="climate-dot active"></span>
          <span className="climate-dot"></span>
          <span className="climate-dot"></span>
        </div>
      </div>
    </section>
  );
}

export default Social;
