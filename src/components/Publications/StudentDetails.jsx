
// import React, { useEffect, useRef, useState } from "react";
// import styles from "./NoticeDetail.module.css";
// // Replace the path below with your actual asset location in the project
// import heroImg from "../../assets/Academic/Primary.png"; // <-- update path if needed
// import Footer from "../Home/Footer";
// import Navbar from "../Home/Navbar";

// // Inline small SVG icons (download + preview)
// function IconDownload() {
//   return (
//     <svg width="34" height="34" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//       <path d="M12 3v12" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
//       <path d="M8 11l4 4 4-4" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
//       <path d="M21 21H3" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
//     </svg>
//   );
// }
// function IconPreview(){
//   return (
//     <svg width="34" height="34" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//       <path d="M2 12s4-8 10-8 10 8 10 8-4 8-10 8S2 12 2 12z" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
//       <circle cx="12" cy="12" r="3" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
//     </svg>
//   );
// }

// // Simple Sidebar component (use as a card with a header + list)
// export function Sidebar({ title = "Latest Notices", items = [], activeIndex = 0, onItemClick = () => {} }) {
//   return (
//     <div className={styles.sidebarCard}>
//       <div className={styles.sidebarHeader}>{title}</div>
//       <ul className={styles.sidebarList}>
//         {items.map((it, idx) => (
//           <li
//             key={it.id ?? idx}
//             className={`${styles.sidebarItem} ${idx === activeIndex ? styles.activeItem : ""}`}
//             onClick={() => onItemClick(idx)}
//           >
//             {it.title_en || it}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default function NoticeDetail() {
//   const [academics, setAcademics] = useState([]);
//   const [activeIndex, setActiveIndex] = useState(0);
//   const rootRef = useRef(null);
//   const [inView, setInView] = useState(false);

//   // small fallback content so component renders identical layout without API
//   useEffect(() => {
//     const fallback = [
//       {
//         id: 1,
//         title_en: "Teacher Vacancy Open For Class 9-10 Technical",
//         date: "2 Jan, 2026",
//         description_en:
//           "This article explores how using digital tools in the classroom can improve student learning and engagement. Interactive presentations, online quizzes, and educational videos were used in science classes, helping students understand complex concepts more easily. It provides practical ideas for teachers to combine technology with traditional teaching methods.",
//         image: heroImg,
//       },
//       { id: 2, title_en: "The Tale of King" },
//       { id: 3, title_en: "दुर्गालक्ष्मीका आदित्य मल्ल CEE मा १४४औँ स्थान" },
//       { id: 4, title_en: "दुर्गालक्ष्मी विद्यालय रनिङ शिल्ड प्रतियोगिताको विजेता" },
//     ];
//     setAcademics(fallback);
//   }, []);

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
//       { threshold: 0.12 }
//     );
//     io.observe(el);
//     return () => io.disconnect();
//   }, []);

//   const selected = academics[0] || {};

//   return (
//     <>
//     <Navbar/>
//     <div className={styles.pageWrap} ref={rootRef}>
//       <div className={styles.container}>
//         <div className={styles.left}>
//           <h1 className={styles.heading}>{selected.title_en}</h1>

//           <div className={styles.metaRow}>
//             <div className={styles.dateLabel}>Date: <span className={styles.date}>{selected.date || "-"}</span></div>
//           </div>

//           <h4 className={styles.detailsTitle}>Details:</h4>
//           <p className={styles.detailsText}>{selected.description_en}</p>

//           <div className={styles.buttonsRow}>
//             <button className={styles.downloadBtn}>
//               <span className={styles.iconWrap}><IconDownload /></span>
//               <span className={styles.btnText}>Download</span>
//             </button>

//             <button className={styles.previewBtn}>
//               <span className={styles.iconWrap}><IconPreview /></span>
//               <span className={styles.btnText}>Preview</span>
//             </button>
//           </div>

//         </div>

//         <aside className={styles.right}>
//           <Sidebar
//             title={"Latest Notices"}
//             items={academics}
//             activeIndex={activeIndex}
//             onItemClick={(idx) => setActiveIndex(idx)}
//           />
//         </aside>
//       </div>

     
//     </div>
//     <Footer/>
//     </>
//   );
// }



// // NoticeDetail.jsx
// import React, { useEffect, useRef, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { useTranslation } from "react-i18next";
// import styles from "../NewsAndEvents/NoticeDetail.module.css";
// import heroImg from "../../assets/Academic/Primary.png"; // fallback image
// import Footer from "../Home/Footer";
// import Navbar from "../Home/Navbar";

