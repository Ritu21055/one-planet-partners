"use client";

import { useState } from "react";
import "./Leadership.scss";

const leaders = [
  {
    name: "Dr. Mukund Rajan",
    role: "Director",
    image: "/images/leadership/dr-rajan.jpg",
  },
  {
    name: "Mr. Bobby Pauly",
    role: "Director",
    image: "/images/leadership/mr-bobby-pauly.png",
  },
];

export default function Leadership() {
  const [selected, setSelected] = useState(null);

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

        {selected ? (
          <div className="leader-modal-wrapper">
            <button
              type="button"
              className="leader-modal-close"
              onClick={() => setSelected(null)}
            >
              ✕
            </button>

            <div className="leader-modal-card">
              <div className="row g-5 align-items-center">
                <div className="col-lg-5">
                  <img
                    src={selected.image}
                    alt={selected.name}
                    className="leader-modal-photo"
                  />
                </div>

                <div className="col-lg-7">
                  <div className="leader-modal-header">
                    <div>
                      <h2>{selected.name}</h2>
                      <p>{selected.role}</p>
                    </div>
                    <img
                      src="/images/social-media/linkedin.png"
                      alt="LinkedIn"
                      className="leader-modal-linkedin"
                    />
                  </div>

                  <p className="leader-modal-bio">
                    {selected.name} is one of the earliest Indian professionals
                    in sustainability and climate. In 2019, he founded ECube
                    (Engage and Empower for ESG) Investment Advisors, which
                    evangelizes positive climate and ESG practices in India.
                    Previously, he was Chairman of the Tata Global
                    Sustainability Council &amp; Chief Ethics Officer and member
                    of the Group Executive Council of the Tata Group,
                    India&apos;s largest industrial house, serving on multiple
                    Tata Boards.
                  </p>

                  <p className="leader-modal-bio">
                    Between 2010 &amp; 2013 he led the private equity (PE)
                    business of Tata Capital (USD1bn in AUM) and was founding
                    Managing Partner of the USD595mn Tata Opportunities Fund
                    (TOF); he remained on the Board and IC of the PE Fund till
                    2018. {selected.name} presently mentors the Environment
                    &amp; Climate Change Committee of FICCI (Federation of
                    Indian Chambers of Commerce &amp; Industry). He has authored 4
                    books including 2 on the environment: &apos;Global
                    Environmental Politics&apos; (Oxford University Press India,
                    1996), &amp; &apos;OUTLAST – How ESG Can Benefit Your
                    Business&apos; (Harper Collins, 2021). {selected.name} holds
                    an M.Phil and D.Phil in International Relations as a Rhodes
                    Scholar at Oxford University and a B.Tech from IIT Delhi.
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="row g-4">
            {leaders.map((leader) => (
              <div key={leader.name} className="col-md-6">
                <div className="leader-card">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="leader-photo"
                  />

                  <div className="leader-info">
                    <div>
                      <h3>{leader.name}</h3>
                      <p>{leader.role}</p>
                    </div>

                    <button
                      type="button"
                      className="leader-arrow"
                      onClick={() => setSelected(leader)}
                    >
                      <svg
                        width="28"
                        height="28"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <line x1="7" y1="17" x2="17" y2="7" />
                        <polyline points="7 7 17 7 17 17" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
