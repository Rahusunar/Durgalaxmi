// import React from 'react'
// import Top from '../Top'
// import Navbar from '../Home/Navbar'
// import Footer from '../Home/Footer'
// import '../Style/Academics/Evaluation.scss'
// function EvaluationGrading() {
//   return (
//     <>
//     <Navbar/>
//     <Top title={'Evaluation & Grading'}/>
//     <div className="EvaluationContainer">
//         <div className="first">
//             <h1>Evaluation & Grading</h1>

//         </div>
//         <div className="second">
//             <p>At Durgalaxmi Model Secondary School, we evaluate and grade students strictly in accordance with the rules and guidelines set by the National Examination Board (NEB). Our assessment system is designed to fairly measure academic performance, practical skills, and overall development, ensuring transparency, consistency, and support for every student’s learning journey.</p>

//         </div>
//         <div className="third">
//             <p>Here’s the detailed document regarding evaluation and grading:</p>

//         </div>
//         <div className="fourth">
//             <button>
//                 <i class="ri-arrow-down-line"></i>
//                 Download
//             </button>
//             <button>
//                 Preview

//             </button>
//         </div>
//     </div>
//     <Footer/>
//     </>
//   )
// }

// export default EvaluationGrading



// import React, { useEffect, useState } from 'react';
// import Top from '../Top';
// import Navbar from '../Home/Navbar';
// import Footer from '../Home/Footer';
// import '../Style/Academics/Evaluation.scss';
// import { useTranslation } from "react-i18next";
// import config from '../../config';
// const API_BASE = config.BASE_URL;
// const API_ENDPOINT = `${API_BASE}/Academics/evaluation-grading/`;

// function getFullUrl(path) {
//   if (!path) return null;
//   if (path.startsWith('http://') || path.startsWith('https://')) return path;
//   return `${API_BASE}${path}`;
// }

// function extractFilename(path) {
//   if (!path) return 'file.pdf';
//   const segs = path.split('/');
//   return segs[segs.length - 1] || 'file.pdf';
// }

// export default function EvaluationGrading() {
//   const [item, setItem] = useState(null);
//    const { t,i18n} = useTranslation();
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     let mounted = true;
//     async function fetchData() {
//       try {
//         setLoading(true);
//         const res = await fetch(API_ENDPOINT);
//         if (!res.ok) throw new Error(`API returned ${res.status}`);
//         const data = await res.json();
//         if (mounted) setItem(Array.isArray(data) && data.length > 0 ? data[0] : null);
//       } catch (err) {
//         console.error('Failed to fetch evaluation data', err);
//         if (mounted) setError(err.message || 'Unknown error');
//       } finally {
//         if (mounted) setLoading(false);
//       }
//     }
//     fetchData();
//     return () => (mounted = false);
//   }, []);

//   async function handlePreview() {
//     if (!item?.pdf_file) return alert('No PDF available');
//     try {
//       const url = getFullUrl(item.pdf_file);
//       const res = await fetch(url);
//       if (!res.ok) throw new Error('Failed to fetch file');
//       const blob = await res.blob();
//       const blobUrl = URL.createObjectURL(blob);
//       window.open(blobUrl, '_blank', 'noopener,noreferrer');
//       setTimeout(() => URL.revokeObjectURL(blobUrl), 60 * 1000);
//     } catch (err) {
//       console.error('Preview error', err);
//       alert('Could not preview file. Check console for details.');
//     }
//   }

//   async function handleDownload() {
//     if (!item?.pdf_file) return alert('No PDF available');
//     try {
//       const url = getFullUrl(item.pdf_file);
//       const res = await fetch(url);
//       if (!res.ok) throw new Error('Failed to fetch file');
//       const blob = await res.blob();
//       const blobUrl = URL.createObjectURL(blob);
//       const a = document.createElement('a');
//       a.href = blobUrl;
//       a.download = extractFilename(item.pdf_file);
//       document.body.appendChild(a);
//       a.click();
//       a.remove();
//       setTimeout(() => URL.revokeObjectURL(blobUrl), 60 * 1000);
//     } catch (err) {
//       console.error('Download error', err);
//       alert('Could not download file. Check console for details.');
//     }
//   }

//   return (
//     <>
//       <Navbar />
//       <div className="introduction-header">
//           <h4  >Evaluation & Grading </h4>
//         </div>
//       {/* <Top title={'Evaluation & Grading'} /> */}
//       <div className="EvaluationContainer">
//         <div className="first">
//           <h1>{item ? (i18n.language ==='en' ? item.title_en : item.title_ne) : 'Evaluation & Grading'}</h1>
       
//         </div>

//         <div className="second">
//           {loading ? (
//             <p>Loading...</p>
//           ) : error ? (
//             <p style={{ color: 'red' }}>Error: {error}</p>
//           ) : item ? (
//             <p>{i18n.language === 'en' ? item.description_en : item.description_ne}</p>
//           ) : (
//             <p>No data available.</p>
//           )}
//         </div>

