// import React from 'react'
// import "../Style/HomePage/achiver.css"
// function Achivers() {
//   return (
//    <>
//   <div className="Achivers-section">
// <h2> SUCCESS STORIES</h2>
// <h1>High <span>Achivers.</span></h1>

// <div className="achiver-cards">
//     <div className="achiver-card">
//         <img src="/src/assets/images/achiver.png" alt="" />
//         <h3>PARAS KHADKA</h3>
//         <p>SEE Outstanding Achiver</p>
//         <h6>4.00 GPA(2081)</h6>
//     </div>
//     <div className="achiver-card">
//         <img src="/src/assets/images/achiver.png" alt="" />
//         <h3>PARAS KHADKA</h3>
//         <p>SEE Outstanding Achiver</p>
//         <h6>4.00 GPA(2081)</h6>
//     </div>
//     <div className="achiver-card">
//         <img src="/src/assets/images/achiver.png" alt="" />
//         <h3>PARAS KHADKA</h3>
//         <p>SEE Outstanding Achiver</p>
//         <h6>4.00 GPA(2081)</h6>
//     </div>
//     <div className="achiver-card">
//         <img src="/src/assets/images/achiver.png" alt="" />
//         <h3>PARAS KHADKA</h3>
//         <p>SEE Outstanding Achiver</p>
//         <h6>4.00 GPA(2081)</h6>
//     </div>
  
// </div>
//     <a className='a' href="">See More {">"}</a>
//   </div>
   
    
//    </>
//   )
// }

// export default Achivers



// import React, { useRef } from "react";
// import "../Style/HomePage/achiver.css"
// import imgs from "../../assets/images/achiver.png"
// /**
//  * SuccessStories
//  * - Responsive, performant component that matches the provided design.
//  * - Desktop: grid of cards (4 across), Tablet/Mobile: horizontal scroll with snap.
//  * - Hover: smooth lift + subtle glow.
//  * - Scroll: smooth snapping and hardware-accelerated transforms for performance.
//  *
//  * Usage:
//  * import SuccessStories from "./SuccessStories";
//  * <SuccessStories />
//  */

// export default function SuccessStories() {
//   const scrollerRef = useRef(null);

//   // Replace these with your real image URLs (preferably optimized / webp).
//   const images = [
//     { src: imgs, name: "PARAS KHADKA", subtitle: "SEE Outstanding Achiever", gpa: "4.00 GPA (2081)" },
//     { src: imgs, name: "PARAS KHADKA", subtitle: "SEE Outstanding Achiever", gpa: "4.00 GPA (2081)" },
//     { src: imgs, name: "PARAS KHADKA", subtitle: "SEE Outstanding Achiever", gpa: "4.00 GPA (2081)" },
//     { src: imgs, name: "PARAS KHADKA", subtitle: "SEE Outstanding Achiever", gpa: "4.00 GPA (2081)" },
//   ];

//   // Optional small helper to smoothly scroll one card width on arrow click (keeps JS minimal)
//   function handleArrowClick(direction = "right") {
//     const el = scrollerRef.current;
//     if (!el) return;
//     const card = el.querySelector(".ss-card");
//     if (!card) return;
//     const gap = parseInt(getComputedStyle(el).gap || 24, 10);
//     const width = card.offsetWidth + gap;
//     const delta = direction === "right" ? width : -width;
//     el.scrollBy({ left: delta, behavior: "smooth" });
//   }

//   return (
//     <section className="success-stories" aria-labelledby="success-stories-title">
//       <div className="ss-container">
//         <p className="ss-small">SUCCESS STORIES</p>
//         <h2 id="success-stories-title" className="ss-heading">
//           <span className="ss-heading-strong">High</span> Achievers.
//         </h2>

//         <div className="ss-cards-wrapper">
//           <button
//             className="ss-scroll-arrow ss-left"
//             aria-label="Scroll left"
//             onClick={() => handleArrowClick("left")}
//           >
//             ‹
//           </button>

