// // GalleryExact.jsx
// import React, { useEffect, useRef } from "react";

// /**
//  * GalleryExact - single-file React component that closely matches the provided screenshot.
//  *
//  * Usage: import GalleryExact from "./GalleryExact"; then <GalleryExact />
//  *
//  * Notes:
//  * - Replace the images.* URLs with your images (public folder or hosted URLs) for exact photo content.
//  * - All styles are injected into the document head so this is truly single-file.
//  */

// export default function GalleryExact() {
//   // Replace these sample images with your actual images (URLs or local public folder paths)
//   const images = {
//     left:
//       "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=1600&q=80&auto=format&fit=crop",
//     topLeft:
//       "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=1600&q=80&auto=format&fit=crop",
//     topRight:
//       "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=1000&q=80&auto=format&fit=crop",
//     bottomRight:
//       "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=1000&q=80&auto=format&fit=crop",
//   };

//   // --- inject CSS ---
//   useEffect(() => {
//     const css = `
// /* --- GalleryExact component styles --- */
// :root{
//   --cyan: #83A6CE;      /* blue accent */
//   --yellow: #F8EBA5;    /* marker / arrow bg */
//   --muted: #6b7280;
//   --card-shadow: rgba(18,25,40,0.08);
//   --bg: #ffffff;
// }

// *{box-sizing:border-box}
// .gallery-wrap{
//   max-width: 1100px;
//   margin: 48px auto;
//   padding: 32px;
//   background: var(--bg);
//   position: relative;
//   /* thin cyan frame like screenshot top/left accents */
//   outline: 2px solid rgba(131,166,206,0.06);
//   border-radius: 8px;
// }

// /* Header area */
// .header {
//   display:flex;
//   gap:14px;
//   align-items:flex-start;
//   margin-bottom: 18px;
// }
// .marker {
//   width:6px;
//   height:28px;
//   border-radius:3px;
//   background: linear-gradient(180deg, var(--yellow), #f5e9b0);
//   margin-top:4px;
// }
// .label-col {
//   display:flex;
//   flex-direction:column;
// }
// .small-label {
//   color: var(--cyan);
//   font-weight:700;
//   font-size:12px;
//   letter-spacing:2px;
//   text-transform:uppercase;
//   margin-bottom:8px;
// }
// .title {
//   font-family: "Poppins", "Inter", system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
//   font-size:30px;
//   font-weight:700;
//   color:#222;
//   margin:0;
//   line-height:1.06;
// }
// .subtitle {
//   color: var(--muted);
//   margin-top:8px;
//   font-size:14px;
// }

// /* Grid layout: left big, right stacked */
// .grid {
//   display:grid;
//   grid-template-columns: 1.15fr 0.85fr; /* ~57% / 43% */
//   gap: 22px;
//   align-items:start;
// }

// /* shared card styles */
// .card, .small-card, .bottom-card {
//   position:relative;
//   overflow:hidden;
//   background:#f7f9fb;
//   border-radius: 20px;
//   box-shadow: 0 10px 28px var(--card-shadow);
//   transition: transform 420ms cubic-bezier(.2,.9,.3,1), box-shadow 420ms;
//   will-change: transform;
// }
// .card img, .small-card img, .bottom-card img {
//   display:block;
//   width:100%;
//   height:100%;
//   object-fit: cover;
//   transition: transform 600ms cubic-bezier(.2,.9,.3,1);
// }

// /* Left big card specifics */
// .left-card {
//   min-height: 420px;
//   border-radius: 32px;
// }

// /* Right column specifics */
// .right-column {
//   display:flex;
//   flex-direction:column;
//   gap:18px;
// }
// .top-row {
//   display:grid;
//   grid-template-columns: 1fr 1fr;
//   gap:18px;
// }
// .small-card {
//   min-height: 130px;
//   border-radius: 18px;
// }
// .bottom-card {
//   min-height: 240px;
//   border-radius: 22px;
// }

// /* hover lift + zoom */
// .card:hover, .small-card:hover, .bottom-card:hover {
//   transform: translateY(-8px) scale(1.01);
//   box-shadow: 0 20px 46px rgba(18,25,40,0.14);
// }
// .card:hover img, .small-card:hover img, .bottom-card:hover img {
//   transform: scale(1.06) rotate(-0.25deg);
// }

