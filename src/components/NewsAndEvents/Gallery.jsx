import React from 'react'
import styles from './Gallery.module.css';
import saraswati from '../../assets/Notice/Saraswati.jpg'
import Navbar from '../Home/Navbar';
import Footer from '../Home/Footer';
import Top from '../Top';
function Gallery() {
  return (
    <div>
        <Navbar/>
         <div className="introduction-header">
          <h4>Latest Updates &gt; Gallery </h4>
        </div>
        {/* <Top title={'Latest Updates > Gallery'}/> */}
         <div className={styles.container}>
      <div className={styles.header}>
        <h1>Captured Moments Lasts Forever</h1>
        <p>Snapshots of Learning and Activities</p>
      </div>

      <div className={styles.content}>
        <div className={styles.images}>
          <div className={styles.imageContainer}>
            <img src={saraswati} alt="Saraswati Puja 2082" />
            <p>Saraswati Puja 2082</p>
          </div>
          <div className={styles.imageContainer}>
            <img src={saraswati} alt="Botanical Tour of Science Faculty" />
            <p>Botanical Tour of Science Faculty</p>
          </div>
          <div className={styles.imageContainer}>
            <img src={saraswati} alt="Botanical Tour of Science Faculty" />
            <p>Botanical Tour of Science Faculty</p>
          </div>
          <div className={styles.imageContainer}>
            <img src={saraswati} alt="Botanical Tour of Science Faculty" />
            <p>Botanical Tour of Science Faculty</p>
          </div>
        </div>

        <div className={styles.sidebar}>
          <div className={styles.sidebarHeader}>
            <h2>Durgalaxmi Captures</h2>
          </div>
          <div className={styles.sidebarItem}>
            Photo of 2082
          </div>
          <div className={styles.sidebarItem}>
            Photos of 2082
          </div>
          <div className={styles.sidebarItem}>
            Photos of 2082
          </div>
          <div className={styles.sidebarItem}>
            Photos of 2082
          </div>
          <div className={`${styles.sidebarItem} ${styles.active}`}>
            Photos of 2082
          </div>
          <div className={styles.sidebarItem}>
            Photos of 2082
          </div>
        </div>
      </div>
    </div>
    <Footer/>
 </div>
  )
}

export default Gallery