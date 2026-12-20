"use client";

import { useState } from "react";
import "./ClimateTransition.scss";

const slides = [
  {
    image: "/images/climate-build/baseline.jpg",
    title: "Baseline Carbon Footprint",
  },
  {
    image: "/images/approach/bg-image.jpg",
    title: "1-3-5 Year Climate Targets Plans Towards Net-Zero",
  },
  {
    image: "/images/climate-build/alignment-and-rewards.jpg",
    title: "Alignment and Rewards",
  },
  {
    image: "/images/climate-build/baseline.jpg",
    title: "Baseline Carbon Footprint",
  },
  {
    image: "/images/approach/bg-image.jpg",
    title: "1-3-5 Year Climate Targets Plans Towards Net-Zero",
  },
];

export default function ClimateTransition() {
  const [active, setActive] = useState(0);
  const [startX, setStartX] = useState(null);

  const handlePointerDown = (e) => {
    setStartX(e.clientX);
  };

  const handlePointerUp = (e) => {
    if (startX === null) return;
    const diff = e.clientX - startX;
    if (diff < -40) {
      setActive((prev) => (prev + 1) % slides.length);
    } else if (diff > 40) {
      setActive((prev) => (prev - 1 + slides.length) % slides.length);
    }
    setStartX(null);
  };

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

        <div
          className="climate-slider"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
        >
          <div
            className="climate-track"
            style={{ transform: `translateX(-${(active % 3) * 33.333}%)` }}
          >
            {slides.map((item, idx) => (
              <div key={idx} className="climate-slide">
                <div className="climate-card">
                  <img src={item.image} alt={item.title} />
                  <div className="climate-overlay">
                    <h3>{item.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="climate-dots">
          {slides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              className={`climate-dot ${active === idx ? "active" : ""}`}
              onClick={() => setActive(idx)}
              aria-label={`Slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
