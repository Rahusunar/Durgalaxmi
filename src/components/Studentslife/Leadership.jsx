// import {useState,useEffect} from "react";
// import "../Studentslife/css/leadership.module.css";

// import Navbar from "../Home/Navbar";
// import Footer from "../Home/Footer";
// import api from '../api/axios';
// import { useTranslation } from "react-i18next";

// function Leadership() {
//   const {i18n} = useTranslation(); 
//   const [SchoolCap, setSchoolCap] = useState([])
//   const [HouseLeaders, setHouseLeaders] = useState([])
//   const [loading, setLoading] = useState(true);
//     useEffect(() => {
//     api.get("student_life/school-captains/")
//       .then((res) => {
//         setSchoolCap(res.data);
//         console.log(res.data);
//         setLoading(false);})
//       .catch((err) => {
//         console.error(err);
//         setLoading(false);
//     })
//     api.get("student_life/house-captains")
//       .then((res) => {
//         setHouseLeaders(res.data);
//         console.log(res.data);
//         setLoading(false);})
//       .catch((err) => {
//         console.error(err);
//         setLoading(false);
//     })


//      }, []);

//   return (
//     <>
//       <Navbar />
//       <div className="Leadership-section">


//         <div className="Leaders-header">
//           <h4>Student Life &gt; Leadership</h4>
//         </div>

//         <div className="leadership-container">


//           <div className="studentleader-section">
//             <h1>
//               Student <span className="highlights">Leaders</span>
//             </h1>
//             <p>Leadership, responsibility, and school spirit.</p>

//             <div className="Leader-cards">
//               {SchoolCap.map((item,index)=>{
//                 return(
//                   <>
//                   <div className="Leaders-card" key={index}>
//                     <div className="yellow-line"></div>
//                     <div className="leader-img">
//                       <img src={`${item.image}`} alt={item.name} />
//                     </div>
//                     <h2>{i18n.language ==='en'?item.name_en:item.name_ne}</h2>
//                     <p>{i18n.language ==='en'?item.position_en:item.position_ne}</p>
//                   </div>
//                   </>
//                 )
//               })}
//               {/* <div className="Leaders-card">
//                 <div className="yellow-line"></div>
//                 <div className="leader-img">
//                   <img
//                     src="https://scontent.fbwa5-2.fna.fbcdn.net/v/t39.30808-6/474951993_588425877445509_6909596078545562760_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=a5f93a&_nc_eui2=AeHaMI3JSVh48gmwJcEAr3f9kTUeZ-X38f6RNR5n5ffx_s1U3UFvmoR0-VkEe3Z0iuNnCqyosG2G0FMjdnwV3lyI&_nc_ohc=gmdJ6MLl814Q7kNvwF7eiV-&_nc_oc=AdlJzTR7LDKkqUqmjC5KxeWNzxqZ13dKzyaXGkCEXwDg1i9Z9JFN8Mnp0SnLjABDKV8&_nc_zt=23&_nc_ht=scontent.fbwa5-2.fna&_nc_gid=cTPlam130GTZJGupABIC5g&oh=00_Afun-Ir4oRVufdB3MZ1DwBkymF_adl_X5q756Gtp1kpL6g&oe=698E89CF"
//                     alt="Leader"
//                   />
//                 </div>
//                 <h2>Khem Raj Bhatta</h2>
//                 <p>School Captain</p>
//               </div>