// /* small inline icons (same as before) */
// function IconDownload() {
//   return (
//     <svg width="34" height="34" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//       <path d="M12 3v12" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
//       <path d="M8 11l4 4 4-4" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
//       <path d="M21 21H3" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
//     </svg>
//   );
// }
// function IconPreview(){
//   return (
//     <svg width="34" height="34" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//       <path d="M2 12s4-8 10-8 10 8 10 8-4 8-10 8S2 12 2 12z" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
//       <circle cx="12" cy="12" r="3" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
//     </svg>
//   );
// }

// /* Sidebar shows titles in current language and notifies parent when clicked */
// export function Sidebar({ title = "Latest Notices", items = [], activeIndex = 0, onItemClick = () => {} }) {
//   const { i18n } = useTranslation();
//   const lang = i18n.language === "en" ? "en" : "ne";

//   return (
//     <div className={styles.sidebarCard}>
//       <div className={styles.sidebarHeader}>{title}</div>
//       <ul className={styles.sidebarList}>
//         {items.map((it, idx) => {
//           const text = lang === "en" ? it.title_en || it.title_ne || "Untitled" : it.title_ne || it.title_en || "नाम नभएको";
//           return (
//             <li
//               key={it.id ?? idx}
//               className={`${styles.sidebarItem} ${idx === activeIndex ? styles.activeItem : ""}`}
//               onClick={() => onItemClick(idx)}
//               role="button"
//               tabIndex={0}
//               onKeyDown={(e) => (e.key === "Enter" ? onItemClick(idx) : null)}
//             >
//               {text}
//             </li>
//           );
//         })}
//       </ul>
//     </div>
//   );
// }

// /* Main NoticeDetail component */
// export default function NoticeDetail() {
//   const { id: routeId } = useParams(); // optional route param /notices/:id
//   const navigate = useNavigate();
//   const { i18n } = useTranslation();
//   const lang = i18n.language === "en" ? "en" : "ne";

//   const [notices, setNotices] = useState([]);
//   const [activeIndex, setActiveIndex] = useState(0);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const rootRef = useRef(null);
//   const [inView, setInView] = useState(false);

//   // fetch notices list
//   useEffect(() => {
//     setLoading(true);
//     fetch("http://127.0.0.1:8000/Publication/school-publications/")
//       .then((res) => {
//         if (!res.ok) throw new Error(`HTTP ${res.status}`);
//         return res.json();
//       })
//       .then((data) => {
//         const arr = Array.isArray(data) ? data : [];
//         setNotices(arr);

//         // if routeId present, find it and set activeIndex
//         if (routeId) {
//           const idx = arr.findIndex((n) => String(n.id) === String(routeId));
//           if (idx >= 0) setActiveIndex(idx);
//           else {
//             // if not found, keep first and navigate to it (optional)
//             if (arr.length > 0) {
//               setActiveIndex(0);
//               navigate(`/notices/${arr[0].id}`, { replace: true });
//             }
//           }
//         } else {
//           // default to first and push URL
//           if (arr.length > 0) {
//             setActiveIndex(0);
//             navigate(`/notices/${arr[0].id}`, { replace: true });
//           }
//         }
//       })
//       .catch((err) => {
//         console.error("Error loading notices:", err);
//         setError(err.message || "Failed to load notices");
//       })
//       .finally(() => setLoading(false));
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []); // run once on mount

//   // Intersection observer for small enter animation if desired
//   useEffect(() => {
//     const el = rootRef.current;
//     if (!el) return;
//     const io = new IntersectionObserver((entries) => {
//       entries.forEach((entry) => {
//         if (entry.isIntersecting) {
//           setInView(true);
//           io.disconnect();
//         }
//       });
//     }, { threshold: 0.12 });
//     io.observe(el);
//     return () => io.disconnect();
//   }, []);

//   // When activeIndex changes, update route (so URL always shows current notice id)
//   useEffect(() => {
//     if (!notices || notices.length === 0) return;
//     const current = notices[activeIndex];
//     if (current && String(routeId) !== String(current.id)) {
//       navigate(`/notices/${current.id}`, { replace: true });
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [activeIndex, notices]);

//   const selected = notices[activeIndex] || {
//     id: null,
//     title_en: "Loading...",
//     content_en: "",
//     content_ne: "",
//     nepali_date_en: "",
//     nepali_date_ne: "",
//     pdf_file: null,
//     image: heroImg,
//   };

//   // open pdf in new tab (preview)
//   const handlePreview = (url) => {
//     if (!url) return;
//     window.open(url, "_blank", "noopener,noreferrer");
//   };

