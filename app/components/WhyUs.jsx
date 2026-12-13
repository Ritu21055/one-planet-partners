import "./WhyUs.scss";

function WhyUs() {
  return (
    <section id="why-us" className="why-section">
      <div className="container position-relative">
        <p className="why-label">
          <span className="eyebrow-dot"></span>
          Why One Planet Partners?
        </p>

        <h2 className="why-heading">
          One Planet Partners provides a powerful play for
          <br />
          leadership in climate investments
        </h2>

        <div className="row g-4">
          <div className="col-md-6 col-lg-4">
            <div className="why-card">
              <h3>PE Experience &amp; Track Record</h3>
              <p>
                Bobby &amp; Mukund built the Tata PE franchise to deliver
                benchmark returns (25% IRR; 3x MoIC)
              </p>
            </div>
          </div>

          <div className="col-md-6 col-lg-4">
            <div className="why-card why-card-active">
              <h3>Climate Knowledge &amp; Network</h3>
              <p>
                ECube&apos;s knowledge and network in climate and sustainability
                is unparalleled in India
              </p>
            </div>
          </div>

          <div className="col-md-6 col-lg-4">
            <div className="why-card">
              <h3>Unique deal-flow + Preferred Access</h3>
              <p>
                GP with wide &amp; strong proprietary networks; strategic
                relationships with FICCI&apos;s Centre for Sustainability
                Leadership
              </p>
            </div>
          </div>

          <div className="col-md-6 col-lg-4">
            <div className="why-card">
              <h3>Large Market Potential</h3>
              <p>
                Team has multi-dimensional origination advantage: advisory +
                advocacy + investment (equity &amp; debt)
              </p>
            </div>
          </div>

          <div className="col-md-6 col-lg-4">
            <div className="why-card">
              <h3>Robust Governance &amp; Alignment</h3>
              <p>
                Institutional ownership structure &amp; distributed, long-term
                rewards architecture
              </p>
            </div>
          </div>

          <div className="col-md-6 col-lg-4">
            <div className="why-card">
              <h3>Fund Pipeline &amp; DNA of Investor Servicing</h3>
              <p>
                Warehoused deals with co-investment to reduce blind-pool risk
                and enhance returns
              </p>
            </div>
          </div>
        </div>
      </div>

      <img
        src="/images/why-us/bg-figure.svg"
        alt=""
        className="why-bg-figure"
      />

      <img
        src="/images/why-us/leaf-overlay-1.svg"
        alt=""
        className="why-leaf-left"
      />

      <img
        src="/images/why-us/leaf-overlay-2.svg"
        alt=""
        className="why-leaf-right"
      />
    </section>
  );
}

export default WhyUs;