//               <div className="Leaders-card">
//                 <div className="yellow-line"></div>
//                 <div className="leader-img">
//                   <img
//                     src="https://scontent.fbwa5-1.fna.fbcdn.net/v/t39.30808-6/482222205_620734234214673_5680312258566365712_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=a5f93a&_nc_eui2=AeFLcTiQu9W3MjNUbdcyavd9tI0n2fsQ9120jSfZ-xD3XTGtx1iglOGqXkq92yDXGc9IJrBsSVQo8DY_5h55uCCc&_nc_ohc=GHREunzV_kQQ7kNvwETHZfj&_nc_oc=AdliewzyUKWfKgA9t9lzLygxHnSpd8gJ36ZbDNBb4x3-gJcoFbNpvTaUvS9jpkOJVYo&_nc_zt=23&_nc_ht=scontent.fbwa5-1.fna&_nc_gid=qlv9WwkNqGk5ya-47B4HiQ&oh=00_AfubKLV3Z8vIFTReuVqhdRGKoE8rvtxBMCZkhBY-nE4znw&oe=698EA7F2"
//                     alt="Leader"
//                   />
//                 </div>
//                 <h2>Leader Name</h2>
//                 <p>Position</p>
//               </div> */}

//             </div>
//           </div>


//           <div className="student-sidebar">
//             <div className="sidebar-box">
//               <div className="sidebar-title">Student Life</div>

//               <ul>
//                 <li className="active"><a href="/StudentLife/Activities">Activities</a></li>
//                 <li className="active"><a href="/StudentLife/Sports">Sports</a></li>
//                 <li className="active"><a href="/StudentLife/Leadership">Leadership</a></li>
//                 <li className="active"><a href="/StudentLife/Facilities">Facilities</a></li>
//                 <li className="active"><a href="/StudentLife/CommunityEngagement">Community Engagement</a></li>
//               </ul>
//             </div>
//           </div>

//         </div>


//         <div className="HouseLeadership-section">
//           <h1>Clubs and House Leadership</h1>
//           {HouseLeaders.map((item,index)=>{
//             return(
//               <>
//                 <div className="HouseLeader-card" key={index}>
//               <div className="house-yellow-line"></div>

//               <div className="house-leader-img">
//                 <img
//                   src={item.image}
//                   alt="Leader"
//                 />
//               </div>

//               <h2>{i18n.language ==='en'?item.captain_name_en:item.captain_name_ne}</h2>
//               <p>{i18n.language ==='en'?item.position_en:item.position_ne}</p>
//               <p className="club-name">{i18n.language ==='en'?item.Clubs_And_House_Name_en:item.Clubs_And_House_Name_ne}</p>
//             </div>

//               </>
//             )
//           })}
//           <div className="HouseLeader-cards">

//             <div className="HouseLeader-card">
//               <div className="house-yellow-line"></div>

//               <div className="house-leader-img">
//                 <img
//                   src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
//                   alt="Leader"
//                 />
//               </div>

//               <h2>House Leader 1</h2>
//               <p>Captain</p>
//               <p className="club-name">Sports Club</p>
//             </div>
//             <div className="HouseLeader-card">
//               <div className="house-yellow-line"></div>

//               <div className="house-leader-img">
//                 <img
//                   src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
//                   alt="Leader"
//                 />
//               </div>

//               <h2>House Leader 1</h2>
//               <p>Captain</p>
//               <p className="club-name">Sports Club</p>
//             </div> <div className="HouseLeader-card">
//               <div className="house-yellow-line"></div>

//               <div className="house-leader-img">
//                 <img
//                   src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
//                   alt="Leader"
//                 />
//               </div>

//               <h2>House Leader 1</h2>
//               <p>Captain</p>
//               <p className="club-name">Sports Club</p>
//             </div> <div className="HouseLeader-card">
//               <div className="house-yellow-line"></div>

//               <div className="house-leader-img">
//                 <img
//                   src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
//                   alt="Leader"
//                 />
//               </div>

//               <h2>House Leader 1</h2>
//               <p>Captain</p>
//               <p className="club-name">Sports Club</p>
//             </div>

//             <div className="HouseLeader-card">
//               <div className="house-yellow-line"></div>

//               <div className="house-leader-img">
//                 <img
//                   src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
//                   alt="Leader"
//                 />
//               </div>

//               <h2>House Leader 2</h2>
//               <p>Vice Captain</p>
//               <p className="club-name">Sports Club</p>
//             </div>

//             <div className="HouseLeader-card">
//               <div className="house-yellow-line"></div>

