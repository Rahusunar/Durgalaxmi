import React, { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const defaultSlides = [
  {
    id: 1,
    name: "Bikram Singh Rana",
    batch: "2071 SLC Batch Durgalaxmi",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80",
    quote:
      "Bhattа Kaji is a proud alumnus of Durgalaxmi who has successfully built his career in the global technology industry. Currently serving at Microsoft, he represents the dedication, discipline, and strong academic foundation nurtured during his time at Durgalaxmi. Through continuous learning, technical excellence, and professional commitment, Bhattа Kaji has progressed into an international work environment where innovation, problem-solving, and high standards define daily performance. His journey reflects what focused effort and the right educational base can achieve.",
  },
  {
    id: 2,
    name: "Sanjay Shrestha",
    batch: "2070 SLC Batch Durgalaxmi",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80",
    quote:
      "Durgalaxmi gave me the confidence to think bigger, work harder, and stay consistent. The habits I built there continue to guide me in my professional journey.",
  },
  {
    id: 3,
    name: "Aayusha Karki",
    batch: "2072 SLC Batch Durgalaxmi",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=900&q=80",
    quote:
      "The support, discipline, and values I learned at school shaped both my studies and my career. I will always be grateful for that foundation.",
  },
];

export default function AlumniTestimonialSlider({ slides = defaultSlides }) {
  const items = useMemo(() => (Array.isArray(slides) && slides.length ? slides : defaultSlides), [slides]);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (paused || items.length <= 1) return;
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, 4500);
    return () => clearInterval(id);
  }, [paused, items.length]);

  const goPrev = () => setIndex((prev) => (prev - 1 + items.length) % items.length);
  const goNext = () => setIndex((prev) => (prev + 1) % items.length);

  const current = items[index];

  return (
    <section className="dglx-alumni-slider" aria-label="Alumni testimonial slider">
      <style>{`
        
        .dglx-alumni-slider {
          width: 100%;
          min-height: 100vh;
          background: #ffffff;
          display: flex;
          align-items: flex-start;
          justify-content: center;
          padding: 78px 24px 60px;
          box-sizing: border-box;
          font-family: "Poppins", "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
        }

        .dglx-alumni-slider * {
          box-sizing: border-box;
        }

        .dglx-alumni-wrap {
          width: min(1330px, 100%);
          position: relative;
        }

        .dglx-nav-row {
          display: flex;
          justify-content: flex-end;
          gap: 26px;
          margin-bottom: 44px;
          padding-right: 10px;
        }

        .dglx-nav-btn {
          width: 56px;
          height: 56px;
          border: 0;
          border-radius: 3px;
          background: #dfe8f8;
          color: #666;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 1px 0 rgba(0,0,0,0.03);
          transition: transform 180ms ease, box-shadow 180ms ease, background 180ms ease, opacity 180ms ease;
          user-select: none;
        }

        .dglx-nav-btn:hover {
          transform: translateY(-2px) scale(1.06);
          box-shadow: 0 10px 24px rgba(88, 120, 182, 0.16);
          background: #d6e2f6;
        }

        .dglx-nav-btn:active {
          transform: translateY(0) scale(0.98);
        }

        .dglx-card-shell {
          position: relative;
          width: 100%;
          min-height: 540px;
          border: 1.7px solid #5e91ff;
          border-radius: 12px;
          background: #fff;
          overflow: visible;
          transition: transform 220ms ease, box-shadow 220ms ease, border-color 220ms ease;
        }

        .dglx-card-shell:hover {
          transform: translateY(-4px);
          box-shadow: 0 22px 44px rgba(52, 88, 168, 0.09);
          border-color: #447efb;
        }

        .dglx-avatar {
          position: absolute;
          top: -112px;
          left: 38px;
          width: 260px;
          height: 260px;
          border-radius: 50%;
          overflow: hidden;
          background: #f4f4f4;
          border: 6px solid #fcf6bf;
          box-shadow: 0 10px 24px rgba(0,0,0,0.08);
          z-index: 2;
          transition: transform 240ms ease, box-shadow 240ms ease;
        }

        .dglx-card-shell:hover .dglx-avatar {
          transform: scale(1.03) rotate(-1deg);
          box-shadow: 0 16px 30px rgba(0,0,0,0.12);
        }

        .dglx-avatar img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .dglx-content {
          padding: 185px 52px 42px 42px;
        }

        .dglx-quote {
          margin: 0;
          color: #606060;
          font-size: 1rem;
          line-height: 1.4;
          letter-spacing: 0.1px;
          text-align: left;
          max-width: 1210px;
          transition: opacity 260ms ease, transform 260ms ease;
          font-weight: 300;
        }

        .dglx-fade-in {
          opacity: 1;
          transform: translateY(0);
        }

        .dglx-meta {
          margin-top: 38px;
        }

        .dglx-name {
          margin: 0;
          font-size: 1.6rem!important;
          line-height: 1.1;
          font-family:'Nunito',sans-serif;
          color: #404040;
          font-weight: 600;
          letter-spacing: 0;
        }

        .dglx-batch {
          margin: 10px 0 0;
          font-size: 1.2rem;
          line-height: 1.25;
          color: #7a7a7a;
          font-style: italic;
          font-weight: 400;
          font-family: 'Poppins', sans-serif;
        }

        .dglx-dots {
          display: flex;
          gap: 10px;
          justify-content: center;
          margin-top: 24px;
          align-items: center;
        }

        .dglx-dot {
          width: 10px;
          height: 10px;
          border-radius: 999px;
          border: 0;
          background: rgba(94, 145, 255, 0.25);
          cursor: pointer;
          transition: transform 180ms ease, background 180ms ease, width 180ms ease;
        }

        .dglx-dot[data-active="true"] {
          width: 28px;
          background: #5e91ff;
        }

        .dglx-dot:hover {
          transform: scale(1.25);
        }

        @media (max-width: 1100px) {
          .dglx-card-shell {
            min-height: 500px;
          }
          .dglx-avatar {
            width: 220px;
            height: 220px;
            top: -98px;
          }
          .dglx-content {
            padding-top: 165px;
          }
          .dglx-quote {
            font-size: 20px;
          }
          .dglx-name {
            font-size: 40px;
          }
          .dglx-batch {
            font-size: 20px;
          }
        }

        @media (max-width: 768px) {
          .dglx-alumni-slider {
            padding: 26px 14px 28px;
            min-height: auto;
          }
          .dglx-nav-row {
            margin-bottom: 18px;
          }
          .dglx-nav-btn {
            width: 48px;
            height: 48px;
          }
          .dglx-card-shell {
            min-height: 0;
            border-radius: 10px;
          }
          .dglx-avatar {
            position: relative;
            top: -38px;
            left: 20px;
            width: 140px;
            height: 140px;
            margin-bottom: -10px;
          }
          .dglx-content {
            padding: 28px 22px 24px;
          }
          .dglx-quote {
            font-size: 17px;
            line-height: 1.6;
          }
          .dglx-name {
            font-size: 28px;
          }
          .dglx-batch {
            font-size: 16px;
          }
        }
      `}</style>

      <div className="dglx-alumni-wrap">
        <div className="dglx-nav-row">
          <button className="dglx-nav-btn" onClick={goPrev} aria-label="Previous testimonial">
            <ChevronLeft size={30} strokeWidth={1.8} />
          </button>
          <button className="dglx-nav-btn" onClick={goNext} aria-label="Next testimonial">
            <ChevronRight size={30} strokeWidth={1.8} />
          </button>
        </div>

        <div
          className="dglx-card-shell"
          onMouseEnter={() => {
            setPaused(true);
            setHovered(true);
          }}
          onMouseLeave={() => {
            setPaused(false);
            setHovered(false);
          }}
        >
          <div className="dglx-avatar">
            <img src={current.image} alt={current.name} />
          </div>

          <div className="dglx-content">
            <p className={`dglx-quote ${hovered ? "dglx-fade-in" : ""}`}>{current.quote}</p>

            <div className="dglx-meta">
              <h3 className="dglx-name">{current.name}</h3>
              <p className="dglx-batch">{current.batch}</p>
            </div>

            <div className="dglx-dots" aria-label="Testimonial navigation dots">
              {items.map((item, i) => (
                <button
                  key={item.id ?? i}
                  className="dglx-dot"
                  data-active={i === index}
                  onClick={() => setIndex(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
