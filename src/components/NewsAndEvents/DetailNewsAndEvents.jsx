// // DetailNewsAndEvents.jsx
// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Sidebar from "../Sidebar";
// import styles from "./DetailNewsAndEvents.module.css";
// import heroImg from "../../assets/images/card.png"; // adjust path if needed
// import Navbar from "../Home/Navbar";
// import Footer from "../Home/Footer";
// import Top from '../Top'
// // Dummy data (replace with props or fetch from API)
// // NOTE: include both title_en and title_ne so Sidebar can read both languages
// const DUMMY_NOTICES = Array.from({ length: 12 }).map((_, i) => ({
//   id: i + 1,
//   title_en: i % 3 === 0 ? "The Tale of King" : `Notice #${i + 1}`,
//   title_ne:
//     i % 3 === 0
//       ? "गोडावरी नगरपालिकाका नगरस्तरीय राष्ट्रपती रनिङ शिल्ड प्रतियोगिताको उपाधि दुर्गालक्ष्मीलाई"
//       : `सूचना #${i + 1}`,
//   // keep a generic `title` too as fallback (optional)
//   title:
//     i % 3 === 0
//       ? "गोडावरी नगरपालिकाका नगरस्तरीय राष्ट्रपती रनिङ शिल्ड..."
//       : `Notice #${i + 1}`,
// }));

// export default function DetailNewsAndEvents({ initialNotices = DUMMY_NOTICES }) {
//   const navigate = useNavigate();
//   const [notices] = useState(initialNotices);
//   const [activeIndex, setActiveIndex] = useState(0);

//   // navigation-on-active-change (optional)
//   useEffect(() => {
//     const active = notices[activeIndex];
//     if (active) {
//       // if you want automatic navigation when activeIndex changes, uncomment:
//       // navigate(`/notices/${active.id}`);
//     }
//   }, [activeIndex, notices, navigate]);

//   return (
//     <>
//    <Navbar/>
//    <Top title={ "Latest Updates > Notice"} />
   
//     <div className={styles.pageWrap}>
//       <main className={styles.content}>
//         <article className={styles.articleCard}>
//           <img src={heroImg} alt="student" className={styles.hero} />

//           <h1 className={styles.titless}>
//             गोडावरी नगरपालिकाका नगरस्तरीय राष्ट्रपती रनिङ शिल्ड प्रतियोगिताको उपाधि दुर्गालक्ष्मीलाई
//           </h1>

//           <div className={styles.meta}>
//             <div>Author: Mrs. Sita Sharma</div>
//             <div>Date: 2 Jan, 2026</div>
//           </div>

//           <div className={styles.bodyText}>
//             <p>
//               अतिरिया | गोडावरी नगरपालिका नगर स्तरीय 16 औं राष्ट्रपति रनिङ शिल्ड प्रतियोगिताको विजेता अतिरियामा ठेगु दुर्गा लक्ष्मी नमुना माध्यमिक विद्यालय भएको छ । मंसिर 16 गते देखि संचालन भएको रनिङ शिल्ड प्रतियोगिता बिहीबार सम्पन्न भएको थियो।
//             </p>

//             <p>
//               यो लेख केवल उदाहरणका लागि बनाइएको छ ताकि लेआउट र टाइपोग्राफी मिलाउन सकियोस्। वास्तविक सामग्री तपाईंको API बाट ल्याउनुहोस्।
//             </p>

//             <p>
//               Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam.
//             </p>
//           </div>
//         </article>
//       </main>

//       <aside className={styles.right}>
//         <Sidebar
//           title_en={"Latest News"}
//           title_ne={"हालैका सूचना"}
//           items={notices}
//           activeIndex={activeIndex}
//           onItemClick={(idx) => {
//             setActiveIndex(idx);
//             const n = notices[idx];
//             if (n) navigate(`/notices/${n.id}`);
//           }}
//         />
//       </aside>
//     </div>
//     <Footer/>
//      </>
//   );
// }