//               <div className="house-leader-img">
//                 <img
//                   src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
//                   alt="Leader"
//                 />
//               </div>

//               <h2>House Leader 3</h2>
//               <p>Captain</p>
//               <p className="club-name">Sports Club</p>
//             </div>

//             <div className="HouseLeader-card">
//               <div className="house-yellow-line"></div>

//               <div className="house-leader-img">
//                 <img
//                   src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
//                   alt="Leader"
//                 />
//               </div>

//               <h2>House Leader 4</h2>
//               <p>Vice Captain</p>
//               <p className="club-name">Sports Club</p>
//             </div>

//             <div className="HouseLeader-card">
//               <div className="house-yellow-line"></div>

//               <div className="house-leader-img">
//                 <img
//                   src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
//                   alt="Leader"
//                 />
//               </div>

//               <h2>House Leader 5</h2>
//               <p>Captain</p>
//               <p className="club-name">Sports Club</p>
//             </div>

//             <div className="HouseLeader-card">
//               <div className="house-yellow-line"></div>

//               <div className="house-leader-img">
//                 <img
//                   src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
//                   alt="Leader"
//                 />
//               </div>

//               <h2>House Leader 6</h2>
//               <p>Vice Captain</p>
//               <p className="club-name">Sports Club</p>
//             </div>

//           </div>
//         </div>

//       </div>
//       <Footer />
//     </>
//   );
// }

// export default Leadership;



import { useState, useEffect } from "react";
import styles from "../Studentslife/css/leadership.module.css";

import Navbar from "../Home/Navbar";
import Footer from "../Home/Footer";
import api from "../api/axios";
import { useTranslation } from "react-i18next";