// /* View Full Gallery link */
// .view-row {
//   margin-top: 22px;
// }
// .view-link {
//   display:inline-flex;
//   align-items:center;
//   gap:12px;
//   text-decoration:none;
//   color: var(--cyan);
//   font-weight:700;
//   font-size:15px;
// }
// .view-btn {
//   width:38px;
//   height:38px;
//   display:inline-grid;
//   place-items:center;
//   border-radius:999px;
//   background: linear-gradient(180deg, rgba(248,235,165,0.98), rgba(248,235,165,0.9));
//   box-shadow: 0 8px 24px rgba(131,166,206,0.12);
//   transform: translateZ(0);
//   transition: transform 220ms ease;
//   border: 1px solid rgba(0,0,0,0.03);
// }
// .view-link:hover .view-btn { transform: translateX(6px); }

// /* subtle responsive */
// @media (max-width: 920px){
//   .grid { grid-template-columns: 1fr; }
//   .left-card { min-height: 320px; border-radius: 20px; }
//   .bottom-card { min-height: 180px; }
//   .small-card { min-height: 110px; }
//   .title { font-size:26px; }
// }

// /* keyboard focus visible */
// .card:focus, .small-card:focus, .bottom-card:focus {
//   outline: 3px solid rgba(131,166,206,0.14);
//   outline-offset: 6px;
// }

// /* custom trailing cursor */
// .cursor {
//   position: fixed;
//   width: 18px;
//   height: 18px;
//   left: 0;
//   top: 0;
//   border-radius: 50%;
//   pointer-events: none;
//   z-index: 9999;
//   background: rgba(27,111,229,0.9);
//   box-shadow: 0 8px 20px rgba(27,111,229,0.12);
//   transform: translate(-50%, -50%) scale(1);
//   transition: width 180ms ease, height 180ms ease, background 180ms ease, transform 180ms ease, opacity 200ms;
//   will-change: transform, width, height;
//   opacity: 0;
// }
// .cursor.hover {
//   background: var(--yellow);
//   width: 34px;
//   height: 34px;
//   transform: translate(-50%, -50%) scale(1.03);
//   box-shadow: 0 12px 34px rgba(248,235,165,0.16);
// }
// `;
//     const style = document.createElement("style");
//     style.setAttribute("data-gallery-exact", "true");
//     style.appendChild(document.createTextNode(css));
//     document.head.appendChild(style);

//     return () => {
//       document.head.removeChild(style);
//     };
//   }, []);

//   // --- custom cursor (trailing) ---
//   const cursorRef = useRef(null);
//   useEffect(() => {
//     const c = cursorRef.current;
//     if (!c) return;
//     let raf = 0;
//     let mouseX = window.innerWidth / 2;
//     let mouseY = window.innerHeight / 2;
//     let posX = mouseX;
//     let posY = mouseY;
//     const lerp = (a, b, n) => (1 - n) * a + n * b;

//     function onMove(e) {
//       mouseX = e.clientX;
//       mouseY = e.clientY;
//       c.style.opacity = "1";
//     }
//     function onLeave() {
//       c.style.opacity = "0";
//     }

//     // hover targets
//     function onEnter() { c.classList.add("hover"); }
//     function onLeaveHover() { c.classList.remove("hover"); }

//     const hoverEls = [];

//     const addHoverTargets = () => {
//       const targets = document.querySelectorAll(".left-card, .small-card, .bottom-card, .view-link");
//       targets.forEach((t) => {
//         t.addEventListener("mouseenter", onEnter);
//         t.addEventListener("mouseleave", onLeaveHover);
//         hoverEls.push(t);
//       });
//     };

//     addHoverTargets();
//     window.addEventListener("mousemove", onMove);
//     window.addEventListener("mouseleave", onLeave);

//     function loop() {
//       posX = lerp(posX, mouseX, 0.16);
//       posY = lerp(posY, mouseY, 0.16);
//       c.style.transform = `translate(${posX}px, ${posY}px) translate(-50%, -50%)`;
//       raf = requestAnimationFrame(loop);
//     }
//     raf = requestAnimationFrame(loop);

//     // hide on keyboard navigation
//     function onKey(e) {
//       if (e.key === "Tab") c.style.display = "none";
//     }
//     function onAnyMouse() { c.style.display = "block"; }
//     window.addEventListener("keydown", onKey);
//     window.addEventListener("mousemove", onAnyMouse);

//     return () => {
//       cancelAnimationFrame(raf);
//       window.removeEventListener("mousemove", onMove);
//       window.removeEventListener("mouseleave", onLeave);
//       hoverEls.forEach((t) => {
//         t.removeEventListener("mouseenter", onEnter);
//         t.removeEventListener("mouseleave", onLeaveHover);
//       });
//       window.removeEventListener("keydown", onKey);
//       window.removeEventListener("mousemove", onAnyMouse);
//     };
//   }, []);

