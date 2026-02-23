// 



import React, { useEffect, useRef, useState } from "react";

/**
 * TestimonialCarousel.jsx
 *
 * Single-file React component that reproduces the testimonial layout shown,
 * with autoplay carousel, hover pause, controls, and a cursor-following "points flow".
 *
 * Usage: import and render <TestimonialCarousel />
 *
 * Notes:
 * - Images use Unsplash URLs (feel free to replace).
 * - No external dependencies.
 */

const testimonials = [
  {
    id: 1,
    name: "Bikram Singh Rana",
    title: "MBBS Scholarship Holder at Bigyan Paathsala",
    photo:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.0.3&s=4fba6d6b7b2bfad7a9d7b5dad6fc53b2",
    text:
      "I completed my schooling at Durgalaxmi, where the strong academic foundation and disciplined environment shaped my approach to learning. The guidance and support I received there played a key role in helping me secure a scholarship for MBBS at another university. I am proud to be a Durgalaxmi alumnus."
  },
  {
    id: 2,
    name: "Anjali Thapa",
    title: "Computer Science Graduate",
    photo:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.0.3&s=c5f9f6c1b2de7c9c9d1a8a5b8b2a3f9a",
    text:
      "My school experience built my confidence and curiosity. Teachers really cared and the extracurricular activities helped me find my path in tech."
  },
  {
    id: 3,
    name: "Ramesh K.",
    title: "Entrepreneur & Ex-Student",
    photo:
      "https://plus.unsplash.com/premium_photo-1678197937465-bdbc4ed95815?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    text:
      "The emphasis on leadership and ethics at school gave me the foundation to start my own business. The lessons there are still relevant."
  }
];

