import React, { useState } from 'react';
import styles from './ResponsiveNav.module.css';

const ResponsiveNav = () => {
  const [aboutUsOpen, setAboutUsOpen] = useState(false);
  const [academicsOpen, setAcademicsOpen] = useState(false);
  const [latestUpdatesOpen, setLatestUpdatesOpen] = useState(false);
  const [achievementsOpen, setAchievementsOpen] = useState(false);
  const [studentLifeOpen, setStudentLifeOpen] = useState(false);
  const [publicationsOpen, setPublicationsOpen] = useState(false);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        {/* <div className={styles.closeButton}>X</div> */}
      </div>
      <div className={styles.menu}>
        <div className={styles.menuItem}>Home</div>
        <div className={styles.menuItem} onClick={() => setAboutUsOpen(!aboutUsOpen)}>
          About Us
          <span className={styles.arrow}>{aboutUsOpen ? '▲' : '▼'}</span>
        </div>
        {aboutUsOpen && (
          <div className={styles.submenu}>
            <div className={`${styles.subMenuItem} ${styles.highlighted}`}>Introduction</div>
            <div className={styles.subMenuItem}>Principal's Message</div>
            <div className={styles.subMenuItem}>Chairperson's Message</div>
            <div className={styles.subMenuItem}>Vision, Mission & Values</div>
            <div className={`${styles.subMenuItem} ${styles.highlighted}`}>Our Team</div>
            <div className={styles.subMenuItem}>Our History</div>
          </div>
        )}

        <div className={styles.menuItem} onClick={() => setAcademicsOpen(!academicsOpen)}>
          Academics
          <span className={styles.arrow}>{academicsOpen ? '▲' : '▼'}</span>
        </div>
        {academicsOpen && <div className={styles.submenu}> 
            <div className={styles.subMenuItem}>Principal's Message</div>
            <div className={styles.subMenuItem}>Principal's Message</div>
            <div className={styles.subMenuItem}>Principal's Message</div>
            </div>}

        <div className={styles.menuItem} onClick={() => setLatestUpdatesOpen(!latestUpdatesOpen)}>
          Latest Updates
          <span className={styles.arrow}>{latestUpdatesOpen ? '▲' : '▼'}</span>
        </div>
        {latestUpdatesOpen && <div className={styles.submenu}> {/* Add your submenu items here */}</div>}

        <div className={styles.menuItem} onClick={() => setAchievementsOpen(!achievementsOpen)}>
          Achievements
          <span className={styles.arrow}>{achievementsOpen ? '▲' : '▼'}</span>
        </div>
        {achievementsOpen && <div className={styles.submenu}> {/* Add your submenu items here */}</div>}

        <div className={styles.menuItem} onClick={() => setStudentLifeOpen(!studentLifeOpen)}>
          Student Life
          <span className={styles.arrow}>{studentLifeOpen ? '▲' : '▼'}</span>
        </div>
        {studentLifeOpen && <div className={styles.submenu}> {/* Add your submenu items here */}</div>}

        <div className={styles.menuItem} onClick={() => setPublicationsOpen(!publicationsOpen)}>
          Publications
          <span className={styles.arrow}>{publicationsOpen ? '▲' : '▼'}</span>
        </div>
        {publicationsOpen && <div className={styles.submenu}> {/* Add your submenu items here */}</div>}
      </div>
    </div>
  );
};

export default ResponsiveNav;