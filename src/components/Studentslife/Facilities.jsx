import React from "react";
import { motion } from "framer-motion";
import Navbar from "../Home/Navbar";
import Footer from "../Home/Footer";
import "../Studentslife/css/community.css"
const facilities = [
  {
    title: "Smart Classrooms",
    desc: "Interactive digital learning environment ",
    img: "https://picsum.photos/seed/smartclass/900/600",
  },
  {
    title: "Science Laboratories",
    desc: "Fully equipped Physics, Chemistry, and Biology labs",
    img: "https://picsum.photos/seed/science-lab/900/600",
  },
  {
    title: "Computer Lab",
    desc: "High-speed computers with internet access",
    img: "https://picsum.photos/seed/computer-lab/900/600",
  },
  {
    title: "Library",
    desc: "Quiet lorem32 reading space with academic and reference materials",
    img: "https://picsum.photos/seed/library/900/600",
  },
  {
    title: "Sports Ground",
    desc: "Outdoor facilities for football, athletics, and training",
    img: "https://picsum.photos/seed/sports-ground/900/600",
  },
  {
    title: "Transportation",
    desc: "Safe and reliable school bus service",
    img: "https://picsum.photos/seed/school-bus/900/600",
  },
];

const featured = [
  {
    title: "Science Laboratories",
    img: "https://picsum.photos/seed/feature-science/1200/700",
    bullets: [
      "Separate Physics, Chemistry & Biology labs",
      "Hands on experiments",
      "Safety equipment and supervision",
    ],
    reverse: false,
    accent: true,
  },
  {
    title: "Sports Ground",
    img: "https://picsum.photos/seed/feature-sports/1200/700",
    bullets: [
      "Training area for football, athletics, and outdoor sports",
      "Volleyball court",
      "Top water available",
    ],
    reverse: true,
    accent: false,
  },
  {
    title: "Library",
    img: "https://picsum.photos/seed/feature-library/1200/700",
    bullets: [
      "Extensive collection of books and reference material",
      "Quiet study zones for students",
      "Regularly updated academic and exam-oriented resources",
    ],
    reverse: false,
    accent: true,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

function FacilitiesShowcase() {
  return (
    <>
    <Navbar/>

      <div className="Community-header">
                <h4>Student Life &gt; Community Engagement </h4>
      </div>
    <div className="facilitiesPage">
      <style>{`
        .facilitiesPage {
         
          width: 100%;
          background: #ffffff;
          color: #1f2937;
          font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        }

        .facilitiesPage * {
          box-sizing: border-box;
        }

        .facilitiesPage .pageWrap {
          width: min(1120px, calc(100% - 32px));
          margin: 0 auto;
          padding: 22px 0 56px;
        }

        .facilitiesPage .sectionTitle {
          font-size: clamp(2rem, 3vw, 2.75rem);
          font-weight: 700;
          line-height: 1.05;
          letter-spacing: -0.03em;
          margin: 0;
          color: #1d4ed8;
        }

        .facilitiesPage .sectionTitle span {
          color: #0f172a;
        }

        .facilitiesPage .subtitle {
          margin: 8px 0 0;
          color: #6b7280;
          font-size: 0.98rem;
        }

        .facilitiesPage .underline {
          width: 92px;
          height: 4px;
          border-radius: 999px;
          margin-top: 10px;
          background: linear-gradient(90deg, #1d4ed8, #60a5fa);
          box-shadow: 0 8px 24px rgba(29, 78, 216, 0.25);
        }

        .facilitiesPage .grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 22px;
          margin-top: 24px;
        }

        .facilitiesPage .card {
          border: 1px solid rgba(148, 163, 184, 0.25);
          
          border-radius: 18px;
          overflow: hidden;
          background: #fff;
          box-shadow: 0 8px 22px rgba(15, 23, 42, 0.06);
          transition: transform 220ms ease, box-shadow 220ms ease, border-color 220ms ease;
          will-change: transform;
          height: 365px;
          
        }

        .facilitiesPage .card:hover {
          transform: translateY(-8px) scale(1.01);
          box-shadow: 0 18px 36px rgba(15, 23, 42, 0.12);
          border-color: rgba(29, 78, 216, 0.2);
        }

        .facilitiesPage .imageWrap {
          position: relative;
          height: 65%;
          overflow: hidden;
          background: #e5e7eb;
        }

        .facilitiesPage .imageWrap::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(15, 23, 42, 0) 35%, rgba(15, 23, 42, 0.22) 100%);
          pointer-events: none;
        }

        .facilitiesPage .card img,
        .facilitiesPage .featureImg {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transform: scale(1.02);
          transition: transform 500ms ease, filter 500ms ease;
        }

        .facilitiesPage .card:hover img,
        .facilitiesPage .feature:hover .featureImg {
          transform: scale(1.08);
          filter: saturate(1.08) contrast(1.02);
        }

        .facilitiesPage .cardBody {
          padding: 2rem 1.5rem;
        }

        .facilitiesPage .cardTitle {
          margin: 0;
          font-size: 1rem;
          font-weight: 700;
          color: #0f172a;
        }

        .facilitiesPage .cardDesc {
          margin: 7px 0 0;
          font-size: 0.86rem;
          line-height: 1.45;
          color: #6b7280;
        }

        .facilitiesPage .featuredHeading {
          font-size: clamp(1.55rem, 2vw, 2.1rem);
          font-weight: 700;
          margin: 48px 0 0;
          color: #0f172a;
          letter-spacing: -0.02em;
        }

        .facilitiesPage .featuredHeading span {
          color: #1d4ed8;
        }

        .facilitiesPage .featureList {
          margin-top: 18px;
          display: grid;
          gap: 18px;
        }

        .facilitiesPage .feature {
          display: grid;
          grid-template-columns: 1.1fr 1.4fr;
          align-items: stretch;
          min-height: 182px;
          border-radius: 18px;
          overflow: hidden;
          box-shadow: 0 10px 28px rgba(15, 23, 42, 0.08);
          border: 1px solid rgba(148, 163, 184, 0.18);
          background: #fff;
          transition: transform 220ms ease, box-shadow 220ms ease;
        }

        .facilitiesPage .feature:hover {
          transform: translateY(-4px);
          box-shadow: 0 18px 36px rgba(15, 23, 42, 0.14);
        }

        .facilitiesPage .feature.reverse {
          grid-template-columns: 1.4fr 1.1fr;
        }

        .facilitiesPage .featureMedia {
          position: relative;
          min-height: 182px;
          overflow: hidden;
          background: #dbeafe;
        }

        .facilitiesPage .featureMedia::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, rgba(15, 23, 42, 0.08), rgba(15, 23, 42, 0));
          pointer-events: none;
        }

        .facilitiesPage .feature.reverse .featureMedia::after {
          background: linear-gradient(270deg, rgba(15, 23, 42, 0.08), rgba(15, 23, 42, 0));
        }

        .facilitiesPage .featureContent {
          padding: 24px 24px 20px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 12px;
          background: linear-gradient(135deg, #ffffff 0%, #f8fbff 100%);
        }

        .facilitiesPage .feature.accent .featureContent {
          background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 55%, #2563eb 100%);
          color: #fff;
        }

        .facilitiesPage .featureTitle {
          margin: 0;
          font-size: 1.18rem;
          font-weight: 800;
          letter-spacing: -0.02em;
        }

        .facilitiesPage .feature.accent .featureTitle {
          color: #fff;
        }

        .facilitiesPage .bullets {
          margin: 0;
          padding-left: 18px;
          display: grid;
          gap: 8px;
        }

        .facilitiesPage .bullets li {
          font-size: 0.94rem;
          line-height: 1.5;
          color: #475569;
        }

        .facilitiesPage .feature.accent .bullets li {
          color: rgba(255, 255, 255, 0.95);
        }

        .facilitiesPage .featureDot {
          width: 10px;
          height: 10px;
          border-radius: 999px;
          background: #fff;
          box-shadow: 0 0 0 6px rgba(255, 255, 255, 0.18);
          margin-bottom: 10px;
        }

        .facilitiesPage .feature.accent .featureDot {
          background: #dbeafe;
          box-shadow: 0 0 0 6px rgba(255, 255, 255, 0.12);
        }

        .facilitiesPage .tag {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #2563eb;
          margin-bottom: 8px;
        }

        .facilitiesPage .feature.accent .tag {
          color: rgba(255, 255, 255, 0.9);
        }

        @media (max-width: 980px) {
          .facilitiesPage .grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .facilitiesPage .feature,
          .facilitiesPage .feature.reverse {
            grid-template-columns: 1fr;
          }

          .facilitiesPage .featureMedia,
          .facilitiesPage .featureContent {
            min-height: auto;
          }
        }

        @media (max-width: 640px) {
          .facilitiesPage .pageWrap {
            width: min(100% - 20px, 1120px);
            padding-top: 16px;
            padding-bottom: 40px;
          }

          .facilitiesPage .grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }

          .facilitiesPage .cardBody,
          .facilitiesPage .featureContent {
            padding: 16px;
          }

          .facilitiesPage .imageWrap {
            height: 190px;
          }
        }
      `}</style>
     
   

      <div className="pageWrap">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h2 className="sectionTitle">
            <span>Our</span> Facilities
          </h2>
          <p className="subtitle">Designed to support learning, safety, and holistic development.</p>
          <div className="underline" />
        </motion.div>

        <motion.div
          className="grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          {facilities.map((item) => (
            <motion.article key={item.title} className="card" variants={itemVariants} whileHover={{ y: -8 }}>
              <div className="imageWrap">
                <img src={item.img} alt={item.title} loading="lazy" />
              </div>
              <div className="cardBody">
                <h3 className="cardTitle">{item.title}</h3>
                <p className="cardDesc">{item.desc}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>

        <motion.h3
          className="featuredHeading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          Featured <span>Facilities</span>
        </motion.h3>

        <div className="featureList">
          {featured.map((item, index) => (
            <motion.section
              key={item.title}
              className={`feature ${item.reverse ? "reverse" : ""} ${item.accent ? "accent" : ""}`}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: index * 0.08 }}
              whileHover={{ scale: 1.01 }}
            >
              {!item.reverse && (
                <div className="featureMedia">
                  <img className="featureImg" src={item.img} alt={item.title} loading="lazy" />
                </div>
              )}

              <div className="featureContent">
                <div className="tag">
                  <span className="featureDot" />
                  Highlight
                </div>
                <h4 className="featureTitle">{item.title}</h4>
                <ul className="bullets">
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>

              {item.reverse && (
                <div className="featureMedia">
                  <img className="featureImg" src={item.img} alt={item.title} loading="lazy" />
                </div>
              )}
            </motion.section>
          ))}
        </div>
      </div>
    </div>
    <Footer/>
    </>
    
  );
}

export default FacilitiesShowcase;
