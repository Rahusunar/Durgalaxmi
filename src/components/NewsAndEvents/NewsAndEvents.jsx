// import React from 'react';
// import styles from './NewsAndEvents.module.css'
// import Navbar from '../Home/Navbar';
// import Footer from '../Home/Footer';
// import Top from '../Top'
// const Component = () => {
//   return (
//     <>
//     <Navbar/>
//     <Top title={'Latest Updates > News and Events'}/>
//     <div className={styles.container}>
//       <h1 className={styles.title}>Latest <span className={styles.news}>News and Events</span></h1>
//       <div className={styles.newsItem}>
//         <img src="https://dummyimage.com/200x150/000/fff" alt="News" className={styles.newsImage} />
//         <div className={styles.newsContent}>
//           <h2 className={styles.newsTitle}>गोदावरी नगरपालिका नगरस्तरीय राष्ट्रपति रनिङ् शिल्ड प्रतियोगिताको उपाधि दुर्गालक्ष्मीलाई</h2>
//           <p className={styles.newsDescription}>गोदावरी नगरपालिका नगर स्तरीय १६ औं राष्ट्रपती रनिङ्‌ शिल्ड प्रतियोगिताको विजेता अत्तरियामा रहेक दुर्गा लक्ष्मी नमूना माध्यमिक विद्यालय भएको छ</p>
//           <a href="#" className={styles.readMore}>Read More</a>
//         </div>
//       </div>

//       <div className={styles.newsItem}>
//         <img src="https://dummyimage.com/200x150/000/fff" alt="News" className={styles.newsImage} />
//         <div className={styles.newsContent}>
//           <h2 className={styles.newsTitle}>दुर्गालक्ष्मीका आदित्य मल्ल CEE मा १९४औं स्थान</h2>
//           <p className={styles.newsDescription}>उनको मेहनत, अनुशासन र तयारीले प्रतिस्पर्धात्मक CEE परीक्षामा उत्कृष्ट परिणाम दिलायो</p>
//           <a href="#" className={styles.readMore}>Read More</a>
//         </div>
//       </div>

//       <div className={styles.newsItem}>
//         <img src="https://dummyimage.com/200x150/000/fff" alt="News" className={styles.newsImage} />
//         <div className={styles.newsContent}>
//           <h2 className={styles.newsTitle}>दुर्गालक्ष्मीका आदित्य मल्ल CEE मा १९४औं स्थान</h2>
//           <p className={styles.newsDescription}>उनको मेहनत, अनुशासन र तयारीले प्रतिस्पर्धात्मक CEE परीक्षामा उत्कृष्ट परिणाम दिलायो</p>
//           <a href="#" className={styles.readMore}>Read More</a>
//         </div>
//       </div>
      
//     </div>
//     <Footer/>
//     </>
//   );
// };

// export default Component;

// src/components/NewsList/NewsList.jsx
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import styles from "./NewsAndEvents.module.css";
import Navbar from "../Home/Navbar";
import Footer from "../Home/Footer";
import Top from "../Top";
import config from '../../config';
const API_BASE = `${config.BASE_URL}/api/Notices`; // change if needed
const LIST_ENDPOINT = `${API_BASE}/news-events/`;

export default function NewsList() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        setLoading(true);
        const res = await fetch(LIST_ENDPOINT);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (!cancelled) setItems(data);
      } catch (e) {
        if (!cancelled) setErr(e.message || "Failed to load");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      <Navbar />
      <div className="introduction-header">
          <h4>Latest Updates &gt; News and Events </h4>
        </div>
      {/* <Top title={"Latest Updates > News and Events"} /> */}

      <div className={styles.container}>
        <h1 className={styles.title}>
          Latest <span className={styles.news}>News and Events</span>
        </h1>

        {loading && <p>Loading...</p>}
        {err && <p style={{ color: "red" }}>{err}</p>}

        {!loading &&
          items.map((item) => (
            <div className={styles.newsItem} key={item.id}>
              <img
                className={styles.newsImage}
                src={item.image || "https://dummyimage.com/200x150/ccc/000"}
                alt={item.title_en || item.title_ne || "news"}
                onError={(e) => (e.currentTarget.src = "https://dummyimage.com/200x150/ccc/000")}
              />

              <div className={styles.newsContent}>
                <h2 className={styles.newsTitle}>{item.title_ne || item.title_en}</h2>
                <p className={styles.newsDescription}>
                  {item.subtitle_ne || item.subtitle_en || item.paragraphs?.[0]?.paragraph_ne || ""}
                </p>

                {/* Pass whole item and whole items list to avoid extra fetch in detail page */}
                <Link
                  to={`/NewsAndEvents/${item.id}`}
                  state={{ item, items }}
                  className={styles.readMore}
                >
                  Read More
                </Link>
              </div>
            </div>
          ))}
      </div>

      <Footer />
    </>
  );
}