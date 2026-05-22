// import {useState,useEffect}from "react";
// import "../Studentslife/css/Activities.css";
// import activityImg from "/src/assets/images/activityImg.jpg";
// import nccImg from "/src/assets/images/ncc.jpg";
// import nccImg2 from "/src/assets/images/ncc2.jpg";
// import Navbar from "../Home/Navbar";
// import Footer from "../Home/Footer";
// import api from '../api/axios'; 
// import { useTranslation } from "react-i18next";

// const Activities = () => {
     


//   const { i18n } = useTranslation();
//   const [activities, setActivities] = useState([]);
//   const [UniformedData, setUniformedData] = useState([])
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     api.get("student_life/activities/")
//       .then((res) => {
//         setActivities(res.data);
//         console.log(res.data);
        
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error(err);
//         setLoading(false);
//       });
//     api.get("student_life/uniformed-activities/")
//       .then((res) => {
//         console.log( res.data);

//         setUniformedData(res.data);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error(err);
//       });
//   }, []);

//   if (loading) return <p>Loading...</p>;

  

//     // const nccData = [
//     //     { title: "National Cadet Corps (NCC)", paragraph: "Basic military training, discipline, leadership, and national service orientation.", img: nccImg },
//     //     { title: "Scouts Program", paragraph: "Outdoor skills, discipline, leadership, and community service training.", img: nccImg2 },
   
//     //      { title: "Scouts Program", paragraph: "Outdoor skills, discipline, leadership, and community service training.", img: nccImg2 },     
//     // ]
//     return (
//         <>
//         <Navbar/>
//         <div className="activities-section">
//             <div className="activities-header">
//                 <h4>Student Life &gt; Activities</h4>
//             </div>

//             <div className="activities-content">
//                 <h2>
//                     <span className="highlight">Activities</span> at Durgalaxmi
//                 </h2>

//                 <p>
//                     Co-curricular programs that develop creativity, confidence,
//                     teamwork, and practical skills beyond the classroom.
//                 </p>

//                 <div className="activities-cards">
//                     {activities.map((activity, index) => (
//                         <div key={index} className="activity-card">
//                             <img src={`${activity.image}`} alt={activity.title} />
//                             <h3>{i18n.language ==='en'?activity.title_en:activity.title_ne}</h3>
//                             <p className="cp">{i18n.language ==='en'?activity.description_en:activity.description_ne}</p>
//                         </div>
                        
//                     ))}
//                 </div>

//                 <div className="NCC">
//                     <h2 className="h2">Uniformed & <span className="highlight">Service-Based Activities</span></h2>

//                     <div className="ncc-cards">
//                         {UniformedData.map((item, index) => (
//                             <div key={index} className="ncc-card">
//                                 <img src={`${item.image}`} alt={item.title} />
//                                 <h3>{i18n.language === 'en'?item.title_en:item.title_ne}</h3>
//                                 <p className="np">{i18n.language === 'en'?item.description_en:item.description_ne}</p>
//                             </div>
//                         ))}
//                     </div>
//                 </div>

//             </div>
//         </div>
//         <Footer/>
//         </>
//     );
// };

// export default Activities;


import { useState, useEffect } from "react";
import styles from "../Studentslife/css/Activities.module.css";
import Navbar from "../Home/Navbar";
import Footer from "../Home/Footer";
import api from "../api/axios";
import { useTranslation } from "react-i18next";

const Activities = () => {
  const { i18n } = useTranslation();
  const [activities, setActivities] = useState([]);
  const [UniformedData, setUniformedData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("student_life/activities/")
      .then((res) => {
        setActivities(res.data);
        console.log(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });

    api
      .get("student_life/uniformed-activities/")
      .then((res) => {
        console.log(res.data);
        setUniformedData(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <>
      <Navbar />
      <div className={styles["activities-section"]}>
        <div className={styles["activities-header"]}>
          <h4>Student Life &gt; Activities</h4>
        </div>

        <div className={styles["activities-content"]}>
          <h2>
            <span className={styles.highlight}>Activities</span> at Durgalaxmi
          </h2>

          <p>
            Co-curricular programs that develop creativity, confidence,
            teamwork, and practical skills beyond the classroom.
          </p>

          <div className={styles["activities-cards"]}>
            {activities.map((activity, index) => (
              <div key={index} className={styles["activity-card"]}>
                <img src={`${activity.image}`} alt={activity.title} />
                <h3>
                  {i18n.language === "en"
                    ? activity.title_en
                    : activity.title_ne}
                </h3>
                <p className={styles.cp}>
                  {i18n.language === "en"
                    ? activity.description_en
                    : activity.description_ne}
                </p>
              </div>
            ))}
          </div>

          <div className={styles.NCC}>
            <h2 className={styles.h2}>
              Uniformed &{" "}
              <span className={styles.highlight}>Service-Based Activities</span>
            </h2>

            <div className={styles["ncc-cards"]}>
              {UniformedData.map((item, index) => (
                <div key={index} className={styles["ncc-card"]}>
                  <img src={`${item.image}`} alt={item.title} />
                  <h3>
                    {i18n.language === "en" ? item.title_en : item.title_ne}
                  </h3>
                  <p className={styles.np}>
                    {i18n.language === "en"
                      ? item.description_en
                      : item.description_ne}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Activities;