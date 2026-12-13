import "./Focus.scss";

function Focus() {
  return (
    <section id="focus" className="focus-section">
      <div className="container">
        <p className="focus-label">
          <span className="focus-dot"></span>
          Our Focus
        </p>

        <h2 className="focus-heading">Why we exist</h2>

        <div className="row g-4">
          <div className="col-md-4">
            <div className="focus-card">
              <img
                src="/images/our-focus/indias-climate-impact.svg"
                alt=""
                className="focus-icon"
              />
              <h3>India&apos;s Climate Impact</h3>
              <p>
                India&apos;s climate action is critical for the world to achieve
                its climate objectives.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="focus-card">
              <img
                src="/images/our-focus/scalable-climate-opportunity.svg"
                alt=""
                className="focus-icon"
              />
              <h3>Scalable Climate Opportunity</h3>
              <p>
                Tackling climate change is a &apos;scalable&apos; opportunity
                for managers with climate-knowledge.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="focus-card">
              <img
                src="/images/our-focus/investing-in-climate-positivity.svg"
                alt=""
                className="focus-icon"
              />
              <h3>Investing in Climate Positivity</h3>
              <p>
                We believe that the winners of tomorrow will be companies
                investing behind achieving climate positivity today.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Focus;
