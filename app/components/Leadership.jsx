import Link from "next/link";
import "./Leadership.scss";

function Leadership() {
  return (
    <section id="leadership" className="leadership-section">
      <div className="container">
        <p className="leadership-label">
          <span className="leadership-dot"></span>
          Leadership Team
        </p>

        <h2 className="leadership-heading">
          Targeted Leadership for Climate Change Success
        </h2>

        <div className="row g-4">
          <div className="col-md-6">
            <div className="leader-card">
              <img
                src="/images/leadership/dr-rajan.jpg"
                alt="Dr. Mukund Rajan"
                className="leader-photo"
              />

              <div className="leader-info">
                <div>
                  <h3>Dr. Mukund Rajan</h3>
                  <p>Director</p>
                </div>

                <Link href="/director" className="leader-arrow">
                  ↗
                </Link>
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="leader-card">
              <img
                src="/images/leadership/mr-bobby-pauly.png"
                alt="Mr. Bobby Pauly"
                className="leader-photo"
              />

              <div className="leader-info">
                <div>
                  <h3>Mr. Bobby Pauly</h3>
                  <p>Director</p>
                </div>

                <Link href="#leadership" className="leader-arrow">
                  ↗
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Leadership;
