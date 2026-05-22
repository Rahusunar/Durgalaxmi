// // PrimaryLevel.jsx
// import React, { useEffect, useRef, useState } from "react";
// import styles from "../Style/Academics/Academic.module.css";
// import heroImg from "../../assets/Academic/Primary.png"; // <-- put your image here (replace path if needed)
// import Navbar from "../Home/Navbar";
// import Footer from "../Home/Footer";
// import Header from "./Header";
// import Sidebar from "../Sidebar";
// const sidebarItems = [
//   "Primary level",
//   "Lower Secondary Level",
//   "Secondary level",
//   "Higher Secondary Level",
// ];

// export default function PrimaryLevel() {
//   const [active, setActive] = useState(0);
//   const rootRef = useRef(null);
//   const [inView, setInView] = useState(false);

//   // simple intersection observer to animate when component scrolls into view
//   useEffect(() => {
//     const el = rootRef.current;
//     if (!el) return;
//     const io = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             setInView(true);
//             io.disconnect();
//           }
//         });
//       },
//       { threshold: 0.15 }
//     );
//     io.observe(el);
//     return () => io.disconnect();
//   }, []);

//   return (
//     <>
//     <Navbar/>
//     <Header/>
//     <section
//       className={`${styles.wrapper} ${inView ? styles.entered : ""}`}
//       ref={rootRef}
//     >
//       <div className={styles.container}>
//         {/* Left column (image + content) */}
//         <div className={styles.left}>
//           <div className={styles.heroWrap}>
//             <img src={heroImg} alt="children reading" className={styles.hero} />
//           </div>

//           <div className={styles.content}>
//             <h2 className={styles.title}>
//               <span className={styles.primary}>Primary</span> <span>Level</span>
//             </h2>

//             <p className={styles.lead}>
//               Our goal is to nurture young learners with strong knowledge,
//               practical skills, and human values. We focus on academic growth
//               while encouraging kindness, responsibility, and social awareness
//               from an early age.
//             </p>

//             <h3 className={styles.subTitle}>Courses Offered</h3>
//             <ul className={styles.list}>
//               <li>English, Nepali, Mathematics</li>
//               <li>General Science & Social Studies</li>
//               <li>Art, Music & Sports</li>
//             </ul>
//           </div>
//         </div>

//         {/* Right column (card/sidebar) */}
//         <aside className={styles.right}>
//   <Sidebar
//     title="About Durgalaxmi"
//     items={sidebarItems}
//     activeIndex={active}
//     onItemClick={(index) => setActive(index)}
//   />
// </aside>
//       </div>
//     </section>
//     <Footer/>
// </>
//   );
// }



// import React, { useEffect, useRef, useState } from "react";
// import styles from "../Style/Academics/Academic.module.css";
// import heroImg from "../../assets/Academic/Primary.png"; // fallback image
// import Navbar from "../Home/Navbar";
// import Footer from "../Home/Footer";
// import Header from "./Header";
// import Sidebar from "../Sidebar";
// import { useTranslation } from "react-i18next";
// export default function PrimaryLevel() {
//   const [academics, setAcademics] = useState([]); // all levels from API
//   const [activeIndex, setActiveIndex] = useState(0); // selected index
//   const rootRef = useRef(null);
//   const [inView, setInView] = useState(false);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const { t,i18n} = useTranslation();
//   // Intersection Observer (unchanged)
//   useEffect(() => {
//     const el = rootRef.current;
//     if (!el) return;
//     const io = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             setInView(true);
//             io.disconnect();
//           }
//         });
//       },
//       { threshold: 0.15 }
//     );
//     io.observe(el);
//     return () => io.disconnect();
//   }, []);

//   // Fetch academics on mount
//   useEffect(() => {
//     // <-- put your real API endpoint here
//     const API_URL = "http://127.0.0.1:8000/Academics/academics/";

