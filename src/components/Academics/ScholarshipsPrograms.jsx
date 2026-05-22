import React from 'react'
import styles from './Scholarships.module.css';
import meritBadge from '../../assets/merit_badge.png';
import moneyBag from '../../assets/money_bag.png';
import trophy from '../../assets/trophy.png';
import Navbar from '../Home/Navbar';
import Footer from '../Home/Footer';
import Top from '../Top'
import "../Style/about/aboutheader.css"
function ScholarshipsPrograms() {
  return (
    <div>
        <Navbar/>
        <div className="introduction-header">
          <h4>Latest Updates &gt;Scholarships </h4>
        </div>
        {/* <Top title={'Latest Updates > Scholarships'} /> */}
         <div className={styles.container}>
      <h1>Our Scholarship Programs</h1>
      <p>Durgalaxmi Scholarship Program: Empowering Deserving Students to Succeed.</p>

      <div className={styles.scholarshipContainer}>
        <div className={styles.scholarshipCard}>
          <img src={meritBadge} alt="Merit Based Scholarship" className={styles.icon} />
          <h2 className={styles.Merit}>Merit Based Scholarship</h2>
          <ul>
            <li>For Grades 6-12</li>
            <li>Based on Academic Excellence (GPA 3.5+)</li>
            <li>Benefit: Free Waiver upto 100%</li>
          </ul>
          <button className={styles.viewDetailsButton}>View Details &gt;</button>
        </div>

        <div className={styles.scholarshipCard}>
          <img src={moneyBag} alt="Need Based Scholarship" className={styles.icon} />
          <h2 className='NeedBased'>Need Based Scholarship</h2>
          <ul>
            <li>For Grades 6-12</li>
            <li>Based on Verified financial need</li>
            <li>Benefit: Partial to full tuition support</li>
          </ul>
          <button className={styles.viewDetailsButtonGreen}>View Details &gt;</button>
        </div>

        <div className={styles.scholarshipCard}>
          <img src={trophy} alt="Sports Scholarship" className={styles.icon} />
          <h2 className='Sports'>Sports Scholarship</h2>
          <ul>
            <li>For Grades 6-12</li>
            <li>Based on outstanding sports achievements</li>
            <li>Benefit: Free Concession up to 50%</li>
          </ul>
          <button className={styles.viewDetailsButtonRed}>View Details &gt;</button>
        </div>
      </div>

      <h2>How to Apply for Scholarship?</h2>
    </div>
    <Footer/>
    </div>
  )
}

export default ScholarshipsPrograms