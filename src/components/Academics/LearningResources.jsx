// import React from 'react'
// import styles from './Component.module.css';
// import Navbar from '../Home/Navbar'
// import Footer from '../Home/Footer'
// import Top from '../Top'
// function learningResources() {
//   return (
//        <div>
//         <Navbar/>
//         <Top title={'Learning Resources'}/>
//       <div className={styles.container}>
//       <h1 className={styles.title}>Download Center</h1>
//       <div className={styles.search}>
//         <input type="text" placeholder="What you want?" className={styles.searchInput} />
//         <button className={styles.searchButton}>
//           <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
//             <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z" fill="#666666"/>
//           </svg>
//         </button>
//       </div>
//       <table className={styles.table}>
//         <thead>
//           <tr>
//             <th>S.N</th>
//             <th>Class</th>
//             <th>Title</th>
//             <th>File</th>
//           </tr>
//         </thead>
//         <tbody>
//           <tr>
//             <td>01</td>
//             <td>9</td>
//             <td>Matter of Husbands Summary</td>
//             <td>
//               <button className={styles.viewButton}>Click to view</button>
//               <button className={styles.downloadButton}>Click to download</button>
//             </td>
//           </tr>
//           <tr>
//             <td>01</td>
//             <td>9</td>
//             <td>NEB XI & XII Complete Syllabus</td>
//             <td>
//               <button className={styles.viewButton}>Click to view</button>
//               <button className={styles.downloadButton}>Click to download</button>
//             </td>
//           </tr>
//           <tr>
//             <td>01</td>
//             <td>9</td>
//             <td>NEB XI & XII Complete Syllabus</td>
//             <td>
//               <button className={styles.viewButton}>Click to view</button>
//               <button className={styles.downloadButton}>Click to download</button>
//             </td>
//           </tr>
//           <tr>
//             <td>01</td>
//             <td>9</td>
//             <td>NEB XI & XII Complete Syllabus</td>
//             <td>
//               <button className={styles.viewButton}>Click to view</button>
//               <button className={styles.downloadButton}>Click to download</button>
//             </td>
//           </tr>
//           <tr>
//             <td>01</td>
//             <td>9</td>
//             <td>NEB XI & XII Complete Syllabus</td>
//             <td>
//               <button className={styles.viewButton}>Click to view</button>
//               <button className={styles.downloadButton}>Click to download</button>
//             </td>
//           </tr>
//         </tbody>
//       </table>
//     </div>
//     <Footer/>
//     </div>
//   )
// }

// export default learningResources




import React, { useEffect, useState } from 'react';
import styles from './Component.module.css';
import Navbar from '../Home/Navbar';
import Footer from '../Home/Footer';
import Top from '../Top';
import config from '../../config';
import { useTranslation } from "react-i18next";
import "../Style/about/aboutheader.css"
function LearningResources() {
  const BaseApi = config.BASE_URL;
  const { t,i18n} = useTranslation();
  const [resources, setResources] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  // Fetch data from API when component mounts
  useEffect(() => {
    const fetchResources = async () => {
      try {
        const response = await fetch(`${config.BASE_URL}/Academics/learning-resources/`);
        const data = await response.json();
        setResources(data);
      } catch (error) {
        console.error("Error fetching resources:", error);
      }
    };
    fetchResources();
  }, []);

  // Filter resources based on search term (by class_name_en or title_en)
  const filteredResources = resources.filter(item => {
    const searchLower = searchTerm.toLowerCase();
    return (
      item.class_name_en.toLowerCase().includes(searchLower) ||
      item.title_en.toLowerCase().includes(searchLower)
    );
  });

  // Open PDF in new tab using fetch and Blob
  const handleView = async (filePath) => {
    try {
      const response = await fetch(filePath);
      const blob = await response.blob();
      const fileURL = URL.createObjectURL(blob);
      window.open(fileURL, '_blank');
    } catch (error) {
      console.error("Error opening PDF:", error);
    }
  };

  // Download PDF using fetch and Blob
  const handleDownload = async (filePath) => {
    try {
      const response = await fetch(filePath);
      const blob = await response.blob();
      const fileURL = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = fileURL;
      // Extract filename from path or use a default
      a.download = filePath.split('/').pop() || 'file.pdf';
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (error) {
      console.error("Error downloading PDF:", error);
    }
  };

  return (
    <div>
      <Navbar />
       <div className="introduction-header">
          <h4>Learning Resources </h4>
        </div>
      {/* <Top title="Learning Resources" /> */}
      <div className={styles.container}>
        <h1 className={styles.title}>{t("Academic.LearningResources.DownloadCenter")}</h1>
        <div className={styles.search}>
          <input
            type="text"
            placeholder={t("Academic.LearningResources.What you want?")}
            className={styles.searchInput}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className={styles.searchButton}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M11.742 10.344a6.5 6.5 0 111.398-1.398l3.85 3.85a1 1 0 01-1.414 1.414l-3.85-3.85zM12 6.5a5.5 5.5 0 10-11 0 5.5 5.5 0 0011 0z"
                fill="#666666"
              />
            </svg>
          </button>
        </div>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>S.N</th>
              <th>{t("Academic.LearningResources.Class")}</th>
              <th>{t("Academic.LearningResources.Title")}</th>
              <th>{t("Academic.LearningResources.File")}</th>
              
            </tr>
          </thead>
          <tbody>
            {filteredResources.map((item, index) => (
              <tr key={index}>
                <td>{String(i18n.language==='en'?item.sn_en:item.sn_ne).padStart(2, '0')}</td>
                <td>{i18n.language==='en'?item.class_name_en:item.class_name_ne}</td>
                <td>{i18n.language==='en'?item.title_en:item.title_ne}</td>
                <td>
                  <button
                    className={styles.viewButton}
                    onClick={() => handleView(`${BaseApi}${item.pdf_file}`)}
                  >
                    {t("Academic.LearningResources.Click to view")}
                  </button>
                  <button
                    className={styles.downloadButton}
                    onClick={() => handleDownload(`${BaseApi}${item.pdf_file}`)}
                  > 
                    {t("Academic.LearningResources.Click to download")}
                    
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Footer />
    </div>
  );
}

export default LearningResources;
