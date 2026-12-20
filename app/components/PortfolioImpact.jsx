import "./PortfolioImpact.scss";

function PortfolioImpact() {
  return (
    <section id="portfolio-impact" className="impact-section">
      <video
        className="impact-video"
        autoPlay
        loop
        muted
        playsInline
        poster="/images/portfolio-impact/bg-video-thumbnail.jpg"
      >
        <source src="/images/portfolio-impact/bg-video.mp4" type="video/mp4" />
      </video>
      <div className="impact-overlay" />

      <div className="container position-relative">
        <p className="impact-eyebrow">
          <span className="eyebrow-dot"></span>
          Portfolio Impact
        </p>

        <h2 className="impact-heading">Impactful Investment Outcomes</h2>

        <p className="impact-subtitle">
          We back purpose-driven companies tackling the world&apos;s biggest
          challenges.
        </p>

        <div className="impact-grid">
          <div className="impact-card">
            <h3>1.3m</h3>
            <p>SMEs supported to increase productivity</p>
          </div>

          <div className="impact-card">
            <h3>300k</h3>
            <p>Critical eye care treatments provided</p>
          </div>

          <div className="impact-card">
            <h3>9m</h3>
            <p>patients provided access to affordable healthcare</p>
          </div>

          <div className="impact-card">
            <h3>5m</h3>
            <p>students helped to achieve better educational outcomes</p>
          </div>

          <div className="impact-card">
            <h3>1.8bn</h3>
            <p>USD of loans disbursed to SMEs</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PortfolioImpact;