//   // robust download: fetch the file and create blob (works even if you want to set filename)
//   const handleDownload = async (url) => {
//     if (!url) return;
//     try {
//       // try fetch -> blob (CORS must allow)
//       const res = await fetch(url, { mode: "cors" });
//       if (!res.ok) throw new Error(`Download failed: ${res.status}`);
//       const blob = await res.blob();
//       const blobUrl = window.URL.createObjectURL(blob);
//       const a = document.createElement("a");
//       // derive a filename from url or id
//       const guessedName = (url.split("/").pop() || `notice-${selected.id}`).split("?")[0];
//       a.href = blobUrl;
//       a.download = guessedName;
//       document.body.appendChild(a);
//       a.click();
//       a.remove();
//       window.URL.revokeObjectURL(blobUrl);
//     } catch (err) {
//       console.warn("Blob download failed, falling back to direct link:", err);
//       // fallback: open direct link (user can then Save As)
//       const a = document.createElement("a");
//       a.href = url;
//       a.target = "_blank";
//       a.rel = "noopener noreferrer";
//       document.body.appendChild(a);
//       a.click();
//       a.remove();
//     }
//   };

//   return (
//     <>
//       <Navbar />
//       <div className={styles.pageWrap} ref={rootRef}>
//         <div className={styles.container}>
//           <div className={styles.left}>
//             {loading ? (
//               <h1 className={styles.heading}>Loading…</h1>
//             ) : error ? (
//               <h1 className={styles.heading}>Error</h1>
//             ) : (
//               <>
//                 <h1 className={styles.heading}>
//                   {lang === "en" ? selected.title_en : selected.title_ne || selected.title_en}
//                 </h1>

//                 <div className={styles.metaRow}>
//                   <div className={styles.dateLabel}>
//                     {lang === "en" ? "Date:" : "मिति:"}{" "}
//                     <span className={styles.date}>
//                       {lang === "en" ? selected.nepali_date_en || selected.nepali_date_ne || "-" : selected.nepali_date_ne || selected.nepali_date_en || "-"}
//                     </span>
//                   </div>
//                 </div>

//                 <h4 className={styles.detailsTitle}>{lang === "en" ? "Details:" : "विवरण:"}</h4>
//                 <p
//                   className={styles.detailsText}
//                   // If your API content contains HTML you may want to render with dangerouslySetInnerHTML
//                 >
//                   {lang === "en" ? selected.content_en : selected.content_ne || selected.content_en}
//                 </p>

//                 <div className={styles.buttonsRow}>
//                   <button
//                     className={styles.downloadBtn}
//                     onClick={() => handleDownload(selected.pdf_file)}
//                     title={selected.pdf_file ? (lang === "en" ? "Download PDF" : "पीडीएफ डाउनलोड") : (lang === "en" ? "No PDF available" : "PDF उपलब्ध छैन")}
//                     disabled={!selected.pdf_file}
//                     aria-disabled={!selected.pdf_file}
//                   >
//                     <span className={styles.iconWrap}><IconDownload /></span>
//                     <span className={styles.btnText}>{lang === "en" ? "Download" : "डाउनलोड"}</span>
//                   </button>

//                   <button
//                     className={styles.previewBtn}
//                     onClick={() => handlePreview(selected.pdf_file)}
//                     disabled={!selected.pdf_file}
//                     title={selected.pdf_file ? (lang === "en" ? "Open PDF in new tab" : "नयाँ ट्याबमा PDF खोल्नुहोस्") : (lang === "en" ? "No PDF available" : "PDF उपलब्ध छैन")}
//                     aria-disabled={!selected.pdf_file}
//                   >
//                     <span className={styles.iconWrap}><IconPreview /></span>
//                     <span className={styles.btnText}>{lang === "en" ? "Preview" : "पूर्वदर्शन"}</span>
//                   </button>
//                 </div>
//               </>
//             )}
//           </div>

//           <aside className={styles.right}>
//             <Sidebar
//               title={lang === "en" ? "Latest Notices" : "हालैका सूचना"}
//               items={notices}
//               activeIndex={activeIndex}
//               onItemClick={(idx) => {
//                 setActiveIndex(idx);
//                 // navigation is handled in effect, but we can also push here:
//                 if (notices[idx]) navigate(`/notices/${notices[idx].id}`);
//               }}
//             />
//           </aside>
//         </div>

   
//       </div>

//       <Footer />
//     </>
//   );
// }



