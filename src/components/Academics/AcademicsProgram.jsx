// import React from 'react'
// import Navbar from '../Home/Navbar'
// import Footer from '../Home/Footer'
// import about from "../../assets/About/about.png"
// import intro from "../../assets/About/intro.jpg"
// import "../Style/about/Introduction_Overview.scss"
// import About from '../About/About'
// import data from '../../data/about.json'

// function AcademicsProgram() {
//   return (
//     <>
//     <Navbar/>
//     <main>       
//         <div className="top">
//             <span>About > Introduction</span>
//             <img src={about} alt="" />

//         </div>
//         <div className="container">
//         <div className="bottom">
//             <div className="img">
//                 <img src={intro} alt="" />
//             </div>
//             <div className="text">
//                     <h2>Welcome To Durgalaxmi</h2>
//                    <p className="p1">Durgalaxmi Model Secondary School is a well-established community-based educational institution located in Godawari-02, Attariya, Kailali, Sudurpaschim Province, Nepal. Founded in 1973 AD (2030 BS), the school has been serving the community with a strong commitment to quality education and student development.  </p>
//                    <p className="p2">The school is affiliated with the National Examinations Board (NEB) and approved by the Ministry of Education, Nepal. It offers Ten Plus Two (+2) programs in Education, Humanities, Management, Science, and Computer Engineering, designed to prepare students for higher education, professional careers, and responsible citizenship</p>
//                    <p className="p3">The school is affiliated with the National Examinations Board (NEB) and approved by the Ministry of Education, Nepal. It offers Ten Plus Two (+2) programs in Education, Humanities, Management, Science, and Computer Engineering, designed to prepare students for higher education, professional careers, and responsible citizenship</p>
//                    <p className="p4">
// The school maintains a moderate and affordable fee structure and provides scholarships for deserving and economically disadvantaged students, ensuring inclusive and accessible education for all.  Through continuous improvement, innovation, and community involvement, Durgalaxmi Model Secondary School strives to nurture confident, skilled, and responsible individuals ready to meet future challenges.</p>
//             </div>

//         </div>
//         <About/>
//         </div>
    
//     </main>
//     <Footer/>
//     </>
//   )
// }

// export default AcademicsProgram



import React from 'react'
import Navbar from '../Home/Navbar'
import Footer from '../Home/Footer'
import "../Style/about/aboutheader.css"
function AcademicsProgram() {
  return (
    <div>
        <Navbar/>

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

export default AcademicsProgram