function Leadership() {
  const { i18n } = useTranslation();
  const [SchoolCap, setSchoolCap] = useState([]);
  const [HouseLeaders, setHouseLeaders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("student_life/school-captains/")
      .then((res) => {
        setSchoolCap(res.data);
        console.log(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });

    api
      .get("student_life/house-captains")
      .then((res) => {
        setHouseLeaders(res.data);
        console.log(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <>
      <Navbar />
      <div className={styles["Leadership-section"]}>
        <div className={styles["Leaders-header"]}>
          <h4>Student Life &gt; Leadership</h4>
        </div>

        <div className={styles["leadership-container"]}>
          <div className={styles["studentleader-section"]}>
            <h1>
              Student <span className={styles.highlights}>Leaders</span>
            </h1>
            <p>Leadership, responsibility, and school spirit.</p>

            <div className={styles["Leader-cards"]}>
              {SchoolCap.map((item, index) => {
                return (
                  <div className={styles["Leaders-card"]} key={index}>
                    <div className={styles["yellow-line"]}></div>
                    <div className={styles["leader-img"]}>
                      <img src={`${item.image}`} alt={item.name} />
                    </div>
                    <h2>
                      {i18n.language === "en" ? item.name_en : item.name_ne}
                    </h2>
                    <p>
                      {i18n.language === "en"
                        ? item.position_en
                        : item.position_ne}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className={styles["student-sidebar"]}>
            <div className={styles["sidebar-box"]}>
              <div className={styles["sidebar-title"]}>Student Life</div>

              <ul>
                <li className="active">
                  <a href="/StudentLife/Activities">Activities</a>
                </li>
                <li className="active">
                  <a href="/StudentLife/Sports">Sports</a>
                </li>
                <li className="active">
                  <a href="/StudentLife/Leadership">Leadership</a>
                </li>
                <li className="active">
                  <a href="/StudentLife/Facilities">Facilities</a>
                </li>
                <li className="active">
                  <a href="/StudentLife/CommunityEngagement">
                    Community Engagement
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className={styles["HouseLeadership-section"]}>
          <h1>Clubs and House Leadership</h1>

          <div className={styles["HouseLeader-cards"]}>
            {HouseLeaders.map((item, index) => {
              return (
                <div className={styles["HouseLeader-card"]} key={index}>
                  <div className={styles["house-yellow-line"]}></div>

                  <div className={styles["house-leader-img"]}>
                    <img src={item.image} alt="Leader" />
                  </div>

                  <h2>
                    {i18n.language === "en"
                      ? item.captain_name_en
                      : item.captain_name_ne}
                  </h2>
                  <p>
                    {i18n.language === "en"
                      ? item.position_en
                      : item.position_ne}
                  </p>
                  <p className={styles["club-name"]}>
                    {i18n.language === "en"
                      ? item.Clubs_And_House_Name_en
                      : item.Clubs_And_House_Name_ne}
                  </p>
                </div>
              );
            })}

            <div className={styles["HouseLeader-card"]}>
              <div className={styles["house-yellow-line"]}></div>

              <div className={styles["house-leader-img"]}>
                <img
                  src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                  alt="Leader"
                />
              </div>

              <h2>House Leader 1</h2>
              <p>Captain</p>
              <p className={styles["club-name"]}>Sports Club</p>
            </div>

            <div className={styles["HouseLeader-card"]}>
              <div className={styles["house-yellow-line"]}></div>

              <div className={styles["house-leader-img"]}>
                <img
                  src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                  alt="Leader"
                />
              </div>

              <h2>House Leader 1</h2>
              <p>Captain</p>
              <p className={styles["club-name"]}>Sports Club</p>
            </div>

            <div className={styles["HouseLeader-card"]}>
              <div className={styles["house-yellow-line"]}></div>

              <div className={styles["house-leader-img"]}>
                <img
                  src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                  alt="Leader"
                />
              </div>

              <h2>House Leader 1</h2>
              <p>Captain</p>
              <p className={styles["club-name"]}>Sports Club</p>
            </div>

            <div className={styles["HouseLeader-card"]}>
              <div className={styles["house-yellow-line"]}></div>

              <div className={styles["house-leader-img"]}>
                <img
                  src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                  alt="Leader"
                />
              </div>

              <h2>House Leader 1</h2>
              <p>Captain</p>
              <p className={styles["club-name"]}>Sports Club</p>
            </div>

            <div className={styles["HouseLeader-card"]}>
              <div className={styles["house-yellow-line"]}></div>

              <div className={styles["house-leader-img"]}>
                <img
                  src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                  alt="Leader"
                />
              </div>

              <h2>House Leader 2</h2>
              <p>Vice Captain</p>
              <p className={styles["club-name"]}>Sports Club</p>
            </div>

            <div className={styles["HouseLeader-card"]}>
              <div className={styles["house-yellow-line"]}></div>

              <div className={styles["house-leader-img"]}>
                <img
                  src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                  alt="Leader"
                />
              </div>

              <h2>House Leader 3</h2>
              <p>Captain</p>
              <p className={styles["club-name"]}>Sports Club</p>
            </div>

            <div className={styles["HouseLeader-card"]}>
              <div className={styles["house-yellow-line"]}></div>

              <div className={styles["house-leader-img"]}>
                <img
                  src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                  alt="Leader"
                />
              </div>

              <h2>House Leader 4</h2>
              <p>Vice Captain</p>
              <p className={styles["club-name"]}>Sports Club</p>
            </div>

            <div className={styles["HouseLeader-card"]}>
              <div className={styles["house-yellow-line"]}></div>

              <div className={styles["house-leader-img"]}>
                <img
                  src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                  alt="Leader"
                />
              </div>

              <h2>House Leader 5</h2>
              <p>Captain</p>
              <p className={styles["club-name"]}>Sports Club</p>
            </div>

            <div className={styles["HouseLeader-card"]}>
              <div className={styles["house-yellow-line"]}></div>

              <div className={styles["house-leader-img"]}>
                <img
                  src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                  alt="Leader"
                />
              </div>

              <h2>House Leader 6</h2>
              <p>Vice Captain</p>
              <p className={styles["club-name"]}>Sports Club</p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Leadership;