// // src/components/NewsDetail/DetailNewsAndEvents.jsx
import React, { useEffect, useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import Sidebar from "../Sidebar";
import styles from "./DetailNewsAndEvents.module.css";
import heroFallback from "../../assets/images/card.png";
import Navbar from "../Home/Navbar";
import Footer from "../Home/Footer";
import Top from "../Top";
import config from '../../config';

const API_BASE = `${config.BASE_URL}/api/Notices`; // change if needed
const LIST_ENDPOINT = `${API_BASE}/news-events/`;
// const ITEM_ENDPOINT = (id) => `${API_BASE}/news/${id}/`;
const ITEM_ENDPOINT = (id) => `${API_BASE}/news-events/${id}/`;
export default function DetailNewsAndEvents() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  // If the list page passed the item (fast path)
  const passedItem = location.state?.item ?? null;
  const passedItems = location.state?.items ?? null;

  const [item, setItem] = useState(passedItem);
  const [notices, setNotices] = useState(passedItems ?? []);
  const [loadingItem, setLoadingItem] = useState(!passedItem);
  const [loadingList, setLoadingList] = useState(!passedItems);
  const [errItem, setErrItem] = useState(null);
  const [errList, setErrList] = useState(null);

  // load item if not passed
  useEffect(() => {
    if (passedItem) return;
    if (!id) return;

    let cancelled = false;
    async function loadItem() {
      try {
        setLoadingItem(true);
        const res = await fetch(ITEM_ENDPOINT(id));
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (!cancelled) setItem(data);
      } catch (e) {
        if (!cancelled) setErrItem(e.message || "Failed to load item");
      } finally {
        if (!cancelled) setLoadingItem(false);
      }
    }
    loadItem();
    return () => (cancelled = true);
  }, [id, passedItem]);

  // load list for sidebar if not passed
  useEffect(() => {
    if (passedItems) return;

    let cancelled = false;
    async function loadList() {
      try {
        setLoadingList(true);
        const res = await fetch(LIST_ENDPOINT);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (!cancelled) setNotices(data);
      } catch (e) {
        if (!cancelled) setErrList(e.message || "Failed to load list");
      } finally {
        if (!cancelled) setLoadingList(false);
      }
    }
    loadList();
    return () => (cancelled = true);
  }, [passedItems]);

  // helpers for language (simple fallback: prefer Nepali then English)
  const getTitle = (it) => it?.title_ne || it?.title_en || it?.title || "";
  const getSubtitle = (it) => it?.subtitle_ne || it?.subtitle_en || "";
  const getAuthor = (it) => it?.Author_ne || it?.Author_en || "";
  const getDate = (it) => it?.nepali_date_ne || it?.nepali_date_en || it?.created_at || "";

  const paragraphs = (item?.paragraphs || []).slice().sort((a, b) => (a.order || 0) - (b.order || 0));

  return (
    <>
      <Navbar />
      <Top title={`Latest Updates > ${getTitle(item) || "Notice"}`} />

      <div className={styles.pageWrap}>
        <main className={styles.content}>
          <article className={styles.articleCard}>
            {loadingItem ? (
              <p>Loading...</p>
            ) : errItem ? (
              <div style={{ color: "red" }}>
                <p>Error: {errItem}</p>
                <button onClick={() => navigate(-1)}>← Back</button>
              </div>
            ) : !item ? (
              <div>
                <p>Not found</p>
                <button onClick={() => navigate(-1)}>← Back</button>
              </div>
            ) : (
              <>
                <img
                  src={item.image || heroFallback}
                  alt={getTitle(item)}
                  className={styles.hero}
                  onError={(e) => (e.currentTarget.src = heroFallback)}
                />

                <h1 className={styles.titless}>{getTitle(item)}</h1>

                <div className={styles.meta}>
                  <div>Author: {getAuthor(item) || "—"}</div>
                  <div>Date: {getDate(item)}</div>
                </div>

                <div className={styles.bodyText}>
                  {getSubtitle(item) && <p style={{ fontWeight: 700 }}>{getSubtitle(item)}</p>}

                  {paragraphs.length === 0 ? (
                    <p>{item.description || ""}</p>
                  ) : (
                    paragraphs.map((p) => (
                      <p key={p.id ?? p.order}>
                        {p.paragraph_ne || p.paragraph_en}
                      </p>
                    ))
                  )}
                </div>

                <div style={{ marginTop: 18 }}>
                  <button type="button" onClick={() => navigate(-1)}>
                    ← Back
                  </button>
                </div>
              </>
            )}
          </article>
        </main>

        <aside className={styles.right}>
          <Sidebar
            title_en={"Latest News"}
            title_ne={"हालैका सूचना"}
            items={notices}
            activeIndex={notices.findIndex((n) => String(n.id) === String(item?.id))}
            onItemClick={(idx) => {
              const n = notices[idx];
              if (!n) return;
              // navigate and pass the selected item + the whole list to avoid re-fetch
              // navigate(`/news/${n.id}`, { state: { item: n, items: notices } });
              navigate(`/news-events/${n.id}`, { state: { item: n, items: notices } });
            }}
          />
          {loadingList && <div style={{ padding: 8 }}>Loading sidebar…</div>}
          {errList && <div style={{ color: "red", padding: 8 }}>Sidebar error: {errList}</div>}
        </aside>
      </div>

      <Footer />
    </>
  );
}

