

import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import styles from "./Notices.module.css";
import Navbar from "../Home/Navbar";
import Footer from "../Home/Footer";
import Top from "../Top";
import { Link } from "react-router-dom";
import { a } from "framer-motion/client";
import config from '../../config';
/**
 * Single notice card (shows EN/NE title + date based on i18n.language)
 */
const NoticeCard = ({ notice, lang }) => {
  const title = lang === "en" ? notice.title_en : notice.title_ne || notice.title_en;
  const date = lang === "en" ? notice.nepali_date_en : notice.nepali_date_ne || notice.nepali_date_en;

  return (
    <article className={styles.notice}>
      <div className={styles.noticeContent}>
        <h3 className={styles.noticeTitle}>{title}</h3>
        <div className={styles.noticeDate}>
          <span role="img" aria-label="calendar">📅</span>
          <span className={styles.dateText}>{date}</span>
        </div>
      </div>
    </article>
  );
};

/**
 * Notices page with API fetch + pagination + language switching support
 */
const Notices = () => {
  const { i18n } = useTranslation();
  const lang = i18n.language === "en" ? "en" : "ne";

  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Pagination state
  const [pageSize, setPageSize] = useState(6); // items per page
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setLoading(true);
    fetch(`${config.BASE_URL}/api/Notices/notices/`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setNotices(Array.isArray(data) ? data : []);
        setCurrentPage(1); // reset to first page when new data arrives
      })
      .catch((err) => {
        console.error("Error fetching notices:", err);
        setError(err.message || "Fetch error");
      })
      .finally(() => setLoading(false));
  }, []); // run once on mount

  // Derived pagination values
  const totalItems = notices.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const pageStartIndex = (currentPage - 1) * pageSize;
  const pageEndIndex = pageStartIndex + pageSize;
  const visibleNotices = notices.slice(pageStartIndex, pageEndIndex);

  // Pagination handlers
  const goToPage = (p) => setCurrentPage(Math.min(Math.max(1, p), totalPages));
  const firstPage = () => goToPage(1);
  const lastPage = () => goToPage(totalPages);
  const prevPage = () => goToPage(currentPage - 1);
  const nextPage = () => goToPage(currentPage + 1);

  // If pageSize changes, ensure current page is within range
  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages);
  }, [pageSize, totalPages, currentPage]);

  return (
    <>
      <Navbar />
       <div className="introduction-header">
          <h4>Latest Updates &gt; Notice </h4>
        </div>
       
      <div className={styles.container}>
        <section className={styles.latestNotices}>
          <h2>{lang === "en" ? "Latest Notices" : "हालैका सूचना"}</h2>

          {loading ? (
            <p>Loading...</p>
          ) : error ? (
            <p className={styles.error}>Error: {error}</p>
          ) : (
            <div className={styles.noticesGrid}>
              {/* show up to 4 latest (you can change) */}
             
              
              {notices.slice(0, 4).map((n) => (
                <Link key={n.id} to={`/notices/${n.id}`}>
                <NoticeCard key={n.id} notice={n} lang={lang} />
                </Link>
                
              ))}
              
            </div>
          )}
        </section>

        <section className={styles.allNotices}>
          <h2>{lang === "en" ? "All Notices" : "सबै सूचना"}</h2>

          {loading ? (
            <p>Loading...</p>
          ) : error ? (
            <p className={styles.error}>Error: {error}</p>
          ) : totalItems === 0 ? (
            <p>{lang === "en" ? "No notices yet." : "कुनै सूचना छैन।"}</p>
          ) : (
            <>
              <div className={styles.noticesGrid}>
                {visibleNotices.map((n) => (
                  <Link key={n.id} to={`/notices/${n.id}`}>

                    <NoticeCard key={n.id} notice={n} lang={lang} />
                  </Link>
                ))}
              </div>

              {/* Pagination controls */}
              <div className={styles.paginationWrapper}>
                <div className={styles.pageSizeSelector}>
                  <label htmlFor="pageSize">
                    {lang === "en" ? "Items per page:" : "प्रति पृष्ठ आइटम:"}
                  </label>
                  <select
                    id="pageSize"
                    value={pageSize}
                    onChange={(e) => {
                      setPageSize(Number(e.target.value));
                      setCurrentPage(1); // jump back to first page when size changed
                    }}
                  >
                    {[4, 6, 8, 12].map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div className={styles.pagination} role="navigation" aria-label="Pagination">
                  <button
                    className={styles.button}
                    onClick={firstPage}
                    disabled={currentPage === 1}
                    aria-label={lang === "en" ? "First page" : "पहिलो पृष्ठ"}
                  >
                    &lt;&lt;
                  </button>

                  <button
                    className={styles.button}
                    onClick={prevPage}
                    disabled={currentPage === 1}
                    aria-label={lang === "en" ? "Previous page" : "अघिल्लो पृष्ठ"}
                  >
                    &lt;
                  </button>

                  {/* Render numbered page buttons; for many pages you might want a truncated display */}
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                    <button
                      key={p}
                      className={`${styles.button} ${p === currentPage ? styles.active : ""}`}
                      onClick={() => goToPage(p)}
                      aria-current={p === currentPage ? "page" : undefined}
                      aria-label={
                        p === currentPage
                          ? `${lang === "en" ? "Current page" : "वर्तमान पृष्ठ"}, ${p}`
                          : `${lang === "en" ? "Go to page" : "पृष्ठमा जानुहोस्"} ${p}`
                      }
                    >
                      {p}
                    </button>
                  ))}

                  <button
                    className={styles.button}
                    onClick={nextPage}
                    disabled={currentPage === totalPages}
                    aria-label={lang === "en" ? "Next page" : "अर्को पृष्ठ"}
                  >
                    &gt;
                  </button>

                  <button
                    className={styles.button}
                    onClick={lastPage}
                    disabled={currentPage === totalPages}
                    aria-label={lang === "en" ? "Last page" : "चोटि पृष्ठ"}
                  >
                    &gt;&gt;
                  </button>
                </div>

                <div className={styles.paginationInfo}>
                  <small>
                    {lang === "en"
                      ? `Showing ${pageStartIndex + 1}-${Math.min(pageEndIndex, totalItems)} of ${totalItems}`
                      : `देखाउँदै ${pageStartIndex + 1}-${Math.min(pageEndIndex, totalItems)} मध्ये ${totalItems}`}
                  </small>
                </div>
              </div>
            </>
          )}
        </section>
      </div>

      <Footer />
    </>
  );
};

export default Notices;