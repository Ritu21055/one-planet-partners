"use client";

import { useState } from "react";
import "./Social.scss";

const posts = [
  {
    icon: "/images/social-media/linkedin.png",
    image: "/images/social-media/social-media-1.jpg",
    text: "As India advances toward its ambitious target of net-zero emissions by 2050, this World Environment Day ...",
  },
  {
    icon: "/images/social-media/x.png",
    image: "/images/social-media/social-media-2.jpg",
    text: "Wind energy is rapidly becoming a key global power source, with the industry installing a record of new capacity ...",
  },
  {
    icon: "/images/social-media/linkedin.png",
    image: "/images/social-media/social-media-3.jpg",
    text: "Investing in green financing today helps create a future where both the environment and the economy ...",
  },
  {
    icon: "/images/social-media/x.png",
    image: "/images/social-media/social-media-4.jpg",
    text: "Embracing the spirit of innovation and sustainability, we look at the International Day of Zero Waste ...",
  },
  {
    icon: "/images/social-media/linkedin.png",
    image: "/images/social-media/social-media-1.jpg",
    text: "As India advances toward its ambitious target of net-zero emissions by 2050, this World Environment Day ...",
  },
  {
    icon: "/images/social-media/x.png",
    image: "/images/social-media/social-media-2.jpg",
    text: "Wind energy is rapidly becoming a key global power source, with the industry installing a record of new capacity ...",
  },
  {
    icon: "/images/social-media/linkedin.png",
    image: "/images/social-media/social-media-3.jpg",
    text: "Investing in green financing today helps create a future where both the environment and the economy ...",
  },
  {
    icon: "/images/social-media/x.png",
    image: "/images/social-media/social-media-4.jpg",
    text: "Embracing the spirit of innovation and sustainability, we look at the International Day of Zero Waste ...",
  },
];

export default function Social() {
  const [active, setActive] = useState(0);
  const [startX, setStartX] = useState(null);

  const handlePointerDown = (e) => {
    setStartX(e.clientX);
  };

  const handlePointerUp = (e) => {
    if (startX === null) return;
    const diff = e.clientX - startX;
    if (diff < -40) {
      setActive((prev) => (prev + 1) % 5);
    } else if (diff > 40) {
      setActive((prev) => (prev - 1 + 5) % 5);
    }
    setStartX(null);
  };

  return (
    <section id="social" className="social-section">
      <div className="container">
        <p className="social-label">
          <span className="social-dot"></span>
          Our Social Voice
        </p>

        <h2 className="social-heading">
          Boost innovation with our social presence
        </h2>

        <div
          className="social-slider"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
        >
          <div
            className="social-track"
            style={{ transform: `translateX(-${active * 25}%)` }}
          >
            {posts.map((post, idx) => (
              <div key={idx} className="social-slide">
                <div className="social-card">
                  <div className="social-card-top">
                    <div>
                      <p className="social-brand">ONE PLANET PARTNERS</p>
                      <p className="social-date">April 21, 2024</p>
                    </div>
                    <img src={post.icon} alt="" className="social-icon" />
                  </div>

                  <img src={post.image} alt="" className="social-img" />
                  <p className="social-text">{post.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="climate-dots">
          {[0, 1, 2, 3, 4].map((idx) => (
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
