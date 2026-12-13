import "./Insights.scss";

function Insights() {
  return (
    <section id="insights" className="insights-section">
      <div className="container">
        <div className="insights-header">
          <div>
            <p className="insights-label">
              <span className="eyebrow-dot"></span>
              Tips for Clients
            </p>

            <h2 className="insights-heading">Recent news and event updates</h2>
          </div>

          <a href="#insights" className="insights-all-btn">
            View All Insights →
          </a>
        </div>

        <div className="row g-4">
          <div className="col-md-4">
            <div className="insight-card">
              <p className="insight-meta">
                <span className="insight-tag">PORTFOLIO NEWS</span> • April 21,
                2024
              </p>

              <h3 className="insight-title">
                Shiprocket launches report to unlock the $300 billion eCommerce
                opportunity for MSMEs
              </h3>

              <img
                src="/images/news/news-1.jpg"
                alt="Shiprocket news"
                className="insight-img"
              />

              <a href="#insights" className="insight-link">
                Read More →
              </a>
            </div>
          </div>

          <div className="col-md-4">
            <div className="insight-card">
              <p className="insight-meta">
                <span className="insight-tag">PORTFOLIO NEWS</span> • April 21,
                2024
              </p>

              <h3 className="insight-title">
                AMPIN Energy Transition secures €25m in funding for its
                renewable energy expansion
              </h3>

              <img
                src="/images/news/news-2.jpg"
                alt="AMPIN Energy Transition news"
                className="insight-img"
              />

              <a href="#insights" className="insight-link">
                Read More →
              </a>
            </div>
          </div>

          <div className="col-md-4">
            <div className="insight-card">
              <p className="insight-meta">
                <span className="insight-tag">PORTFOLIO NEWS</span> • April 21,
                2024
              </p>

              <h3 className="insight-title">
                Climate change is not only an existential crisis, it is a
                once-in-a-generation opportunity to invest.
              </h3>

              <img
                src="/images/news/news-3.jpg"
                alt="Climate change news"
                className="insight-img"
              />

              <a href="#insights" className="insight-link">
                Read More →
              </a>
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

export default Insights;