import React, { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import styles from "../NewsAndEvents/NoticeDetail.module.css";
import Footer from "../Home/Footer";
import Navbar from "../Home/Navbar";
import config from "../../config";
function IconDownload() {
  return (
    <svg width="34" height="34" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 3v12" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8 11l4 4 4-4" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M21 21H3" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconPreview() {
  return (
    <svg width="34" height="34" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M2 12s4-8 10-8 10 8 10 8-4 8-10 8S2 12 2 12z" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="3" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Sidebar({ title = "Latest Publications", items = [], activeIndex = 0, onItemClick = () => {} }) {
  const { i18n } = useTranslation();
  const lang = i18n.language === "en" ? "en" : "ne";

  return (
    <div className={styles.sidebarCard}>
      <div className={styles.sidebarHeader}>{title}</div>
      <ul className={styles.sidebarList}>
        {items.map((it, idx) => {
          const text =
            lang === "en"
              ? it.title_en || "Untitled"
              : it.title_ne || it.title_en || "नाम नभएको";

          return (
            <li
              key={it.id ?? idx}
              className={`${styles.sidebarItem} ${idx === activeIndex ? styles.activeItem : ""}`}
              onClick={() => onItemClick(idx)}
              role="button"
              tabIndex={0}
            >
              {text}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function PublicationDetail() {
  const { id: routeId } = useParams();
  const navigate = useNavigate();
  const { i18n } = useTranslation();
  const lang = i18n.language === "en" ? "en" : "ne";


  const [publications, setPublications] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const rootRef = useRef(null);

  useEffect(() => {
    fetch(`${config.BASE_URL}/Publication/student-publications/`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        const arr = Array.isArray(data) ? data : [];
        setPublications(arr);

        const idx = routeId ? arr.findIndex((item) => String(item.id) === String(routeId)) : 0;

        if (idx >= 0) {
          setActiveIndex(idx);
        } else if (arr.length > 0) {
          setActiveIndex(0);
          navigate(`/Publications/Details/${arr[0].id}`, { replace: true });
        }
      })
      .catch((err) => setError(err.message || "Failed to load publication"))
      .finally(() => setLoading(false));
  }, [routeId, navigate]);

  const selected = publications[activeIndex] || null;

  const handlePreview = (url) => {
    if (url) window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleDownload = (url) => {
    if (!url) return;
    const a = document.createElement("a");
    a.href = url;
    a.download = "";
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  return (
    <>
      <Navbar />

      <div className={styles.pageWrap} ref={rootRef}>
        <div className={styles.container}>
          <div className={styles.left}>
            {loading ? (
              <h1 className={styles.heading}>Loading...</h1>
            ) : error ? (
              <h1 className={styles.heading}>Error</h1>
            ) : selected ? (
              <>
                <div className={styles.detailImageWrap}>
                  <img
                    src={`${config.BASE_URL}${selected.image}`}
                    alt="publication"
                    className={styles.detailImage}
                  />
                </div>

                <h1 className={styles.heading}>
                  {lang === "en" ? selected.title_en : selected.title_ne}
                </h1>

                <div className={styles.metaRow}>
                  <div className={styles.dateLabel}>
                    {lang === "en" ? "Date:" : "मिति:"}{" "}
                    <span className={styles.date}>
                      {lang === "en" ? selected.date_en : selected.date_ne}
                    </span>
                     
                  </div>
                  <h2 className={styles.date}>
                      Author:{lang === "en" ? selected.author_en : selected.author_ne}
                    </h2>
                </div>

                <h4 className={styles.detailsTitle}>{lang === "en" ? "Details:" : "विवरण:"}</h4>
                <p className={styles.detailsText}>
                  {lang === "en" ? selected.details_en : selected.details_ne}
                </p>

                <div className={styles.buttonsRow}>
                  <button
                    className={styles.downloadBtn}
                    onClick={() => handleDownload(`${config.BASE_URL}${selected.pdf_file}`)}
                    disabled={!selected.pdf_file}
                  >
                    <span className={styles.iconWrap}><IconDownload /></span>
                    <span className={styles.btnText}>{lang === "en" ? "Download" : "डाउनलोड"}</span>
                  </button>

                  <button
                    className={styles.previewBtn}
                    onClick={() => handlePreview(`${config.BASE_URL}${selected.pdf_file}`)}
                    disabled={!selected.pdf_file}
                  >
                    <span className={styles.iconWrap}><IconPreview /></span>
                    <span className={styles.btnText}>{lang === "en" ? "Preview" : "पूर्वदर्शन"}</span>
                  </button>
                </div>
              </>
            ) : (
              <h1 className={styles.heading}>No publication found</h1>
            )}
          </div>

          <aside className={styles.right}>
            <Sidebar
              title={lang === "en" ? "Latest Publications" : "नवीनतम प्रकाशन"}
              items={publications}
              activeIndex={activeIndex}
              onItemClick={(idx) => {
                setActiveIndex(idx);
                if (publications[idx]) {
                  navigate(`/Publications/Details/${publications[idx].id}`);
                }
              }}
            />
          </aside>
        </div>
      </div>

      <Footer />
    </>
  );
}