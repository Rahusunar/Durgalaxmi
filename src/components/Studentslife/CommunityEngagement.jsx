// import React from 'react'
// import "../Studentslife/css/community.css"
// import activityImg from "/src/assets/images/activityImg.jpg";
// import Navbar from '../Home/Navbar'
// import Footer from '../Home/Footer'
// import { useTranslation } from "react-i18next";
// function CommunityEngagement() {
//     const {i18n} = useTranslation();
//     const CommunityData = [
//         { title: "Cultural Programs", paragraph: "Celebrating diverse festivals and traditions", img: activityImg },
//         { title: "Quizzes and Debates", paragraph: "Improving confidence and communication skills", img: activityImg },
//         { title: "Arts and Creativity", paragraph: "Encouraging imagination and innovation", img: activityImg },
//         { title: "Quizzes and Debates", paragraph: "Improving confidence and communication skills", img: activityImg },
//         { title: "Arts and Creativity", paragraph: "Encouraging imagination and innovation", img: activityImg },
//         { title: "Quizzes and Debates", paragraph: "Improving confidence and communication skills", img: activityImg },
//         { title: "Arts and Creativity", paragraph: "Encouraging imagination and innovation", img: activityImg },
//         { title: "Quizzes and Debates", paragraph: "Improving confidence and communication skills", img: activityImg },
//         { title: "Arts and Creativity", paragraph: "Encouraging imagination and innovation", img: activityImg },
//     ];

//   return (
//     <>
//     <Navbar />
//      <div className="Community-section">
//             <div className="Community-header">
//                 <h4>Student Life &gt; Community Engagement </h4>
//             </div>
//              <div className="Community-content">
//                 <h2> Our<span className='highlight'> Community Engagement Programs </span></h2>
//                 <p>Durgalaxmi Model Secondary School places strong emphasis on physical education and competitive sports as an essential part of holistic student development. The school actively participates in all major inter-school sports competitions, including district, municipal, and regional level events.
//                     <p>
//                         Our students regularly represent the school in prestigious tournaments such as the Rastrapati Running Shield, inter-school athletics meets, and various sports championships organized by educational and sports authorities. Through these platforms, students develop discipline, teamwork, leadership, and competitive spirit.
//                     </p>
//                     <p>
//                         The school also organizes an Annual Sports Day, providing every student the opportunity to participate in track and field events, team sports, and recreational games. This event encourages inclusiveness, physical fitness, and school-wide engagement beyond academics.
//                     </p>
//                     With regular training, dedicated supervision, and structured practice sessions, Durgalaxmi Model Secondary School strives to promote sportsmanship, healthy competition, and excellence in sports alongside academic achievement.</p>
//             </div>
//             <div className="Community">
//                 <h1> List of Programs</h1>
               
//               <div className="Community-cards">
//                     {CommunityData.map((Community, index) => (
//                         <div key={index} className="Community-card">
//                             <img src={Community.img} alt={i18n.language ==='en'?Community.title_en:Community.title_ne} />
//                             <h3>{i18n.language ==='en'?Community.title_en:Community.title_ne}</h3>
//                             <p className="cp">{i18n.language ==='en'?Community.paragraph_en:Community.paragraph_ne}</p>
//                         </div>
                        
//                     ))}
//                 </div>

//                     </div>
//             </div>
//     <Footer />
//     </>
//   )
// }

// export default CommunityEngagement


import React from 'react'
import styles from "../Studentslife/css/community.module.css"
import activityImg from "/src/assets/images/activityImg.jpg";
import Navbar from '../Home/Navbar'
import Footer from '../Home/Footer'
import { useTranslation } from "react-i18next";

function CommunityEngagement() {
    const { i18n } = useTranslation();
    const CommunityData = [
        { title: "Cultural Programs", paragraph: "Celebrating diverse festivals and traditions", img: activityImg },
        { title: "Quizzes and Debates", paragraph: "Improving confidence and communication skills", img: activityImg },
        { title: "Arts and Creativity", paragraph: "Encouraging imagination and innovation", img: activityImg },
        { title: "Quizzes and Debates", paragraph: "Improving confidence and communication skills", img: activityImg },
        { title: "Arts and Creativity", paragraph: "Encouraging imagination and innovation", img: activityImg },
        { title: "Quizzes and Debates", paragraph: "Improving confidence and communication skills", img: activityImg },
        { title: "Arts and Creativity", paragraph: "Encouraging imagination and innovation", img: activityImg },
        { title: "Quizzes and Debates", paragraph: "Improving confidence and communication skills", img: activityImg },
        { title: "Arts and Creativity", paragraph: "Encouraging imagination and innovation", img: activityImg },
    ];

  return (
    <>
    <Navbar />
     <div className={styles["Community-section"]}>
            <div className={styles["Community-header"]}>
                <h4>Student Life &gt; Community Engagement </h4>
            </div>
             <div className={styles["Community-content"]}>
                <h2> Our<span className={styles.highlight}> Community Engagement Programs </span></h2>
                <p>Durgalaxmi Model Secondary School places strong emphasis on physical education and competitive sports as an essential part of holistic student development. The school actively participates in all major inter-school sports competitions, including district, municipal, and regional level events.
                    <p>
                        Our students regularly represent the school in prestigious tournaments such as the Rastrapati Running Shield, inter-school athletics meets, and various sports championships organized by educational and sports authorities. Through these platforms, students develop discipline, teamwork, leadership, and competitive spirit.
                    </p>
                    <p>
                        The school also organizes an Annual Sports Day, providing every student the opportunity to participate in track and field events, team sports, and recreational games. This event encourages inclusiveness, physical fitness, and school-wide engagement beyond academics.
                    </p>
                    With regular training, dedicated supervision, and structured practice sessions, Durgalaxmi Model Secondary School strives to promote sportsmanship, healthy competition, and excellence in sports alongside academic achievement.</p>
            </div>
            <div className={styles["Community"]}>
                <h1> List of Programs</h1>
               
              <div className={styles["Community-cards"]}>
                    {CommunityData.map((Community, index) => (
                        <div key={index} className={styles["Community-card"]}>
                            <img src={Community.img} alt={i18n.language ==='en'?Community.title_en:Community.title_ne} />
                            <h3>{i18n.language ==='en'?Community.title_en:Community.title_ne}</h3>
                            <p className={styles.cp}>{i18n.language ==='en'?Community.paragraph_en:Community.paragraph_ne}</p>
                        </div>
                        
                    ))}
                </div>

                    </div>
            </div>
    <Footer />
    </>
  )
}

export default CommunityEngagement