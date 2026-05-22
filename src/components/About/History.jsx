// import React from 'react'
// import Navbar from '../Home/Navbar'
// import Footer from '../Home/Footer'
// import about from "../../assets/About/about.png"
// import intro from "../../assets/About/group.png"
// import "../Style/about/History.scss"
// import "../Style/about/aboutheader.css"
// import About from './About'

// function History() {
//   return (
//     <>
//       <Navbar/>
//       <main>
//         {/* Top section with breadcrumb and image */}
//         <div className="top">
//           <div className="introduction-header">
//           <h4>About  &gt; Our History</h4>
//         </div>
//         </div>

//         {/* Container for main content */}
//         <div className="container">
//           <div className="bottom">
            
//             {/* Top section: Heading and paragraphs */}
//             <div id="top">
//               <div id="heading">
//                 <h2><span className="History">History</span> of Durgalaxmi</h2>
//               </div>
//               <div id="paragraph">
//                 <div className="p1">
//                   <p>
//                     It is a matter of pride and responsibility for us to lead Durgalaxmi Model Secondary School, an institution built on strong values, discipline, and a commitment to quality education. As the Chairperson, my foremost responsibility is to ensure that the school continues to grow with a clear vision, and ethical governance.
//                   </p>
//                 </div>          
//                 <div className="p2">
//                   <p>
//                     In an ever-changing world, education must evolve without compromising its core principles. Our focus remains on strengthening academic standards, improving infrastructure, and creating opportunities that help students compete confidently at national and global levels. Every decision taken by the management is guided by the long-term interest of students and the trust placed in us by parents and guardians.
//                   </p>
//                 </div>
//                 <div className="p3">
//                   <p>
//                     To our students, remember that success is not achieved by talent alone, but by discipline, consistency, and integrity. Use your time at school wisely and develop habits that will serve you throughout life. To our respected guardians, your trust motivates us to maintain transparency, accountability, and continuous improvement in every aspect of the institution.
//                   </p>
//                 </div>              
//                 <div className="p4">
//                   <p>
//                     Together, with a shared commitment from management, teachers, students, and guardians, Durgalaxmi Model Secondary School will continue to move forward as a center of learning that produces capable, responsible, and socially conscious individuals.
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* Center image */}
//             <div id="center">
//               <img src={intro} alt="Group of Durgalaxmi Staff and Students" />
//             </div>

//             {/* Last section: Milestones */}
//             <div id="last">
//               <div id="header">
//                 <h2>Our <span>Milestones</span></h2>
//               </div>
//               <div id="below">
//                 <div className="HistoryCard">
//                   <div className="left">
//                     <h3>2082 B.S :</h3>
//                   </div>
//                   <div className="right">
//                     <ul>
//                       <li>Awarded with Best Public School Award</li>
//                       <li>Awarded with Best Public School Award</li>
//                       <li>Awarded with Best Public School Award</li>
//                       <li>Awarded with Best Public School Award</li>
                      
//                     </ul>
//                   </div>
//                 </div>
//                 <div className="HistoryCard">
//                   <div className="left">
//                     <h3>2082 B.S :</h3>
//                   </div>
//                   <div className="right">
//                     <ul>
//                       <li>Awarded with Best Public School Award</li>
//                       <li>Awarded with Best Public School Award</li>
//                       <li>Awarded with Best Public School Award</li>
//                       <li>Awarded with Best Public School Award</li>
                      
//                     </ul>
//                   </div>
//                 </div>
//                 <div className="HistoryCard">
//                   <div className="left">
//                     <h3>2082 B.S :</h3>
//                   </div>
//                   <div className="right">
//                     <ul>
//                       <li>Awarded with Best Public School Award</li>
//                       <li>Awarded with Best Public School Award</li>
//                       <li>Awarded with Best Public School Award</li>
//                       <li>Awarded with Best Public School Award</li>
                      
