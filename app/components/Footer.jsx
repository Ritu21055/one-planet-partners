import "./Footer.scss";

export default function Footer() {
  return (
    <div className="footer-wrap">
      <footer id="contact" className="site-footer">
        <div className="container">
          <div className="row g-4 align-items-start">
            <div className="col-md-5">
              <img
                src="/images/footer/footer-logo.png"
                alt="One Planet Partners"
                className="footer-logo"
              />
            </div>

            <div className="col-md-7">
              <h2 className="footer-headline">
                <span className="eyebrow-dot" />
                <span>
                  Prioritize your ambitions, sharpen your investment decisions
                </span>
              </h2>
              <a href="#focus" className="footer-btn">
                Get Started →
              </a>
            </div>
          </div>

          <div className="row g-5 footer-middle">
            <div className="col-md-5">
              <a href="mailto:info@oneplanetpartners.com" className="footer-row">
                <span className="footer-row-label">
                  <img src="/images/social-media/mail.png" alt="" />
                  Email
                </span>
                <span className="footer-row-arrow">@</span>
                <span>info@oneplanetpartners.com</span>
              </a>
              <a href="#social" className="footer-row">
                <span className="footer-row-label">
                  <img src="/images/social-media/x.png" alt="" />
                  Twitter
                </span>
                <span className="footer-row-arrow">↗</span>
                <span>@oneplanetpartners</span>
              </a>
              <a href="#social" className="footer-row">
                <span className="footer-row-label">
                  <img src="/images/social-media/linkedin.png" alt="" />
                  LinkedIn
                </span>
                <span className="footer-row-arrow">↗</span>
                <span>@oneplanetpartners</span>
              </a>
            </div>

            <div className="col-md-5 ms-auto">
              <div className="footer-address-box">
                <div className="footer-address-title">
                  <img src="/images/social-media/mail.png" alt="" />
                  <h4>Our Office Address</h4>
                </div>
                <p>
                  QM4, 8th Floor, Tower 2A, North Annex, One World Center,
                  Senapati Bapat Marg, Saidham Nagar, Lower Parel, Mumbai,
                  Maharashtra 400013
                </p>
                <a href="#contact" className="footer-dir-btn">
                  Get Directions →
                </a>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <span>One Planet Partners Copyright © 2024. All rights reserved.</span>
            <span>Designed &amp; Developed by Ideamagix.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