//         <div className="third">
//           <p>{i18n.language ==='en'?"Here’s the detailed document regarding evaluation and grading:":"मूल्याङ्कन र ग्रेडिङ सम्बन्धी विस्तृत कागजात यहाँ छ:"}</p>
//         </div>

//         <div className="fourth">
//           <button onClick={handleDownload} style={{ marginRight: 12 }}>
//             <i className="ri-arrow-down-line" /> {i18n.language==='en'?"Download":"डाउनलोड गर्नुहोस्"}
//           </button>
//           <button onClick={handlePreview}>{i18n.language==='en'?"Preview":"पूर्वावलोकन"}</button>
//         </div>
//       </div>
//       <Footer />
//     </>
//   );
// }


import React, { useEffect, useState } from 'react';
import Navbar from '../Home/Navbar';
import Footer from '../Home/Footer';
import styles from '../Style/Academics/Evaluation.module.css';
import { useTranslation } from "react-i18next";
import config from '../../config';
import "../Style/about/aboutheader.css"
const API_BASE = config.BASE_URL;
const API_ENDPOINT = `${API_BASE}/Academics/evaluation-grading/`;

function getFullUrl(path) {
  if (!path) return null;
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  return `${API_BASE}${path}`;
}

function extractFilename(path) {
  if (!path) return 'file.pdf';
  const segs = path.split('/');
  return segs[segs.length - 1] || 'file.pdf';
}

export default function EvaluationGrading() {
  const [item, setItem] = useState(null);
  const { t, i18n } = useTranslation();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;

    async function fetchData() {
      try {
        setLoading(true);
        const res = await fetch(API_ENDPOINT);
        if (!res.ok) throw new Error(`API returned ${res.status}`);
        const data = await res.json();
        if (mounted) setItem(Array.isArray(data) && data.length > 0 ? data[0] : null);
      } catch (err) {
        console.error('Failed to fetch evaluation data', err);
        if (mounted) setError(err.message || 'Unknown error');
      } finally {
        if (mounted) setLoading(false);
      }
    }

    fetchData();
    return () => {
      mounted = false;
    };
  }, []);

  async function handlePreview() {
    if (!item?.pdf_file) return alert('No PDF available');
    try {
      const url = getFullUrl(item.pdf_file);
      const res = await fetch(url);
      if (!res.ok) throw new Error('Failed to fetch file');
      const blob = await res.blob();
      const blobUrl = URL.createObjectURL(blob);
      window.open(blobUrl, '_blank', 'noopener,noreferrer');
      setTimeout(() => URL.revokeObjectURL(blobUrl), 60 * 1000);
    } catch (err) {
      console.error('Preview error', err);
      alert('Could not preview file. Check console for details.');
    }
  }

  async function handleDownload() {
    if (!item?.pdf_file) return alert('No PDF available');
    try {
      const url = getFullUrl(item.pdf_file);
      const res = await fetch(url);
      if (!res.ok) throw new Error('Failed to fetch file');
      const blob = await res.blob();
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = extractFilename(item.pdf_file);
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(blobUrl), 60 * 1000);
    } catch (err) {
      console.error('Download error', err);
      alert('Could not download file. Check console for details.');
    }
  }

  return (
    <>
      <Navbar />

      <div className="introduction-header">
        <h4>Evaluation & Grading</h4>
      </div>

      <div className={styles.EvaluationContainer}>
        <div className={styles.first}>
          <h1>
            {item ? (i18n.language === 'en' ? item.title_en : item.title_ne) : 'Evaluation & Grading'}
          </h1>
        </div>

        <div className={styles.second}>
          {loading ? (
            <p>Loading...</p>
          ) : error ? (
            <p style={{ color: 'red' }}>Error: {error}</p>
          ) : item ? (
            <p>{i18n.language === 'en' ? item.description_en : item.description_ne}</p>
          ) : (
            <p>No data available.</p>
          )}
        </div>

        <div className={styles.third}>
          <p>
            {i18n.language === 'en'
              ? "Here’s the detailed document regarding evaluation and grading:"
              : "मूल्याङ्कन र ग्रेडिङ सम्बन्धी विस्तृत कागजात यहाँ छ:"}
          </p>
        </div>

        <div className={styles.fourth}>
          <button onClick={handleDownload} style={{ marginRight: 12 }}>
            <i className="ri-arrow-down-line" /> {i18n.language === 'en' ? "Download" : "डाउनलोड गर्नुहोस्"}
          </button>
          <button onClick={handlePreview}>
            {i18n.language === 'en' ? "Preview" : "पूर्वावलोकन"}
          </button>
        </div>
      </div>

      <Footer />
    </>
  );
}