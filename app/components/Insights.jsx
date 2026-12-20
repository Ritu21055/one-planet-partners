"use client";

import { useState } from "react";
import "./Insights.scss";

const posts = [
  {
    date: "April 21, 2024",
    title:
      "Shiprocket launches report to unlock the $300 billion eCommerce opportunity for MSMEs",
    image: "/images/news/news-1.jpg",
  },
  {
    date: "April 21, 2024",
    title:
      "AMPIN Energy Transition secures €25m in funding for its renewable energy expansion",
    image: "/images/news/news-2.jpg",
  },
  {
    date: "April 21, 2024",
    title:
      "Climate change is not only an existential crisis, it is a once-in-a-generation opportunity to invest.",
    image: "/images/news/news-3.jpg",
  },
  {
    date: "April 21, 2024",
    title:
      "Shiprocket launches report to unlock the $300 billion eCommerce opportunity for MSMEs",
    image: "/images/news/news-1.jpg",
  },
  {
    date: "April 21, 2024",
    title:
      "AMPIN Energy Transition secures €25m in funding for its renewable energy expansion",
    image: "/images/news/news-2.jpg",
  },
];

export default function Insights() {
  const [active, setActive] = useState(0);
  const [startX, setStartX] = useState(null);

  const handlePointerDown = (e) => {
    setStartX(e.clientX);
  };

  const handlePointerUp = (e) => {
    if (startX === null) return;
    const diff = e.clientX - startX;
    if (diff < -40) {
      setActive((prev) => (prev + 1) % posts.length);
    } else if (diff > 40) {
      setActive((prev) => (prev - 1 + posts.length) % posts.length);
    }
    setStartX(null);
  };

  return (
    <section id="insights" className="insights-section">
      <div className="container">
        <div className="insights-header">
          <div>
            <p className="insights-label">
              <span className="eyebrow-dot"></span>
              Tips for Clients
            </p>
            <h2 className="insights-heading">Recent news and event updates</h2>
          </div>

          <a href="#insights" className="insights-all-btn">
            View All Insights →
          </a>
        </div>

        <div
          className="insights-slider"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
        >
          <div
            className="insights-track"
            style={{ transform: `translateX(-${(active % 3) * 33.333}%)` }}
          >
            {posts.map((post, idx) => (
              <div key={idx} className="insights-slide">
                <div className="insight-card">
                  <p className="insight-meta">
                    <span className="insight-tag">PORTFOLIO NEWS</span>
                    <span className="insight-meta-dot"></span>
                    {post.date}
                  </p>
                  <h3 className="insight-title">{post.title}</h3>
                  <img
                    src={post.image}
                    alt={post.title}
                    className="insight-img"
                  />
                  <a href="#insights" className="insight-link">
                    Read More →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="climate-dots">
          {posts.map((_, idx) => (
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
