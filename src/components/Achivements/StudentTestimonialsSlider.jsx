import React, { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const defaultTestimonials = [
  {
    id: 1,
    quote:
      "Bhattа Kaji is a proud alumnus of Durgalaxmi who has successfully built his career in the global technology industry. Currently serving at Microsoft, he represents the dedication, discipline, and strong academic foundation nurtured during his time at Durgalaxmi. Through continuous learning, technical excellence, and professional commitment, Bhattа Kaji has progressed into an international work environment where innovation, problem-solving, and high standards define daily performance. His journey reflects what focused effort and the right educational base can achieve.",
    name: "Bharat Nepali",
    role: "Class 12 Student / Computer Engineering Faculty",
  },
  {
    id: 2,
    quote:
      "The environment at Durgalaxmi helped me build discipline, confidence, and a clear direction for my future. The support from teachers and peers made learning meaningful.",
    name: "Sunil Pari",
    role: "Class 12 Student / Computer Engineering Faculty",
  },
  {
    id: 3,
    quote:
      "I always felt encouraged to ask questions, try new ideas, and improve every day. That habit continues to help me in higher studies and beyond.",
    name: "Asha Khatri",
    role: "Class 12 Student / Computer Engineering Faculty",
  },
  {
    id: 4,
    quote:
      "The school taught me more than lessons from books. It taught me responsibility, teamwork, and how to stay committed to my goals.",
    name: "Ramesh Thapa",
    role: "Class 12 Student / Computer Engineering Faculty",
  },
];

export default function StudentTestimonialsSlider({ testimonials = defaultTestimonials }) {
  const items = useMemo(
    () => (Array.isArray(testimonials) && testimonials.length ? testimonials : defaultTestimonials),
    [testimonials]
  );

  const [index, setIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (items.length <= 1 || isHovered) return;

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, 4200);

    return () => clearInterval(timer);
  }, [items.length, isHovered]);

  const goPrev = () => setIndex((prev) => (prev - 1 + items.length) % items.length);
  const goNext = () => setIndex((prev) => (prev + 1) % items.length);

  return (
    <section className="dglx-student-slider" aria-label="Student testimonials slider">
      <style>{`
        .dglx-student-slider {
          width: 100%;
          background: #ffffff;
          font-family: "Poppins", "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
          box-sizing: border-box;
        }

        .dglx-student-slider * {
          box-sizing: border-box;
        }

        .dglx-student-wrap {
          width: min(1180px, calc(100% - 32px));
          margin: 0 auto;
          padding: 18px 0 30px;
        }

        .dglx-student-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          margin-bottom: 24px;
        }

        .dglx-student-titlebox {
          position: relative;
          padding-bottom: 10px;
        }

        .dglx-student-titlebox::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: 0;
          width: 60px;
          height: 2px;
          background: #507ef7;
          border-radius: 999px;
        }

        .dglx-student-title {
          margin: 0;
          color: #1f1f1f;
          font-size: clamp(28px, 2.8vw, 40px);
          line-height: 1.1;
          font-weight: 400;
          letter-spacing: -0.3px;
        }

        .dglx-student-nav {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-shrink: 0;
        }

        .dglx-student-btn {
          width: 38px;
          height: 38px;
          border: 0;
          border-radius: 3px;
          background: #e9eefb;
          color: #5d5d5d;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: transform 180ms ease, box-shadow 180ms ease, background 180ms ease;
          box-shadow: 0 1px 0 rgba(0, 0, 0, 0.03);
        }

        .dglx-student-btn:hover {
          transform: translateY(-2px) scale(1.06);
          background: #dce6fb;
          box-shadow: 0 12px 22px rgba(80, 126, 247, 0.14);
        }

        .dglx-student-viewport {
          overflow: hidden;
          width: 100%;
        }

        .dglx-student-track {
          display: flex;
          gap: 24px;
          transition: transform 650ms cubic-bezier(0.22, 1, 0.36, 1);
          will-change: transform;
        }

        .dglx-student-slide {
          flex: 0 0 calc((100% - 24px) / 2);
          min-width: 0;
        }

        .dglx-student-card {
          height: 100%;
          background: #ffffff;
          border: 1px solid #ebebeb;
          border-radius: 8px;
          padding: 28px 24px 20px;
          box-shadow: 0 8px 18px rgba(20, 20, 20, 0.03);
          transition: transform 220ms ease, box-shadow 220ms ease, border-color 220ms ease;
          position: relative;
          overflow: hidden;
        }

        .dglx-student-card::before {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(80, 126, 247, 0.03), transparent 42%);
          opacity: 0;
          transition: opacity 220ms ease;
          pointer-events: none;
        }

        .dglx-student-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 18px 36px rgba(20, 20, 20, 0.08);
          border-color: rgba(80, 126, 247, 0.25);
        }

        .dglx-student-card:hover::before {
          opacity: 1;
        }

        .dglx-student-quote {
          margin: 0;
          color: #6c6c6c;
          font-size: 16px;
          line-height: 1.62;
          font-style: italic;
          font-weight: 300;
          letter-spacing: 0.1px;
        }

        .dglx-student-footer {
          margin-top: 34px;
        }

        .dglx-student-name {
          margin: 0;
          color: #191919;
          font-size: 15px;
          font-weight: 500;
          line-height: 1.2;
        }

        .dglx-student-role {
          margin: 6px 0 0;
          color: #6d6d6d;
          font-size: 13px;
          font-weight: 300;
          line-height: 1.3;
        }

        .dglx-student-dots {
          display: flex;
          justify-content: center;
          gap: 8px;
          margin-top: 18px;
        }

        .dglx-student-dot {
          width: 8px;
          height: 8px;
          border-radius: 999px;
          border: 0;
          background: rgba(80, 126, 247, 0.25);
          cursor: pointer;
          transition: width 180ms ease, transform 180ms ease, background 180ms ease;
        }

        .dglx-student-dot[data-active="true"] {
          width: 26px;
          background: #507ef7;
        }

        .dglx-student-dot:hover {
          transform: scale(1.2);
        }

        .dglx-student-track[data-paused="true"] {
          transition-duration: 220ms;
        }

        @media (max-width: 900px) {
          .dglx-student-slide {
            flex: 0 0 100%;
          }

          .dglx-student-track {
            gap: 16px;
          }
        }

        @media (max-width: 640px) {
          .dglx-student-wrap {
            width: min(100%, calc(100% - 20px));
            padding: 10px 0 18px;
          }

          .dglx-student-head {
            align-items: flex-start;
            margin-bottom: 16px;
          }

          .dglx-student-btn {
            width: 34px;
            height: 34px;
          }

          .dglx-student-card {
            padding: 22px 18px 18px;
          }

          .dglx-student-quote {
            font-size: 14px;
            line-height: 1.7;
          }

          .dglx-student-name {
            font-size: 14px;
          }

          .dglx-student-role {
            font-size: 12px;
          }
        }
      `}</style>

      <div className="dglx-student-wrap">
        <div className="dglx-student-head">
          <div className="dglx-student-titlebox">
            <h2 className="dglx-student-title">What our Student Says?</h2>
          </div>

          <div className="dglx-student-nav">
            <button className="dglx-student-btn" onClick={goPrev} aria-label="Previous testimonial">
              <ChevronLeft size={22} strokeWidth={1.8} />
            </button>
            <button className="dglx-student-btn" onClick={goNext} aria-label="Next testimonial">
              <ChevronRight size={22} strokeWidth={1.8} />
            </button>
          </div>
        </div>

        <div
          className="dglx-student-viewport"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div
            className="dglx-student-track"
            data-paused={isHovered ? "true" : "false"}
            style={{
              transform: `translateX(calc(-${index * (100 / 2)}% - ${index * 12}px))`,
            }}
          >
            {items.map((item) => (
              <div className="dglx-student-slide" key={item.id}>
                <article className="dglx-student-card">
                  <p className="dglx-student-quote">{item.quote}</p>

                  <div className="dglx-student-footer">
                    <h3 className="dglx-student-name">{item.name}</h3>
                    <p className="dglx-student-role">{item.role}</p>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        <div className="dglx-student-dots" aria-label="Testimonial pagination">
          {items.map((item, i) => (
            <button
              key={item.id ?? i}
              className="dglx-student-dot"
              data-active={i === index}
              onClick={() => setIndex(i)}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
