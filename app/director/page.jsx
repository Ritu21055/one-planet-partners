import Link from "next/link";
import Navbar from "../components/Navbar";
import "./MukundRajan.scss";

function MukundRajanPage() {
  return (
    <main>
      <Navbar />

      <section className="leader-detail-section">
        <div className="container">
          <p className="leader-detail-label">
            <span className="leader-detail-dot"></span>
            Leadership Team
          </p>

          <h1 className="leader-detail-heading">
            Targeted Leadership for Climate Change Success
          </h1>

          <div className="leader-detail-wrapper">
            <Link href="/#leadership" className="leader-close-btn">
              ✕
            </Link>

            <div className="leader-detail-card">
              <div className="row g-4 align-items-center">
                <div className="col-lg-5">
                  <img
                    src="/images/leadership/dr-rajan.jpg"
                    alt="Dr. Mukund Rajan"
                    className="leader-detail-photo"
                  />
                </div>

                <div className="col-lg-7">
                  <div className="leader-detail-header">
                    <div>
                      <h2>Dr. Mukund Rajan</h2>
                      <p>Director</p>
                    </div>

                    <img
                      src="/images/social-media/linkedin.png"
                      alt="LinkedIn"
                      className="leader-linkedin"
                    />
                  </div>

                  <p className="leader-detail-bio">
                    Dr. Rajan is one of the earliest Indian professionals in
                    sustainability and climate. In 2019, he founded ECube
                    (Engage and Empower for ESG) Investment Advisors, which
                    evangelizes positive climate and ESG practices in India.
                    Previously, he was Chairman of the Tata Global
                    Sustainability Council &amp; Chief Ethics Officer and member
                    of the Group Executive Council of the Tata Group,
                    India&apos;s largest industrial house, serving on multiple
                    Tata Boards.
                  </p>

                  <p className="leader-detail-bio">
                    Between 2010 &amp; 2013 he led the private equity (PE)
                    business of Tata Capital (USD1bn in AUM) and was founding
                    Managing Partner of the USD595mn Tata Opportunities Fund
                    (TOF); he remained on the Board and IC of the PE Fund till
                    2018. Dr Rajan presently mentors the Environment &amp;
                    Climate Change Committee of FICCI (Federation of Indian
                    Chambers of Commerce &amp; Industry). He has authored 4
                    books including 2 on the environment: &apos;Global
                    Environmental Politics&apos; (Oxford University Press India,
                    1996), &amp; &apos;OUTLAST – How ESG Can Benefit Your
                    Business&apos; (Harper Collins, 2021). Dr Rajan holds an
                    M.Phil and D.Phil in International Relations as a Rhodes
                    Scholar at Oxford University and a B.Tech from IIT Delhi.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default MukundRajanPage;
