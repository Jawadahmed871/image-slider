import { useState, useEffect } from "react";

const images = [
  {
    url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=90",
    title: "Mountain Majesty",
    subtitle: "Where peaks touch the clouds",
  },
  {
    url: "https://images.unsplash.com/photo-1511884642898-4c92249e20b6?w=1920&q=90",
    title: "Forest Serenity",
    subtitle: "Breathe in the ancient green",
  },
  {
    url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&q=90",
    title: "Ocean Dreams",
    subtitle: "Endless horizon, infinite calm",
  },
  {
    url: "https://images.unsplash.com/photo-1473186578172-c141e6798cf4?w=1920&q=90",
    title: "Desert Gold",
    subtitle: "Silence carved in sand",
  },
  {
    url: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1920&q=90",
    title: "Starlit Peaks",
    subtitle: "The universe above, the world below",
  },
];

export default function ImageSlider() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [direction, setDirection] = useState("next");

  const goTo = (index) => {
    if (animating || index === current) return;
    setDirection(index > current ? "next" : "prev");
    setAnimating(true);
    setTimeout(() => {
      setCurrent(index);
      setAnimating(false);
    }, 500);
  };

  const goNext = () => goTo((current + 1) % images.length);
  const goPrev = () => goTo((current - 1 + images.length) % images.length);

  useEffect(() => {
    const timer = setInterval(goNext, 5000);
    return () => clearInterval(timer);
  }, [current, animating]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Josefin+Sans:wght@300;400;600&display=swap');

        *, *::before, *::after {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        html, body, #root {
          width: 100%;
          height: 100%;
          overflow: hidden;
        }

        body {
          background: #000;
          font-family: 'Josefin Sans', sans-serif;
        }

        .fs-slider {
          position: fixed;
          inset: 0;
          width: 100vw;
          height: 100vh;
          overflow: hidden;
        }

        .fs-slide {
          position: absolute;
          inset: 0;
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          transition: opacity 0.6s ease, transform 0.6s ease;
          will-change: opacity, transform;
        }

        .fs-slide.slide-active {
          opacity: 1;
          transform: scale(1);
          z-index: 2;
        }

        .fs-slide.slide-exit {
          opacity: 0;
          transform: scale(1.03);
          z-index: 1;
          pointer-events: none;
        }

        .fs-slide.slide-enter-next {
          opacity: 0;
          transform: translateX(60px) scale(0.98);
          z-index: 1;
          pointer-events: none;
        }

        .fs-slide.slide-enter-prev {
          opacity: 0;
          transform: translateX(-60px) scale(0.98);
          z-index: 1;
          pointer-events: none;
        }

        .fs-overlay-bottom {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to top,
            rgba(0,0,0,0.80) 0%,
            rgba(0,0,0,0.20) 40%,
            rgba(0,0,0,0.0)  70%
          );
          z-index: 3;
          pointer-events: none;
        }

        .fs-overlay-top {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to bottom,
            rgba(0,0,0,0.50) 0%,
            rgba(0,0,0,0.0)  30%
          );
          z-index: 3;
          pointer-events: none;
        }

        .fs-header {
          position: fixed;
          top: 32px;
          left: 40px;
          z-index: 10;
        }

        .fs-header h1 {
          font-family: 'Playfair Display', serif;
          font-size: 1.6rem;
          color: #f0ece4;
          letter-spacing: 3px;
          line-height: 1;
        }

        .fs-header p {
          font-size: 0.65rem;
          letter-spacing: 5px;
          text-transform: uppercase;
          color: rgba(255,255,255,0.45);
          margin-top: 5px;
        }

        .fs-counter {
          position: fixed;
          top: 32px;
          right: 40px;
          z-index: 10;
          background: rgba(0,0,0,0.35);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255,255,255,0.12);
          color: rgba(255,255,255,0.9);
          font-size: 0.7rem;
          letter-spacing: 3px;
          padding: 6px 16px;
          border-radius: 30px;
        }

        .fs-text {
          position: fixed;
          bottom: 110px;
          left: 50px;
          z-index: 10;
          max-width: 600px;
        }

        .fs-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2.2rem, 5vw, 4rem);
          color: #fff;
          line-height: 1.1;
          margin-bottom: 10px;
          text-shadow: 0 4px 24px rgba(0,0,0,0.5);
          letter-spacing: 1px;
        }

        .fs-subtitle {
          font-size: 0.8rem;
          letter-spacing: 4px;
          text-transform: uppercase;
          color: rgba(255,255,255,0.6);
        }

        .fs-arrow {
          position: fixed;
          top: 50%;
          transform: translateY(-50%);
          z-index: 10;
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.18);
          color: #fff;
          width: 52px;
          height: 52px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          font-size: 1.4rem;
          backdrop-filter: blur(10px);
          transition: background 0.25s, transform 0.25s;
        }

        .fs-arrow:hover {
          background: rgba(255,255,255,0.22);
          transform: translateY(-50%) scale(1.1);
        }

        .fs-arrow-prev { left: 24px; }
        .fs-arrow-next { right: 24px; }

        .fs-dots {
          position: fixed;
          bottom: 36px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 10;
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .fs-dot-btn {
          background: none;
          border: none;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 5px;
          padding: 4px 8px;
          transition: transform 0.2s;
        }

        .fs-dot-btn:hover { transform: scale(1.15); }

        .fs-dot-circle {
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: rgba(255,255,255,0.28);
          border: 2px solid rgba(255,255,255,0.18);
          transition: all 0.35s ease;
        }

        .fs-dot-btn.active .fs-dot-circle {
          width: 13px;
          height: 13px;
          background: #f0ece4;
          border-color: #f0ece4;
          box-shadow: 0 0 12px rgba(240,236,228,0.7);
        }

        .fs-dot-label {
          font-size: 0.58rem;
          letter-spacing: 1px;
          color: rgba(255,255,255,0.28);
          transition: color 0.3s;
        }

        .fs-dot-btn.active .fs-dot-label {
          color: rgba(255,255,255,0.9);
        }

        .fs-progress {
          position: fixed;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 3px;
          background: rgba(255,255,255,0.07);
          z-index: 10;
        }

        .fs-progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #c9b99a, #f0ece4);
          transition: width 0.5s ease;
        }
      `}</style>

      <div className="fs-slider">

        {/* Slides */}
        {images.map((img, i) => (
          <div
            key={i}
            className={`fs-slide ${
              i === current
                ? "slide-active"
                : animating
                ? direction === "next"
                  ? "slide-enter-next"
                  : "slide-enter-prev"
                : "slide-exit"
            }`}
            style={{
              backgroundImage: `url(${img.url})`,
              display: i === current || animating ? "block" : "none",
            }}
          />
        ))}

        {/* Overlays */}
        <div className="fs-overlay-bottom" />
        <div className="fs-overlay-top" />

        {/* Header */}
        <div className="fs-header">
          <h1>Visual Journey</h1>
          <p>Five Wonders of the World</p>
        </div>

        {/* Counter */}
        <div className="fs-counter">
          {String(current + 1).padStart(2, "0")} &nbsp;/&nbsp; {String(images.length).padStart(2, "0")}
        </div>

        {/* Slide Text */}
        <div className="fs-text">
          <div className="fs-title">{images[current].title}</div>
          <div className="fs-subtitle">{images[current].subtitle}</div>
        </div>

        {/* Arrows */}
        <button className="fs-arrow fs-arrow-prev" onClick={goPrev} aria-label="Previous">‹</button>
        <button className="fs-arrow fs-arrow-next" onClick={goNext} aria-label="Next">›</button>

        {/* Dot Navigation */}
        <div className="fs-dots">
          {images.map((_, i) => (
            <button
              key={i}
              className={`fs-dot-btn ${i === current ? "active" : ""}`}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
            >
              <div className="fs-dot-circle" />
              <span className="fs-dot-label">{i + 1}</span>
            </button>
          ))}
        </div>

        {/* Progress Bar */}
        <div className="fs-progress">
          <div
            className="fs-progress-fill"
            style={{ width: `${((current + 1) / images.length) * 100}%` }}
          />
        </div>

      </div>
    </>
  );
}