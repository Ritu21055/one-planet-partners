import "./ClimateTransition.scss";

function ClimateTransition() {
  return (
    <section id="climate-transition" className="climate-section">
      <div className="container">
        <p className="climate-label">
          <span className="climate-dot-small"></span>
          Climate Transition
        </p>

        <h2 className="climate-heading">
          As part of value creation, the Fund will report
          <br />
          Climate KPIs for each portfolio asset.
        </h2>

        <div className="row g-4 align-items-center">
          <div className="col-md-4">
            <div className="climate-card">
              <img
                src="/images/climate-build/baseline.jpg"
                alt="Baseline Carbon Footprint"
              />
              <div className="climate-overlay">
                <h3>Baseline Carbon Footprint</h3>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="climate-card climate-card-center">
              <img src="/images/approach/bg-image.jpg" alt="Climate Targets" />
              <div className="climate-overlay">
                <h3>1-3-5 Year Climate Targets Plans Towards Net-Zero</h3>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="climate-card">
              <img
                src="/images/climate-build/alignment-and-rewards.jpg"
                alt="Alignment and Rewards"
              />
              <div className="climate-overlay">
                <h3>Alignment and Rewards</h3>
              </div>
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

export default ClimateTransition;
