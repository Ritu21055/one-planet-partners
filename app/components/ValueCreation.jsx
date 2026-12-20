import "./ValueCreation.scss";

function ValueCreation() {
  return (
    <section id="value-creation" className="value-section">
      <div className="container">
        <h2 className="value-heading">Value Creation</h2>

        <div className="value-diagram">
          <div className="value-ring-outer">
            <div className="value-ring-inner">
              <div className="value-ring-core">
                <img
                  src="/images/footer/footer-logo.png"
                  alt="One Planet Partners"
                  className="value-center-logo"
                />
              </div>
            </div>
          </div>

          <div className="value-item pos-1">
            <span className="value-num">01</span>
            <h3>Strategy &amp; Positioning</h3>
            <p>Strengthen narrative; Strong micro story in supportive macro</p>
          </div>

          <div className="value-item pos-2">
            <span className="value-num">02</span>
            <h3>Full Potential Business Plan</h3>
            <p>
              Drive revenue growth and operating margin; drive cash generation
            </p>
          </div>

          <div className="value-item pos-3">
            <span className="value-num">03</span>
            <h3>Capital Efficiency</h3>
            <p>
              Optimize capital structure; appropriate gearing, working capital,
              cash &amp; capex
            </p>
          </div>

          <div className="value-item pos-4">
            <span className="value-num">04</span>
            <h3>Organization &amp; Talent</h3>
            <p>
              Streamline organization structure; Link talent to value Culture
            </p>
          </div>

          <div className="value-item pos-5">
            <span className="value-num">05</span>
            <h3>Corporate Governance</h3>
            <p>
              Improve transparency, internal controls, risks, ESG stewardship
              &amp; reporting
            </p>
          </div>

          <div className="value-item pos-6">
            <span className="value-num">06</span>
            <h3>Exit Readiness</h3>
            <p>Accelerate exit maturity; realize best value</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ValueCreation;
