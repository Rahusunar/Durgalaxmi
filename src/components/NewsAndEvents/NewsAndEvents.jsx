import React from 'react';
import styles from './NewsAndEvents.module.css'
import Navbar from '../Home/Navbar';
import Footer from '../Home/Footer';
import Top from '../Top'
const Component = () => {
  return (
    <>
    <Navbar/>
    <Top title={'Latest Updates > News and Events'}/>
    <div className={styles.container}>
      <h1 className={styles.title}>Latest <span className={styles.news}>News and Events</span></h1>
      <div className={styles.newsItem}>
        <img src="https://dummyimage.com/200x150/000/fff" alt="News" className={styles.newsImage} />
        <div className={styles.newsContent}>
          <h2 className={styles.newsTitle}>गोदावरी नगरपालिका नगरस्तरीय राष्ट्रपति रनिङ् शिल्ड प्रतियोगिताको उपाधि दुर्गालक्ष्मीलाई</h2>
          <p className={styles.newsDescription}>गोदावरी नगरपालिका नगर स्तरीय १६ औं राष्ट्रपती रनिङ्‌ शिल्ड प्रतियोगिताको विजेता अत्तरियामा रहेक दुर्गा लक्ष्मी नमूना माध्यमिक विद्यालय भएको छ</p>
          <a href="#" className={styles.readMore}>Read More</a>
        </div>
      </div>

      <div className={styles.newsItem}>
        <img src="https://dummyimage.com/200x150/000/fff" alt="News" className={styles.newsImage} />
        <div className={styles.newsContent}>
          <h2 className={styles.newsTitle}>दुर्गालक्ष्मीका आदित्य मल्ल CEE मा १९४औं स्थान</h2>
          <p className={styles.newsDescription}>उनको मेहनत, अनुशासन र तयारीले प्रतिस्पर्धात्मक CEE परीक्षामा उत्कृष्ट परिणाम दिलायो</p>
          <a href="#" className={styles.readMore}>Read More</a>
        </div>
      </div>

      <div className={styles.newsItem}>
        <img src="https://dummyimage.com/200x150/000/fff" alt="News" className={styles.newsImage} />
        <div className={styles.newsContent}>
          <h2 className={styles.newsTitle}>दुर्गालक्ष्मीका आदित्य मल्ल CEE मा १९४औं स्थान</h2>
          <p className={styles.newsDescription}>उनको मेहनत, अनुशासन र तयारीले प्रतिस्पर्धात्मक CEE परीक्षामा उत्कृष्ट परिणाम दिलायो</p>
          <a href="#" className={styles.readMore}>Read More</a>
        </div>
      </div>
      
    </div>
    <Footer/>
    </>
  );
};

export default Component;