import React from 'react';
import styles from './Notices.module.css';
import Navbar from '../Home/Navbar';
import Footer from '../Home/Footer';
import Top from '../Top';

const Notice = ({ title, date }) => (
  <div className={styles.notice}>
    <div className={styles.noticeContent}>
      <div className={styles.noticeTitle}>{title}</div>
      <div className={styles.noticeDate}>
        <span role="img" aria-label="calendar">
          📅
        </span>
        {date}
      </div>
    </div>
  </div>
);

const Notices = () => {
  return (
    <>
   <Navbar/>
   <Top title={'Latest Updates > Notice'}/>
    <div className={styles.container}>
      <section className={styles.latestNotices}>
        <h2>Latest Notices</h2>
        <div className={styles.noticesGrid}>
          <Notice title="Teacher Vacancy Open for Class 9-10 Technical" date="29 Baisakh 2082" />
          <Notice title="दुर्गालक्ष्मी विद्यालय रनिङ्‌ शिल्ड प्रतियोगिताको विजेता" date="29 Shrawan 2082" />
          <Notice title="Teacher Vacancy Open for Class 9-10 Technical" date="29 Baisakh 2082" />
          <Notice title="Teacher Vacancy Open for Class 9-10 Technical" date="29 Baisakh 2082" />
        </div>
      </section>

      <section className={styles.allNotices}>
        <h2>All Notices</h2>
        <div className={styles.noticesGrid}>
          <Notice title="Teacher Vacancy Open for Class 9-10 Technical" date="29 Baisakh 2082" />
          <Notice title="Teacher Vacancy Open for Class 9-10 Technical" date="29 Baisakh 2082" />
          <Notice title="Teacher Vacancy Open for Class 9-10 Technical" date="29 Baisakh 2082" />
          <Notice title="Teacher Vacancy Open for Class 9-10 Technical" date="29 Baisakh 2082" />
        </div>
      </section>
      <div className={styles.pagination}>
      <button className={styles.button} aria-label="First page">
        &lt;&lt;
      </button>
      <button className={styles.button} aria-label="Previous page">
        &lt;
      </button>
      <button className={`${styles.button} ${styles.active}`} aria-label="Current page, page 1" aria-current="page">
        1
      </button>
      <button className={styles.button} aria-label="Go to page 2">
        2
      </button>
      <button className={styles.button} aria-label="Go to page 3">
        3
      </button>
      <span className={styles.ellipsis}>...</span>
      <button className={styles.button} aria-label="Go to page 10">
        10
      </button>
      <button className={styles.button} aria-label="Next page">
        &gt;
      </button>
      <button className={styles.button} aria-label="Last page">
        &gt;&gt;
      </button>
    </div>
    </div>
    <Footer/>
     </>
  );
};

export default Notices;