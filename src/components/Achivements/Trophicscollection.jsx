// import React from 'react'
// import Navbar from '../Home/Navbar'
// import Footer from '../Home/Footer'
// import "../Achivements/css/Trophicscollection.module.css"
// import trophis from "/src/assets/images/trophis.png"
// import trophis1 from "/src/assets/images/trophis1.jpg"
// import trophis2 from "/src/assets/images/trophis2.jpg"
// import trophis3 from "/src/assets/images/trophis3.jpg"
// import { useEffect } from 'react'
// import axios from 'axios'
// import { useState } from 'react'
// import { useTranslation } from "react-i18next";
// import config from "../../config";
// function Trophicscollection() {
//     const {i18n} = useTranslation(); 
//     const TrophicsData = [
//         { paragraph: "Runner Up Municipality Cricket Championship 2025", img: trophis },
//         { paragraph: "Encouraging imagination and innovation", img: trophis1 },
//         { paragraph: "Pushpanjani Under 10 Class Cricket Tournament Champions", img: trophis2 },
//         { paragraph: "Winner of Rastrapati Running Shield Championship 2082", img: trophis3 },
//         { paragraph: "Runner Up Municipality Cricket Championship 2025", img: trophis },
//         { paragraph: "Encouraging imagination and innovation", img: trophis1 },
//         { paragraph: "Pushpanjani Under 10 Class Cricket Tournament Champions", img: trophis2 },
//         { paragraph: "Winner of Rastrapati Running Shield Championship 2082", img: trophis3 },
//         { paragraph: "Runner Up Municipality Cricket Championship 2025", img: trophis },
//         { paragraph: "Encouraging imagination and innovation", img: trophis1 },
//         { paragraph: "Pushpanjani Under 10 Class Cricket Tournament Champions", img: trophis2 },
//         { paragraph: "Winner of Rastrapati Running Shield Championship 2082", img: trophis3 },
//         { paragraph: "Pushpanjani Under 10 Class Cricket Tournament Champions", img: trophis2 },
//         { paragraph: "Winner of Rastrapati Running Shield Championship 2082", img: trophis3 },

//     ];
//     const [Trophies, setTrophies] = useState([])
//     useEffect(() => {
        
//       axios.get(`${config.BASE_URL}/achievements/Trophies/`).then((res)=>{
//         console.log(res.data)
//         setTrophies(res.data)

//       })
//     }, [])
    
//     return (
//         <>
//             <Navbar />
//             <div className="Trophics-section">

//                 <div className="introduction-header">
//                     <h4>Achievements &gt; Trophies Collection</h4>
//                     <img src="" alt="" />
//                 </div>
//                 <div className="Trophics-content">
//                     <h2>
//                         Our <span className="highlight"> Trophics Collection</span>
//                     </h2>

//                     <p>
//                         Our trophies reflect consistent excellence and competitive success.
//                     </p>

//                     <div className="Trophics-cards">
//                         {Trophies.map((Trophics, index) => (
//                             <div key={index} className="Trophics-card">
//                                 <img src={`${config.BASE_URL}${Trophics.image}`} alt={Trophics.title} />
//                                 <p className="cp">{i18n.language ==='en'?Trophics. title_en:Trophics. title_ne}</p>
//                             </div>

//                         ))}
//                     </div>

//                 </div>
//             </div>

//             <Footer />
//         </>
//     )
// }

// export default Trophicscollection


import React, { useEffect, useState } from "react";
import Navbar from "../Home/Navbar";
import Footer from "../Home/Footer";
import styles from "../Achivements/css/Trophicscollection.module.css";
import axios from "axios";
import { useTranslation } from "react-i18next";
import config from "../../config";
import '../Style/about/aboutheader.css'
function Trophicscollection() {
  const { i18n } = useTranslation();

  const [Trophies, setTrophies] = useState([]);

  useEffect(() => {
    axios
      .get(`${config.BASE_URL}/achievements/Trophies/`)
      .then((res) => {
        console.log(res.data);
        setTrophies(res.data);
      });
  }, []);

  return (
    <>
      <Navbar />

      <div className={styles["Trophics-section"]}>
        <div className={"introduction-header"}>
          <h4>Achievements &gt; Trophies Collection</h4>
        </div>

        <div className={styles["Trophics-content"]}>
          <h2>
            Our <span className={styles.highlight}>Trophics Collection</span>
          </h2>

          <p>Our trophies reflect consistent excellence and competitive success.</p>

          <div className={styles["Trophics-cards"]}>
            {Trophies.map((Trophics, index) => (
              <div key={index} className={styles["Trophics-card"]}>
                <img
                  src={`${config.BASE_URL}${Trophics.image}`}
                  alt={Trophics.title}
                />

                <p className={styles.cp}>
                  {i18n.language === "en"
                    ? Trophics.title_en
                    : Trophics.title_ne}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Trophicscollection;