//   return (
//     <div className="gallery-wrap" role="region" aria-label="Gallery section">
//       <div className="header">
//         <div className="marker" aria-hidden="true" />
//         <div className="label-col">
//           <div className="small-label">GALLERY</div>
//           <h2 className="title">Captured Moments Last Forever</h2>
//           <div className="subtitle">A few highlights from our events</div>
//         </div>
//       </div>

//       <div className="grid" role="list">
//         {/* LEFT big */}
//         <div
//           className="card left-card"
//           role="listitem"
//           tabIndex={0}
//           aria-label="left large gallery photo"
//         >
//           <img src={images.left} alt="Left large" />
//         </div>

//         {/* RIGHT column */}
//         <div className="right-column" aria-hidden={false}>
//           <div className="top-row" role="group" aria-label="top two photos">
//             <div
//               className="small-card"
//               tabIndex={0}
//               role="listitem"
//               aria-label="top left small photo"
//             >
//               <img src={images.topLeft} alt="Top left" />
//             </div>
//             <div
//               className="small-card"
//               tabIndex={0}
//               role="listitem"
//               aria-label="top right small photo"
//             >
//               <img src={images.topRight} alt="Top right" />
//             </div>
//           </div>

//           <div
//             className="bottom-card"
//             tabIndex={0}
//             role="listitem"
//             aria-label="bottom large right photo"
//           >
//             <img src={images.bottomRight} alt="Bottom right" />
//           </div>
//         </div>
//       </div>

//       <div className="view-row">
//         <a href="#full-gallery" className="view-link" aria-label="View Full Gallery">
//           <span>View Full Gallery</span>
//           <span className="view-btn" aria-hidden="true">
//             {/* small arrow to match screenshot */}
//             <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
//               <path d="M5 12h14" stroke="#2b2b2b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
//               <path d="M12 5l7 7-7 7" stroke="#2b2b2b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
//             </svg>
//           </span>
//         </a>
//       </div>

//       {/* custom cursor element */}
//       <div ref={cursorRef} className="cursor" aria-hidden="true" />
//     </div>
//   );
// }



import React, { useEffect, useRef } from "react";
import "../Style/HomePage/Gallery.css";

/**
 * GalleryExact - React component with an internal-only custom cursor.
 * Usage: import GalleryExact from "./GalleryExact"; then <GalleryExact />
 *
 * Notes:
 * - Replace the sample image URLs in `images` with your own.
 * - CSS is in GalleryExact.css
 */

