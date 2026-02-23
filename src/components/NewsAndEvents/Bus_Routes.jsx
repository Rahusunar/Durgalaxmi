import React from 'react'
import styles from './Bus_Routes.module.css'
import Navbar from '../Home/Navbar'
import Footer from '../Home/Footer'
import Top from '../Top'
function Bus_Routes() {
  return (
    <div>
    <Navbar/>
    <Top title={'Latest Updates > Bus Routes'}/>
    <div className={styles.container}>
      <h1 className={styles.title}>School Bus Routes & Timings</h1>
      <p className={styles.description}>Each route covers designated areas as approved by the school administration.</p>

      <table className={styles.table}>
        <thead>
          <tr>
            <th>Route No</th>
            <th>Route Area</th>
            <th>Pickup Points</th>
            <th>Pickup Time</th>
            <th>Return Time</th>
            <th>Bus No</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>01</td>
            <td>Attariya - Geta</td>
            <td>Attariya, geta Chowk, Campus</td>
            <td>9:45 AM</td>
            <td>4:00 PM</td>
            <td>01</td>
          </tr>
          <tr>
            <td>01</td>
            <td>Attariya - Geta</td>
            <td>Attariya, geta Chowk, Campus</td>
            <td>9:45 AM</td>
            <td>4:00 PM</td>
            <td>01</td>
          </tr>
          <tr>
            <td>01</td>
            <td>Attariya - Geta</td>
            <td>Attariya, geta Chowk, Campus</td>
            <td>9:45 AM</td>
            <td>4:00 PM</td>
            <td>01</td>
          </tr>
          <tr>
            <td>01</td>
            <td>Attariya - Geta</td>
            <td>Attariya, geta Chowk, Campus</td>
            <td>9:45 AM</td>
            <td>4:00 PM</td>
            <td>01</td>
          </tr>
          <tr>
            <td>01</td>
            <td>Attariya - Geta</td>
            <td>Attariya, geta Chowk, Campus</td>
            <td>9:45 AM</td>
            <td>4:00 PM</td>
            <td>01</td>
          </tr>
        </tbody>
      </table>

      <p className={styles.note}>
        Note: Bus timings may vary slightly depending on traffic conditions. Please be ready 5-10 minutes earlier.
      </p>
    </div>
    <Footer/>
    </div>
  )
}

export default Bus_Routes