//     async function fetchData() {
//       try {
//         setLoading(true);
//         const res = await fetch(API_URL);
//         if (!res.ok) throw new Error(`API responded ${res.status}`);
//         const data = await res.json();
//         // Expecting an array like the example you provided
//         if (!Array.isArray(data)) {
//           throw new Error("Expected an array from API");
//         }
//         setAcademics(data);
//         // try to find "Primary" by title_en, otherwise keep index 0
//         const primaryIndex = data.findIndex(
//           (item) => item.title_en?.toLowerCase() === "primary"
//         );
//         setActiveIndex(primaryIndex >= 0 ? primaryIndex : 0);
//       } catch (err) {
//         console.error("Failed to fetch academics:", err);
//         setError(err.message || "Unknown error");
//       } finally {
//         setLoading(false);
//       }
//     }

//     fetchData();
//   }, []);

//   // Sidebar items as titles (English) — you can switch to title_ne if needed
//   const sidebarItems = academics.map((a) => a.title_en || "Untitled");

//   // selected academic item
//   const selected = academics[activeIndex] || null;

//   return (
//     <>
//       <Navbar />
//       <Header />
//       <section
//         className={`${styles.wrapper} ${inView ? styles.entered : ""}`}
//         ref={rootRef}
//       >
//         <div className={styles.container}>
//           {/* Left column (image + content) */}
//           <div className={styles.left}>
//             <div className={styles.heroWrap}>
//               {/* Use API image if present, otherwise fallback heroImg */}
//               <img
//                 src={selected?.image || heroImg}
//                 alt={selected ? selected.title_en : "children reading"}
//                 className={styles.hero}
//               />
//             </div>

//             <div className={styles.content}>
//               <h2 className={styles.title}>
//                 <span className={styles.primary}>
//                   {/* {selected?.title_en || "Primary"} */}
//                   {i18n.language==='en'?selected?.title_en:selected?.title_ne}
//                 </span>{" "}
//                 <span>{i18n.language==='en'?"Level":"तह"}</span>
//               </h2>

//               {loading ? (
//                 <p className={styles.lead}>Loading...</p>
//               ) : error ? (
//                 <p className={styles.lead}>Error: {error}</p>
//               ) : (
//                 <>
//                   <p className={styles.lead}>
//                    {i18n.language==='en'?selected?.description_en:selected?.description_ne}
//                   </p>

//                   {/* Render all heads and points dynamically */}
//                   {selected?.heads && selected.heads.length > 0 ? (
//                     selected.heads.map((head) => (
//                       <div key={head.id} style={{ marginBottom: 16 }}>
//                         <h3 className={styles.subTitle}>
                          
//                           {i18n==='en'?head.header_en:head.header_ne}
//                         </h3>

//                         {head.points && head.points.length > 0 ? (
//                           <ul className={styles.list}>
//                             {head.points.map((point) => (
//                               <li key={point.id}>
//                                 {/* {point.text_en || point.text_ne || "—"} */}
//                                 {i18n==='en'?point.text_en:point.text_ne}
//                               </li>
//                             ))}
//                           </ul>
//                         ) : (
//                           <p style={{ margin: 0 }}>No points available.</p>
//                         )}
//                       </div>
//                     ))
//                   ) : (
//                     // fallback content if API item has no heads
//                     <>
//                       <h3 className={styles.subTitle}>Courses Offered</h3>
//                       <ul className={styles.list}>
//                         <li>English, Nepali, Mathematics</li>
//                         <li>General Science &amp; Social Studies</li>
//                         <li>Art, Music &amp; Sports</li>
//                       </ul>
//                     </>
//                   )}
//                 </>
//               )}
//             </div>
//           </div>

//           {/* Right column (card/sidebar) */}
//           <aside className={styles.right}>
//             <Sidebar
//               title="Academic Levels"
//               items={sidebarItems}
//               activeIndex={activeIndex}
//               onItemClick={(index) => setActiveIndex(index)}
//             />
//           </aside>
//         </div>
//       </section>
//       <Footer />
//     </>
//   );
// }