export default function TestimonialCarousel() {
  const [index, setIndex] = useState(0);
  const autoRef = useRef(null);
  const hoverRef = useRef(false);
  const maxDots = 20;
  const dotsCountRef = useRef(0);
  const containerRef = useRef(null);

  // autoplay
  useEffect(() => {
    startAuto();
    return stopAuto;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  function startAuto() {
    stopAuto();
    autoRef.current = setInterval(() => {
      if (!hoverRef.current) {
        setIndex((i) => (i + 1) % testimonials.length);
      }
    }, 5000);
  }
  function stopAuto() {
    if (autoRef.current) {
      clearInterval(autoRef.current);
      autoRef.current = null;
    }
  }

  function goPrev() {
    setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  }
  function goNext() {
    setIndex((i) => (i + 1) % testimonials.length);
  }

  // Points flow (cursor-following dots inside the blue card)
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    function onMouseMove(e) {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // limit number of dots
      if (dotsCountRef.current > maxDots) return;

      const dot = document.createElement("span");
      dot.className = "tf-dot";
      dot.style.left = `${x}px`;
      dot.style.top = `${y}px`;
      container.appendChild(dot);
      dotsCountRef.current += 1;

      function cleanup() {
        if (dot && dot.parentNode) {
          dot.parentNode.removeChild(dot);
          dotsCountRef.current -= 1;
        }
      }
      // remove after animation (see CSS)
      dot.addEventListener("animationend", cleanup, { once: true });
    }

    function onMouseEnter() {
      hoverRef.current = true;
    }

    function onMouseLeave() {
      hoverRef.current = false;
    }

    container.addEventListener("mousemove", onMouseMove);
    container.addEventListener("mouseenter", onMouseEnter);
    container.addEventListener("mouseleave", onMouseLeave);

    return () => {
      container.removeEventListener("mousemove", onMouseMove);
      container.removeEventListener("mouseenter", onMouseEnter);
      container.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  // Pause autoplay when hovering the whole carousel wrapper
  function handleWrapperEnter() {
    hoverRef.current = true;
  }
  function handleWrapperLeave() {
    hoverRef.current = false;
  }

  const current = testimonials[index];

  return (
    <>
      <div
        className="testimonial-wrapper"
        onMouseEnter={handleWrapperEnter}
        onMouseLeave={handleWrapperLeave}
      >
        <div className="heading">
          <div className="rap">

          <div className="small-accent" />
          <div className="kicker">TESTIMONIALS</div>
          </div>
          <h1>Words from Alumnis</h1>
        </div>

        <div className="carousel">
          <div className="photo-col">
            <div className="photo-ring">
              <img src={current.photo} alt={current.name} />
            </div>
          </div>

          <div className="card-col">
            <div className="quote-wrap">
              <div className="quote-icon">“</div>
              <div
                className="quote-card"
                ref={containerRef}
                // clicking shouldn't select text annoyingly
                onMouseDown={(e) => e.preventDefault()}
              >
                <p className="quote-text">{current.text}</p>
                <button className="read-more">Read More</button>
                {/* right vertical bar (decorative) */}
                <div className="right-bar" />
              </div>
            </div>

            <div className="meta">
              <div className="meta-name">{current.name}</div>
              <div className="meta-title">{current.title}</div>
            </div>

            <div className="controls">
              <button className="ctrl-btn" onClick={goPrev} aria-label="Previous">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M15 18l-6-6 6-6" stroke="#0a0a0a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <div className="dots">
                {testimonials.map((t, i) => (
                  <button
                    key={t.id}
                    className={`dot ${i === index ? "active" : ""}`}
                    onClick={() => setIndex(i)}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>
              <button className="ctrl-btn" onClick={goNext} aria-label="Next">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M9 6l6 6-6 6" stroke="#0a0a0a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <style>{`
          /* Component-scoped styles - won't affect other components if class names are unique */
          .testimonial-wrapper {
            font-family: 'Segoe UI', Roboto, 'Helvetica Neue', Arial;
            padding: 48px 64px;
            color: #222;
            box-sizing: border-box;
            max-width: 1200px;
            margin: 0 auto;
          }
          .rap{
            display:flex;
            align-items:center;
            gap: 20px;
          }
          .heading {
            display: flex;
            align-items: flex-start;
            flex-direction: column;
            
            margin-bottom: 28px;
          }
          .small-accent {
            width: 6px;
            height: 36px;
            background: #FFE21A;
            border-radius: 4px;
          }
          .kicker {
            color: #1E90FF;
            letter-spacing: 4px;
            font-weight: 600;
            font-size: 14px;
          }
          .heading h1 {
            font-size: 48px;
            margin: 0;
            color: #4a4a4a;
            font-weight: 600;
          }

          .carousel {
            display: flex;
            gap: 30px;
            align-items: flex-start;
          }

          .photo-col {
            flex: 0 0 360px;
            display: flex;
            justify-content: center;
            align-items: center;
            padding-top: 18px;
          }
          .photo-ring {
            width: 320px;
            height: 320px;
            border-radius: 50%;
            background: #fff;
            padding: 10px;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 2px 0 rgba(0,0,0,0.06);
            border: 12px solid #FFE21A;
            overflow: hidden;
          }
          .photo-ring img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            border-radius: 50%;
            display: block;
          }

          .card-col {
            flex: 1;
            position: relative;
          }

          .quote-wrap {
            position: relative;
          }

          .quote-icon {
            width: 78px;
            height: 78px;
            background: #ddd;
            border-radius: 50%;
            display:flex;
            align-items:center;
            justify-content:center;
            font-size: 36px;
            color: #0a64f0;
            position: absolute;
            left: calc(50% - 39px);
            transform: translateY(-50%);
            
            box-shadow: 0 6px 18px rgba(0,0,0,0.08);
            z-index: 3;
          }

          .quote-card {
            background: #0a66ff;
            color: white;
            border-radius: 14px;
            padding: 46px 48px;
            padding-right: 120px; /* space for right bar & read-more */
            min-height: 230px;
            line-height: 1.6;
            position: relative;
            overflow: hidden;
            transition: transform 0.35s ease, box-shadow 0.35s ease;
            box-shadow: 0 6px 20px rgba(10, 102, 255, 0.08);
          }

          .quote-card:hover {
            transform: translateY(-6px);
            box-shadow: 0 22px 40px rgba(10, 102, 255, 0.14);
          }

          .quote-text {
            font-size: 18px;
            max-width: 860px;
            margin: 0;
            font-weight: 300;
            letter-spacing: 0.2px;
          }

          .read-more {
            position: absolute;
            bottom: 18px;
            right: 18px;
            background: #FFE21A;
            border-radius: 12px;
            padding: 10px 18px;
            border: none;
            font-weight: 700;
            cursor: pointer;
            transition: transform 0.18s ease;
            box-shadow: 0 4px 8px rgba(0,0,0,0.08);
          }
          .read-more:hover {
            transform: translateY(-4px);
          }

          .right-bar {
            position: absolute;
            right: -18px;
            top: 28px;
            width: 18px;
            height: 160px;
            background: rgba(0,0,0,0.55);
            border-radius: 12px;
            box-shadow: inset 0 0 0 4px rgba(255,255,255,0.02);
          }

          .meta {
            margin-top: 18px;
            padding-left: 12px;
          }

          .meta-name {
            font-size: 20px;
            font-weight: 700;
            color: #222;
          }
          .meta-title {
            margin-top: 6px;
            color: #6b6b6b;
            font-size: 15px;
            font-weight: 400;
          }

          .controls {
            margin-top: 32px;
            display:flex;
            align-items:center;
            gap: 16px;
            padding-left: 12px;
          }
          .ctrl-btn {
            width: 44px;
            height: 44px;
            border-radius: 12px;
            border: none;
            background: #fff8d6;
            display: inline-flex;
            align-items:center;
            justify-content:center;
            cursor:pointer;
            box-shadow: 0 6px 14px rgba(0,0,0,0.06);
            transition: transform 0.14s ease;
          }
          .ctrl-btn:hover { transform: translateY(-3px); }

          .dots {
            display:flex;
            gap: 10px;
            align-items:center;
          }
          .dot {
            width: 36px;
            height: 36px;
            border-radius: 8px;
            background: rgba(255,235,140,0.7);
            border: none;
            cursor: pointer;
            box-shadow: 0 3px 8px rgba(0,0,0,0.06);
            transition: transform .12s ease, background .12s ease;
          }
          .dot.active {
            background: #FFE21A;
            transform: scale(1.05);
          }

          /* small cursor-following dots (points flow) created dynamically */
          .tf-dot {
            position: absolute;
            width: 8px;
            height: 8px;
            background: rgba(255,255,255,0.95);
            border-radius: 50%;
            pointer-events: none;
            transform: translate(-50%, -50%) scale(0.6);
            animation: tf-float 900ms ease-out forwards;
            opacity: 0.95;
            mix-blend-mode: screen;
            box-shadow: 0 2px 6px rgba(0,0,0,0.08);
          }
          @keyframes tf-float {
            0% {
              transform: translate(-50%, -50%) scale(0.8);
              opacity: 1;
            }
            70% {
              transform: translate(calc(-50% + 10px), calc(-50% - 20px)) scale(0.4);
              opacity: 0.6;
            }
            100% {
              transform: translate(calc(-50% + 20px), calc(-50% - 32px)) scale(0.2);
              opacity: 0;
            }
          }

          /* responsiveness */
          @media (max-width: 980px) {
            .testimonial-wrapper { padding: 28px 20px; }
            .heading h1 { font-size: 36px; }
            .carousel { flex-direction: column; align-items: center; gap: 18px; }
            .photo-col { flex-basis: auto; padding-top: 0; }
            .photo-ring { width: 220px; height: 220px; border-width: 10px; }
            .card-col { width: 100%; }
            .quote-card { padding-right: 26px; padding-left: 24px; min-height: auto; }
            .quote-text { font-size: 16px; }
            .right-bar { display:none; }
          }
          @media (max-width: 520px) {
            .heading h1 { font-size: 28px; }
            .photo-ring { width: 180px; height: 180px; }
            .quote-text { font-size: 15px; }
            .read-more { padding: 8px 12px; font-size: 14px; }
            .ctrl-btn { width: 38px; height: 38px; }
            .dot { width: 30px; height: 30px; }
          }
        `}</style>
      </div>
    </>
  );
}