//                     </ul>
//                   </div>
//                 </div>
//               </div>
//             </div>

//           </div>

//           {/* About component */}
//           <About/>
//         </div>
//       </main>
//       <Footer/>
//     </>
//   )
// }

// export default 



import React, { useEffect, useState } from "react";
import Navbar from "../Home/Navbar";
import Footer from "../Home/Footer";
import intro from "../../assets/About/group.png";
import "../Style/about/History.scss";
import "../Style/about/aboutheader.css";
import About from "./About";
import config from "../../config";
import { useTranslation } from "react-i18next";
function History() {
  const [historyData, setHistoryData] = useState([]);
   const { i18n } = useTranslation();
  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await fetch(`${config.BASE_URL}/api/about/history/`); // change if your endpoint is different
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setHistoryData(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Error fetching history:", err);
        setHistoryData([]);
      }
    };

    fetchHistory();
  }, []);

  return (
    <>
      <Navbar />
      <main>
        {/* Top section with breadcrumb and image */}
        <div className="top">
          <div className="introduction-header">
            <h4>About &gt; Our History</h4>
          </div>
        </div>

        {/* Container for main content */}
        <div className="container">
          <div className="bottom">
            {/* Top section: Heading and paragraphs */}
            <div id="top">
              <div id="heading">
                <h2>
                  <span className="History">History</span> of Durgalaxmi
                </h2>
              </div>
              <div id="paragraph">
                <div className="p1">
                  <p>
                    It is a matter of pride and responsibility for us to lead
                    Durgalaxmi Model Secondary School, an institution built on
                    strong values, discipline, and a commitment to quality
                    education. As the Chairperson, my foremost responsibility is
                    to ensure that the school continues to grow with a clear
                    vision, and ethical governance.
                  </p>
                </div>
                <div className="p2">
                  <p>
                    In an ever-changing world, education must evolve without
                    compromising its core principles. Our focus remains on
                    strengthening academic standards, improving infrastructure,
                    and creating opportunities that help students compete
                    confidently at national and global levels. Every decision
                    taken by the management is guided by the long-term interest
                    of students and the trust placed in us by parents and
                    guardians.
                  </p>
                </div>
                <div className="p3">
                  <p>
                    To our students, remember that success is not achieved by
                    talent alone, but by discipline, consistency, and integrity.
                    Use your time at school wisely and develop habits that will
                    serve you throughout life. To our respected guardians, your
                    trust motivates us to maintain transparency, accountability,
                    and continuous improvement in every aspect of the
                    institution.
                  </p>
                </div>
                <div className="p4">
                  <p>
                    Together, with a shared commitment from management,
                    teachers, students, and guardians, Durgalaxmi Model
                    Secondary School will continue to move forward as a center
                    of learning that produces capable, responsible, and socially
                    conscious individuals.
                  </p>
                </div>
              </div>
            </div>

            {/* Center image */}
            <div id="center">
              <img src={intro} alt="Group of Durgalaxmi Staff and Students" />
            </div>

            {/* Last section: Milestones */}
            <div id="last">
              <div id="header">
                <h2>
                  Our <span>Milestones</span>
                </h2>
              </div>

              <div id="below">
                {historyData.map((yearItem, index) => {
                  const year =
                    i18n.language === "ne"
                      ? yearItem.Year_ne || yearItem.Year_en
                      : yearItem.Year_en || yearItem.Year_ne;

                  return (
                    <div className="HistoryCard" key={index}>
                      <div className="left">
                        <h3>{year} :</h3>
                      </div>
                      <div className="right">
                        <ul>
                          {(yearItem.events || []).map((event, i) => (
                            <li key={i}>
                              {i18n.language === "ne"
                                ? event.title_ne || event.title_en
                                : event.title_en || event.title_ne}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* About component */}
          <About />
        </div>
      </main>
      <Footer />
    </>
  );
}

export default History;