//           <div
//             className="ss-cards"
//             ref={scrollerRef}
//             role="list"
//             tabIndex={0}
//             aria-label="Success stories list"
//           >
//             {images.map((it, idx) => (
//               <article key={idx} className="ss-card" role="listitem">
//                 <div className="ss-card-inner">
//                   <figure className="ss-img-wrap" aria-hidden="true">
//                     <img
//                       src={it.src}
//                       alt={`${it.name}`}
//                       className="ss-img"
//                       loading="lazy"
//                     />
//                   </figure>

//                   <div className="ss-info">
//                     <div className="ss-name">{it.name}</div>
//                     <div className="ss-sub">{it.subtitle}</div>
//                     <div className="ss-gpa">{it.gpa}</div>
//                   </div>
//                 </div>
//               </article>
//             ))}
//           </div>

//           <button
//             className="ss-scroll-arrow ss-right"
//             aria-label="Scroll right"
//             onClick={() => handleArrowClick("right")}
//           >
//             ›
//           </button>
//         </div>

//         <div className="ss-see-more">
//           <a href="Achievements/Boardtoppers">
//           <button className="ss-see-more-btn" aria-label="See more success stories">
//             See More <span className="ss-arrow">➜</span>
//           </button>
//           </a>
//         </div>
//       </div>
//     </section>
//   );
// }



import React, { useEffect, useRef, useState } from "react";
import "../Style/HomePage/achiver.css";

export default function SuccessStories({ language = "en" }) {
  const scrollerRef = useRef(null);
  const [data, setData] = useState([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("http://127.0.0.1:8000/api/high-achievers/"); // change API if needed
        const json = await res.json();
        setData(json);
      } catch (err) {
        console.error("Error fetching high achievers:", err);
      }
    }

    fetchData();
  }, []);

  function handleArrowClick(direction = "right") {
    const el = scrollerRef.current;
    if (!el) return;

    const card = el.querySelector(".ss-card");
    if (!card) return;

    const gap = parseInt(getComputedStyle(el).gap || 24, 10);
    const width = card.offsetWidth + gap;
    const delta = direction === "right" ? width : -width;

    el.scrollBy({ left: delta, behavior: "smooth" });
  }

  return (
    <section className="success-stories" aria-labelledby="success-stories-title">
      <div className="ss-container">
        <p className="ss-small">SUCCESS STORIES</p>

        <h2 id="success-stories-title" className="ss-heading">
          <span className="ss-heading-strong">High</span> Achievers.
        </h2>

        <div className="ss-cards-wrapper">
          <button
            className="ss-scroll-arrow ss-left"
            aria-label="Scroll left"
            onClick={() => handleArrowClick("left")}
          >
            ‹
          </button>

          <div
            className="ss-cards"
            ref={scrollerRef}
            role="list"
            tabIndex={0}
            aria-label="Success stories list"
          >
            {data.map((it) => (
              <article key={it.id} className="ss-card" role="listitem">
                <div className="ss-card-inner">
                  <figure className="ss-img-wrap" aria-hidden="true">
                    <img
                      src={it.image}
                      alt={language === "en" ? it.name_en : it.name_ne}
                      className="ss-img"
                      loading="lazy"
                    />
                  </figure>

                  <div className="ss-info">
                    <div className="ss-name">
                      {language === "en" ? it.name_en : it.name_ne}
                    </div>

                    <div className="ss-sub">
                      {language === "en" ? it.title_en : it.title_ne}
                    </div>

                    <div className="ss-gpa">
                      {it.gpa} GPA
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <button
            className="ss-scroll-arrow ss-right"
            aria-label="Scroll right"
            onClick={() => handleArrowClick("right")}
          >
            ›
          </button>
        </div>

        <div className="ss-see-more">
          <a href="/Achievements/Boardtoppers">
            <button className="ss-see-more-btn">
              See More <span className="ss-arrow">➜</span>
            </button>
          </a>
        </div>
      </div>
    </section>
  );
}