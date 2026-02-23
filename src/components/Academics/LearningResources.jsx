import React from 'react'
import styles from './Component.module.css';
import Navbar from '../Home/Navbar'
import Footer from '../Home/Footer'
import Top from '../Top'
function learningResources() {
  return (
       <div>
        <Navbar/>
        <Top title={'Learning Resources'}/>
      <div className={styles.container}>
      <h1 className={styles.title}>Download Center</h1>
      <div className={styles.search}>
        <input type="text" placeholder="What you want?" className={styles.searchInput} />
        <button className={styles.searchButton}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z" fill="#666666"/>
          </svg>
        </button>
      </div>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>S.N</th>
            <th>Class</th>
            <th>Title</th>
            <th>File</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>01</td>
            <td>9</td>
            <td>Matter of Husbands Summary</td>
            <td>
              <button className={styles.viewButton}>Click to view</button>
              <button className={styles.downloadButton}>Click to download</button>
            </td>
          </tr>
          <tr>
            <td>01</td>
            <td>9</td>
            <td>NEB XI & XII Complete Syllabus</td>
            <td>
              <button className={styles.viewButton}>Click to view</button>
              <button className={styles.downloadButton}>Click to download</button>
            </td>
          </tr>
          <tr>
            <td>01</td>
            <td>9</td>
            <td>NEB XI & XII Complete Syllabus</td>
            <td>
              <button className={styles.viewButton}>Click to view</button>
              <button className={styles.downloadButton}>Click to download</button>
            </td>
          </tr>
          <tr>
            <td>01</td>
            <td>9</td>
            <td>NEB XI & XII Complete Syllabus</td>
            <td>
              <button className={styles.viewButton}>Click to view</button>
              <button className={styles.downloadButton}>Click to download</button>
            </td>
          </tr>
          <tr>
            <td>01</td>
            <td>9</td>
            <td>NEB XI & XII Complete Syllabus</td>
            <td>
              <button className={styles.viewButton}>Click to view</button>
              <button className={styles.downloadButton}>Click to download</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <Footer/>
    </div>
  )
}

export default learningResources