import React, { useEffect, useRef, useState } from "react";
import styles from "../Style/Academics/Academic.module.css";
import heroImg from "../../assets/Academic/Primary.png"; // fallback image
import Navbar from "../Home/Navbar";
import Footer from "../Home/Footer";
import Header from "./Header";
import Sidebar from "../Sidebar";
import config from '../../config';
import { useTranslation } from "react-i18next";
import "../Style/about/aboutheader.css"
export default function PrimaryLevel() {
  const [academics, setAcademics] = useState([]); // all levels from API
  const [activeIndex, setActiveIndex] = useState(0); // selected index
  const rootRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { t, i18n } = useTranslation();

  // Intersection Observer (unchanged)
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Fetch academics on mount
  useEffect(() => {
    const API_URL = `${config.BASE_URL}/Academics/academics/`;

    async function fetchData() {
      try {
        setLoading(true);
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error(`API responded ${res.status}`);
        const data = await res.json();
        if (!Array.isArray(data)) {
          throw new Error("Expected an array from API");
        }
        setAcademics(data);
        // try to find "Primary" by title_en, otherwise keep index 0
        const primaryIndex = data.findIndex(
          (item) => item.title_en?.toLowerCase() === "primary"
        );
        setActiveIndex(primaryIndex >= 0 ? primaryIndex : 0);
      } catch (err) {
        console.error("Failed to fetch academics:", err);
        setError(err.message || "Unknown error");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  // Sidebar items now contain both languages (and id)
  const sidebarItems = academics.map((a) => ({
    id: a.id ?? a.pk ?? Math.random().toString(36).slice(2, 9),
    title_en: a.title_en || "Untitled",
    title_ne: a.title_ne || "नाम नभएको",
  }));

  // selected academic item
  const selected = academics[activeIndex] || null;

  return (
    <>
      <Navbar />
      <Header  />
      <section
        className={`${styles.wrapper} ${inView ? styles.entered : ""}`}
        ref={rootRef}
      >
        <div className={styles.container}>
          {/* Left column (image + content) */}
          <div className={styles.left}>
            <div className={styles.heroWrap}>
              {/* Use API image if present, otherwise fallback heroImg */}
              <img
                src={selected?.image || heroImg}
                alt={selected ? selected.title_en : "children reading"}
                className={styles.hero}
              />
            </div>

            <div className={styles.content}>
              <h2 className={styles.title}>
                <span className={styles.primary}>
                  {i18n.language === "en"
                    ? selected?.title_en
                    : selected?.title_ne}
                </span>{" "}
                <span>{i18n.language === "en" ? "Level" : "तह"}</span>
              </h2>

              {loading ? (
                <p className={styles.lead}>Loading...</p>
              ) : error ? (
                <p className={styles.lead}>Error: {error}</p>
              ) : (
                <>
                  <p className={styles.lead}>
                    {i18n.language === "en"
                      ? selected?.description_en
                      : selected?.description_ne}
                  </p>

                  {/* Render all heads and points dynamically */}
                  {selected?.heads && selected.heads.length > 0 ? (
                    selected.heads.map((head) => (
                      <div key={head.id} style={{ marginBottom: 16 }}>
                        <h3 className={styles.subTitle}>
                          {i18n.language === "en"
                            ? head.header_en
                            : head.header_ne}
                        </h3>

                        {head.points && head.points.length > 0 ? (
                          <ul className={styles.list}>
                            {head.points.map((point) => (
                              <li key={point.id}>
                                {i18n.language === "en"
                                  ? point.text_en || "—"
                                  : point.text_ne || "—"}
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p style={{ margin: 0 }}>No points available.</p>
                        )}
                      </div>
                    ))
                  ) : (
                    // fallback content if API item has no heads
                    <>
                      <h3 className={styles.subTitle}>Courses Offered</h3>
                      <ul className={styles.list}>
                        <li>English, Nepali, Mathematics</li>
                        <li>General Science &amp; Social Studies</li>
                        <li>Art, Music &amp; Sports</li>
                      </ul>
                    </>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Right column (card/sidebar) */}
          <aside className={styles.right}>
            <Sidebar
              title_en="Academic Levels"
              title_ne="शैक्षिक स्तरहरू"
              items={sidebarItems}
              activeIndex={activeIndex}
              onItemClick={(index) => setActiveIndex(index)}
            />
          </aside>
        </div>
      </section>
      <Footer />
    </>
  );
}