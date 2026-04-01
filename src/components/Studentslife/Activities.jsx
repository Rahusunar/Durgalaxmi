import {useState,useEffect}from "react";
import "../Studentslife/css/Activities.css";
import activityImg from "/src/assets/images/activityImg.jpg";
import nccImg from "/src/assets/images/ncc.jpg";
import nccImg2 from "/src/assets/images/ncc2.jpg";
import Navbar from "../Home/Navbar";
import Footer from "../Home/Footer";
import api from '../api/axios'; 
import { useTranslation } from "react-i18next";

const Activities = () => {
     


  const { i18n } = useTranslation();
  const [activities, setActivities] = useState([]);
  const [UniformedData, setUniformedData] = useState([])
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("student_life/activities/")
      .then((res) => {
        setActivities(res.data);
        console.log(res.data);
        
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
    api.get("student_life/uniformed-activities/")
      .then((res) => {
        console.log( res.data);

        setUniformedData(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  if (loading) return <p>Loading...</p>;

  

    // const nccData = [
    //     { title: "National Cadet Corps (NCC)", paragraph: "Basic military training, discipline, leadership, and national service orientation.", img: nccImg },
    //     { title: "Scouts Program", paragraph: "Outdoor skills, discipline, leadership, and community service training.", img: nccImg2 },
   
    //      { title: "Scouts Program", paragraph: "Outdoor skills, discipline, leadership, and community service training.", img: nccImg2 },     
    // ]
    return (
        <>
        <Navbar/>
        <div className="activities-section">
            <div className="activities-header">
                <h4>Student Life &gt; Activities</h4>
            </div>

            <div className="activities-content">
                <h2>
                    <span className="highlight">Activities</span> at Durgalaxmi
                </h2>

                <p>
                    Co-curricular programs that develop creativity, confidence,
                    teamwork, and practical skills beyond the classroom.
                </p>

                <div className="activities-cards">
                    {activities.map((activity, index) => (
                        <div key={index} className="activity-card">
                            <img src={`${activity.image}`} alt={activity.title} />
                            <h3>{i18n.language ==='en'?activity.title_en:activity.title_ne}</h3>
                            <p className="cp">{i18n.language ==='en'?activity.description_en:activity.description_ne}</p>
                        </div>
                        
                    ))}
                </div>

                <div className="NCC">
                    <h2 className="h2">Uniformed & <span className="highlight">Service-Based Activities</span></h2>

                    <div className="ncc-cards">
                        {UniformedData.map((item, index) => (
                            <div key={index} className="ncc-card">
                                <img src={`${item.image}`} alt={item.title} />
                                <h3>{i18n.language === 'en'?item.title_en:item.title_ne}</h3>
                                <p className="np">{i18n.language === 'en'?item.description_en:item.description_ne}</p>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
        <Footer/>
        </>
    );
};

export default Activities;



// import { useState, useEffect } from "react";
// import { useTranslation } from "react-i18next";
// import "../Studentslife/css/Activities.css";
// import Navbar from "../Home/Navbar";
// import Footer from "../Home/Footer";
// import api from '../api/axios'; 

// const Activities = () => {
//   const { t, i18n } = useTranslation();
//   const [activities, setActivities] = useState([]);
//   const [uniformedData, setUniformedData] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // Fetch data function
//   const fetchData = async () => {
//     setLoading(true);
//     try {
//       const [activitiesRes, uniformedRes] = await Promise.all([
//         api.get("student_life/activities/"),
//         api.get("student_life/uniformed-activities/"),
//       ]);

//       setActivities(activitiesRes.data);
//       setUniformedData(uniformedRes.data);
//       setLoading(false);
//     } catch (err) {
//       console.error(err);
//       setLoading(false);
//     }
//   };

//   // Fetch data on mount and whenever language changes
//   useEffect(() => {
//     fetchData();

//     // Listen for language change
//     const onLanguageChanged = () => fetchData();
//     i18n.on("languageChanged", onLanguageChanged);

//     // Cleanup listener on unmount
//     return () => {
//       i18n.off("languageChanged", onLanguageChanged);
//     };
//   }, [i18n]);

//   if (loading) return <p>{t("loading")}...</p>;

//   return (
//     <>
//       <Navbar/>
//       <div className="activities-section">
//         <div className="activities-header">
//           <h4>{t("studentLife")} &gt; {t("activities")}</h4>
//         </div>

//         <div className="activities-content">
//           <h2>
//             <span className="highlight">{t("activities")}</span> {t("atSchool", { school: "Durgalaxmi" })}
//           </h2>

//           <p>{t("activitiesDescription")}</p>

//           <div className="activities-cards">
//             {activities.map((activity, index) => (
//               <div key={index} className="activity-card">
//                 <img src={`${activity.image}`} alt={activity.title} />
//                 <h3>{activity.title}</h3>
//                 <p className="cp">{activity.description}</p>
//               </div>
//             ))}
//           </div>

//           <div className="NCC">
//             <h2 className="h2">{t("uniformedService")}</h2>
//             <div className="ncc-cards">
//               {uniformedData.map((item, index) => (
//                 <div key={index} className="ncc-card">
//                   <img src={`${item.image}`} alt={item.title} />
//                   <h3>{item.title}</h3>
//                   <p className="np">{item.description}</p>
//                 </div>
//               ))}
//             </div>
//           </div>

//         </div>
//       </div>
//       <Footer/>
//     </>
//   );
// };

// export default Activities;