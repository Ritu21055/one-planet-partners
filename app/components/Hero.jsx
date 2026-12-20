export default function Hero() {
  return (
    <section className="hero-section">
      <img
        src="/images/banner/banner-bg-logo.png"
        alt=""
        className="hero-watermark"
      />

      <div className="container position-relative">
        <p className="hero-eyebrow">
          <span className="eyebrow-dot" />
          One Planet Partners
        </p>

        <h1 className="hero-title">
          Catalysing The Journey To{" "}
          <span className="hero-highlight">Climate Positivity</span>
        </h1>

        <div className="hero-sub-row">
          <span className="hero-line" />
          <p className="hero-subtitle">
            Investment Manager with a Climate Positive DNA
          </p>
        </div>

        <a href="#focus" className="hero-btn">
          Get Started →
        </a>
      </div>

      <div className="hero-dots">
        <span className="hero-dot" />
        <span className="hero-dot active" />
        <span className="hero-dot" />
      </div>

      <div className="scroll-hint">
        <img
          src="/images/banner/scroll-down.svg"
          alt=""
          className="scroll-icon"
        />
        <p>Designed for Climate</p>
        <p>Change Inclusion</p>
      </div>
    </section>
  );
}
