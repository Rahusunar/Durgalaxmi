import React, { useEffect, useState } from "react";
import cardImg from "../../assets/images/card.png";
import { Link } from "lucide-react";

const slidesData = [
  {
    id: 1,
    title: "Primary Level",
    desc: "We nurture knowledgeable, skilled, and value-driven learners.",
    img: cardImg,
  },
  {
    id: 2,
    title: "Lower Secondary Level",
    desc: "We nurture knowledgeable, skilled, and value-driven learners.",
    img: cardImg,
  },
  {
    id: 3,
    title: "Higher Secondary Level",
    desc: "We nurture knowledgeable, skilled, and value-driven learners.",
    img: cardImg,
  }
];

export default function AcademicCarousel() {
  const [current, setCurrent] = useState(0);
  const [slidesToShow, setSlidesToShow] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) setSlidesToShow(1);
      else if (window.innerWidth < 1024) setSlidesToShow(2);
      else setSlidesToShow(3);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const prev = () =>
    setCurrent((c) => Math.max(0, c - 1));

  const next = () =>
    setCurrent((c) =>
      Math.min(c + 1, slidesData.length - slidesToShow)
    );

  const percentShift = (current * 100) / slidesToShow;

  return (
    <>
      <section className="academic-carousel">
        <div className="container">
          <div className="ac-head">
            <h2>Academic Programs</h2>
            <p>
              Our academics emphasize quality education, moral values, and
              continuous growth, guiding students from their early years through
              secondary schooling.
            </p>
          </div>

          <div className="slider-wrap">
            <button
              className="nav-btn"
              onClick={prev}
              disabled={current === 0}
            >
              &#10094;
            </button>

            <div className="slider">
              <div
                className="track"
                style={{
                  transform: `translateX(-${percentShift}%)`,
                }}
              >
                {slidesData.map((slide) => (
                  <div
                    className="slide"
                    key={slide.id}
                    style={{
                      flex: `0 0 calc(100% / ${slidesToShow})`,
                    }}
                  >
                  <a href="Academics/AcademicsProgram">
                    <div className="card">
                      <img src={slide.img} alt="" />
                      <div className="overlay" />
                      <div className="content">
                        <h3>{slide.title}</h3>
                        <p>{slide.desc}</p>
                      </div>
                      <div className="arrow">→</div>
                    </div>
                  </a>
                  </div>
                ))}
              </div>
            </div>

            <button
              className="nav-btn"
              onClick={next}
              disabled={current >= slidesData.length - slidesToShow}
            >
              &#10095;
            </button>
          </div>
        </div>
      </section>

      <style>{`
        .academic-carousel {
          padding: 0px 1.8rem;
          margin-bottom: 2rem;
          font-family: 'Nunito', sans-serif;
        }

        .container {
          max-width: 1500px;
         
          
          
        }

        .ac-head h2 {
          font-size: 44px;
          margin-bottom: 10px;
          padding: 0rem 3.7rem;
          
          font-weight: 700;
          color:#404040;
          font-family: 'Nunito', sans-serif;
        }

        .ac-head p {
          color: #666;
          padding: 0rem 3.7rem;
          line-height: 1.6;
          font-family: 'Nunito', sans-serif;
          font-size: 18px;
          width: 100%;
        }

        .slider-wrap {
          display: flex;
          align-items: center;
          margin-top: 40px;
        }

        .nav-btn {
          width: 45px;
          height: 45px;
          border-radius: 50%;
          border: 1.5px solid #2b6ed4;
          background: white;
          cursor: pointer;
          font-size: 20px;
          margin: 0 15px;
          transition: 0.3s;
        }

        .nav-btn:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }

        .slider {
          overflow: hidden;
          flex: 1;
        }

        .track {
          display: flex;
          gap: 0px;
          transition: transform 0.5s ease;
        }

        .card {
          position: relative;
          height: 400px!important;
          width: 95%;
          border-radius: 14px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0,0,0,0.08);
          transition: 0.4s ease;
        }

        .card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: 0.6s ease;
        }

        .overlay {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 60%;
          background: linear-gradient(to top, rgba(0,0,0,0.7), transparent);
        }

        .content {
          position: absolute;
          bottom: 30px;
          left: 25px;
          right: 25px;
          color: white;
        }

        .content h3 {
          font-size: 24px;
          margin-bottom: 10px;
        }

        .content p {
          font-size: 15px;
          line-height: 1.6;
        }

        .arrow {
          position: absolute;
          bottom: 20px;
          right: 20px;
          background: white;
          width: 35px;
          height: 35px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          transition: 0.3s ease;
        }

        .card:hover {
          transform: translateY(-10px);
        }

        .card:hover img {
          transform: scale(1.1);
        }

        .card:hover .arrow {
          transform: translateY(-5px);
        }

        /* Tablet */
        @media (max-width: 1024px) {
          .ac-head h2 { font-size: 36px; }
          .card { height: 380px; }
        }

        /* Mobile */
        @media (max-width: 640px) {
          .ac-head p { padding: 0rem 0rem; }
          .ac-head h2 { font-size: 28px;padding: 0rem 0rem; }
          .nav-btn { display: none; }
          .card { height: 340px; }
        }
      `}</style>
    </>
  );
}