export default function GalleryExact() {
  const images = {
    left:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=1600&q=80&auto=format&fit=crop",
    topLeft:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=1600&q=80&auto=format&fit=crop",
    topRight:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=1000&q=80&auto=format&fit=crop",
    bottomRight:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=1000&q=80&auto=format&fit=crop",
  };

  const cursorRef = useRef(null);
  const wrapRef = useRef(null);

// useEffect(() => {
//   const cursor = cursorRef.current;
//   const wrap = wrapRef.current;
//   if (!cursor || !wrap) return;

//   let raf;
//   let mouseX = 0;
//   let mouseY = 0;
//   let posX = 0;
//   let posY = 0;

//   const lerp = (a, b, n) => (1 - n) * a + n * b;

//   function onMove(e) {
//     const rect = wrap.getBoundingClientRect();

//     // correct relative position
//     mouseX = e.clientX - rect.left;
//     mouseY = e.clientY - rect.top;

//     cursor.style.opacity = "1";
//   }

//   function onEnter() {
//     cursor.style.opacity = "1";
//   }

//   function onLeave() {
//     cursor.style.opacity = "0";
//   }

//   function loop() {
//     posX = lerp(posX, mouseX, 0.15);
//     posY = lerp(posY, mouseY, 0.15);

//     cursor.style.left = posX + "px";
//     cursor.style.top = posY + "px";

//     raf = requestAnimationFrame(loop);
//   }

//   wrap.addEventListener("mousemove", onMove);
//   wrap.addEventListener("mouseenter", onEnter);
//   wrap.addEventListener("mouseleave", onLeave);

//   raf = requestAnimationFrame(loop);

//   return () => {
//     cancelAnimationFrame(raf);
//     wrap.removeEventListener("mousemove", onMove);
//     wrap.removeEventListener("mouseenter", onEnter);
//     wrap.removeEventListener("mouseleave", onLeave);
//   };
// }, []);


  useEffect(() => {
  const cursor = cursorRef.current;
  const wrap = wrapRef.current;
  if (!cursor || !wrap) return;

  let raf;
  let mouseX = 0;
  let mouseY = 0;
  let posX = 0;
  let posY = 0;

  const lerp = (a, b, n) => (1 - n) * a + n * b;

  function onMove(e) {
    const rect = wrap.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
    cursor.style.opacity = "1";
    cursor.style.display = "block";
  }

  function onEnter() {
    cursor.style.opacity = "1";
    cursor.style.display = "block";
  }

  function onLeave() {
    cursor.style.opacity = "0";
  }

  // named handlers for hover on cards
  function handleCardEnter() {
    cursor.classList.add("hover");
  }
  function handleCardLeave() {
    cursor.classList.remove("hover");
  }
  function handleCardFocus() {
    cursor.classList.add("hover");
  }
  function handleCardBlur() {
    cursor.classList.remove("hover");
  }

  // attach hover/focus listeners to cards inside wrap
  const cards = Array.from(wrap.querySelectorAll(".card, .small-card, .bottom-card"));
  cards.forEach((card) => {
    card.addEventListener("mouseenter", handleCardEnter);
    card.addEventListener("mouseleave", handleCardLeave);
    card.addEventListener("focus", handleCardFocus);   // keyboard
    card.addEventListener("blur", handleCardBlur);     // keyboard
  });

  function loop() {
    posX = lerp(posX, mouseX, 0.15);
    posY = lerp(posY, mouseY, 0.15);

    // use left/top (we keep transform for centering in CSS)
    cursor.style.left = posX + "px";
    cursor.style.top = posY + "px";

    raf = requestAnimationFrame(loop);
  }

  wrap.addEventListener("mousemove", onMove);
  wrap.addEventListener("mouseenter", onEnter);
  wrap.addEventListener("mouseleave", onLeave);

  // hide cursor when tabbing away - keep keyboard accessible
  function onKeyDown(e) {
    if (e.key === "Tab") cursor.style.display = "none";
  }
  function onAnyMouse() {
    cursor.style.display = "block";
  }
  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("mousemove", onAnyMouse);

  raf = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(raf);
    wrap.removeEventListener("mousemove", onMove);
    wrap.removeEventListener("mouseenter", onEnter);
    wrap.removeEventListener("mouseleave", onLeave);
    window.removeEventListener("keydown", onKeyDown);
    window.removeEventListener("mousemove", onAnyMouse);

    // cleanup card listeners
    cards.forEach((card) => {
      card.removeEventListener("mouseenter", handleCardEnter);
      card.removeEventListener("mouseleave", handleCardLeave);
      card.removeEventListener("focus", handleCardFocus);
      card.removeEventListener("blur", handleCardBlur);
    });
  };
}, []);
  return (
    <div ref={wrapRef} className="gallery-wrap" role="region" aria-label="Gallery section">
      <div className="header">
        <div className="marker" aria-hidden="true" />
        <div className="label-col">
          <div className="small-label">GALLERY</div>
          <h2 className="title">Captured Moments Last Forever</h2>
          <div className="subtitle">A few highlights from our events</div>
        </div>
      </div>

      <div className="grid" role="list">
        {/* LEFT big */}
        <div className="card left-card" role="listitem" tabIndex={0} aria-label="left large gallery photo">
          <img src={images.left} alt="Left large" />
        </div>

        {/* RIGHT column */}
        <div className="right-column" aria-hidden={false}>
          <div className="top-row" role="group" aria-label="top two photos">
            <div className="small-card" tabIndex={0} role="listitem" aria-label="top left small photo">
              <img src={images.topLeft} alt="Top left" />
            </div>
            <div className="small-card" tabIndex={0} role="listitem" aria-label="top right small photo">
              <img src={images.topRight} alt="Top right" />
            </div>
          </div>

          <div className="bottom-card" tabIndex={0} role="listitem" aria-label="bottom large right photo">
            <img src={images.bottomRight} alt="Bottom right" />
          </div>
        </div>
      </div>

      <div className="view-row">
        <a href="#full-gallery" className="view-link" aria-label="View Full Gallery">
          <span>View Full Gallery</span>
          <span className="view-btn" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12h14" stroke="#2b2b2b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M12 5l7 7-7 7" stroke="#2b2b2b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </a>
      </div>

      {/* cursor element (gallery-local absolute) */}
      <div ref={cursorRef} className="cursor" aria-hidden="true" />
    </div>
  );
}