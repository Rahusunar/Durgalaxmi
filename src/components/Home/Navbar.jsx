
// import UpperNav from './UpperNav'
// import '../Style/Navbar/navbar.scss'
// // import { FaChevronDown } from "react-icons/fa";
// import { Link } from 'react-router-dom';
// import AboutsData from '../../data/about.json'
// import { useState } from 'react';
// import ResponsiveNav from './ResponsiveNav';
// import { useTranslation } from "react-i18next";
// function Navbar() {


//    const [open, setOpen] = useState(false);
//    const [about, setabout] = useState(false)
//    const [Academics, setAcademics] = useState(false)
//    const [Latest_update, setLatest_update] = useState(false)
//    const [Student_life, setStudent_life] = useState(false)
//    const [Achievements, setAchievements] = useState(false)
//    const [Publication, setPublication] = useState(false)
//    const { t} = useTranslation();
   
//   return (
//     <>
//     <UpperNav />
//     <div className="Containers">
//         <nav className={`nav`}>
//            {open?<ResponsiveNav className="Animation" />: <ul className={` ${open ? "Navbar-active" : "navbar-off"}`}>
//                 <li className='nav-item'><Link  to="/"><h2>{t("navbar.home")}</h2></Link></li>
//                 <li className='nav-item' onMouseEnter={()=>{setabout(true)}} onMouseLeave={()=>{setabout(false)}}>
//                   <h2>
                    
//                   {t("navbar.about")}+
//                   </h2>
//                   <ul className={`dropdown ${about ? "show" : ""}`}>

//                   <li><Link to={"/about/Introduction/Overview/"} data={AboutsData.aboutData.intro}>{t("navbar.Introduction/Overview")}</Link></li>
//                   <li><Link to={'/about/PrinciplesMessage'}>{t("navbar.Principal's Message")}</Link></li>
//                   <li><Link to={'/about/ChairPersonMessage'}>{t("navbar.Chairperson's Message")}</Link></li>
//                   <li><Link to={'/about/VisionMissionValues'}>{t("navbar.Vision, Mission & Values")}</Link></li>
//                   <li><Link to={'/about/OurTeam'}>{t("navbar.Our Team")}</Link></li>
//                   <li><Link to={'/about/History'}>{t("navbar.History of Durgalaxmi")}</Link></li>

//                   </ul>
//                 </li>
//                 <li className='nav-item' onMouseEnter={()=>{setAcademics(true)}} onMouseLeave={()=>{setAcademics(false)}}>
//                   <h2>
//                   {t("navbar.Academics")}+
//                   </h2>
//                    <ul className={`dropdown ${Academics ? "show" : ""}`}>

//                   <li><Link to={"/Academics/AcademicsProgram"}>{t("navbar.Academic Programs")}</Link></li>
//                   <li><Link to={"/Academics/LearningResources"}>{t("navbar.Learning Resources")}</Link></li>
//                   <li><Link to={"/Academics/ScholarshipsProgram"}>{t("navbar.Scholarships Programs")}</Link></li>
//                   <li><Link to={'/Academics/EvalutaionGrading'}>{t("navbar.Evaluation & Grading")}</Link></li>
                  

//                   </ul>
//                   </li>
//                 <li className='nav-item' onMouseEnter={()=>{setLatest_update(true)}} onMouseLeave={()=>{setLatest_update(false)}}><h2>{t("navbar.Latest Updates")}+</h2>
//                 <ul className={`dropdown ${Latest_update ? "show" : ""}`}>

//                   <li><Link to={'/Notices'}>{t("navbar.Notices")}</Link></li>
//                   <li><Link to={'/NewsAndEvents'}>{t("navbar.News & Events")}</Link></li>
//                   <li><Link>{t("navbar.Academic Calendar")}</Link></li>
//                   <li><Link to={'/Gallery'}>{t("navbar.Gallery")}</Link></li>
//                   <li><Link to={'/BusRoutes'}>{t("navbar.Bus routes")}</Link></li>
                  

//                   </ul>
//                 </li>
//                 <li className='nav-item' onMouseEnter={()=>{setStudent_life(true)}} onMouseLeave={()=>{setStudent_life(false)}} >
//                   <h2>{t("navbar.Student Life")}+</h2>
//                     <ul className={`dropdown ${Student_life ? "show" : ""}`}>

//                   <li><Link to={'/StudentLife/Activities'}>{t("navbar.Activities")}</Link></li>
//                   <li><Link to={'/StudentLife/Sports'}>{t("navbar.Sports")}</Link></li>
//                   <li><Link to={'/StudentLife/Leadership'}>{t("navbar.Leadership")}</Link></li>
//                   <li><Link to={'/StudentLife/Facilities'}>{t("navbar.Facilities")}</Link></li>
//                   <li><Link to={'/StudentLife/CommunityEngagement'}>{t("navbar.Community Engagement")}</Link></li>
                  

//                   </ul>
                
//                 </li>
//                 <li className='nav-item'onMouseEnter={()=>{setAchievements(true)}} onMouseLeave={()=>{setAchievements(false)}}>
//                   <h2>{t("navbar.Achievements")} +</h2>
//                   <ul className={`dropdown ${Achievements ? "show" : ""}`}>

//                   <li><Link to={'/Achievements/Boardtoppers'}>{t("navbar.Board Toppers")}</Link></li>
//                   <li><Link to={'/Achievements/TrophiesCollection'}>{t("navbar.Trophies")}</Link></li>
                  
//                   <li><Link to={'/Achievements/Alumni'}>{t("navbar.Alumni Success")}</Link></li>
                  
                  

//                   </ul>
                
                  
//                   </li>
//                 <li className='nav-item' onMouseEnter={()=>{setPublication(true)}} onMouseLeave={()=>{setPublication(false)}}>
//                   <h2>{t("navbar.Publications")}+</h2>
//                    <ul className={`dropdown ${Publication ? "show" : ""}`}>

//                   <li><Link to={'/Publications/Schoolpublication'}>{t("navbar.School Publications")}</Link></li>
//                   <li><Link to={'/Publications/Teacherpublication'}>{t("navbar.Teachers' Publications")}</Link></li>
//                   <li><Link to={'/Publications/Studentpublication'}>{t("navbar.Students' Publications")}</Link></li>
                  
                  
                  

//                   </ul>
                
                   

//                 </li>
//             </ul>}
//             <div className="hamburger" onClick={() => setOpen(!open)}>
//               {open ? "✕" : "☰"}
//             </div>
//         </nav>
        
        
//     </div>
//     </>
//   )
// }

// export default Navbar


import UpperNav from "./UpperNav";
import "../Style/Navbar/navbar.scss";
import { Link } from "react-router-dom";
import AboutsData from "../../data/about.json";
import { useState } from "react";
import { useTranslation } from "react-i18next";

function Navbar() {
  const [open, setOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState("");

  const [about, setabout] = useState(false);
  const [Academics, setAcademics] = useState(false);
  const [Latest_update, setLatest_update] = useState(false);
  const [Student_life, setStudent_life] = useState(false);
  const [Achievements, setAchievements] = useState(false);
  const [Publication, setPublication] = useState(false);

  const { t } = useTranslation();

  const closeDrawer = () => {
    setOpen(false);
    setMobileSection("");
  };

  const toggleSection = (section) => {
    setMobileSection((prev) => (prev === section ? "" : section));
  };

  return (
    <>
    <div className="site-header">
      <UpperNav />

      <div className="Containers">
        <nav className="nav">
          <div className="nav-inner">
            <Link to="/" className="brand-link" onClick={closeDrawer}>
              <span className="brand-dot"></span>
              <span className="brand-text">School</span>
            </Link>

            <ul className="desktop-links">
              <li className="nav-item">
                <Link to="/">{t("navbar.home")}</Link>
              </li>

              <li
                className="nav-item has-dropdown"
                onMouseEnter={() => setabout(true)}
                onMouseLeave={() => setabout(false)}
              >
                <span className="nav-title">{t("navbar.about")} +</span>
                <ul className={`dropdown ${about ? "show" : ""}`}>
                  <li>
                    <Link to={"/about/Introduction/Overview/"} data={AboutsData.aboutData.intro}>
                      {t("navbar.Introduction/Overview")}
                    </Link>
                  </li>
                  <li>
                    <Link to={"/about/PrinciplesMessage"}>{t("navbar.Principal's Message")}</Link>
                  </li>
                  <li>
                    <Link to={"/about/ChairPersonMessage"}>{t("navbar.Chairperson's Message")}</Link>
                  </li>
                  <li>
                    <Link to={"/about/VisionMissionValues"}>{t("navbar.Vision, Mission & Values")}</Link>
                  </li>
                  <li>
                    <Link to={"/about/OurTeam"}>{t("navbar.Our Team")}</Link>
                  </li>
                  <li>
                    <Link to={"/about/History"}>{t("navbar.History of Durgalaxmi")}</Link>
                  </li>
                </ul>
              </li>

              <li
                className="nav-item has-dropdown"
                onMouseEnter={() => setAcademics(true)}
                onMouseLeave={() => setAcademics(false)}
              >
                <span className="nav-title">{t("navbar.Academics")} +</span>
                <ul className={`dropdown ${Academics ? "show" : ""}`}>
                  <li>
                    <Link to={"/Academics/AcademicsProgram"}>{t("navbar.Academic Programs")}</Link>
                  </li>
                  <li>
                    <Link to={"/Academics/LearningResources"}>{t("navbar.Learning Resources")}</Link>
                  </li>
                  <li>
                    <Link to={"/Academics/ScholarshipsProgram"}>{t("navbar.Scholarships Programs")}</Link>
                  </li>
                  <li>
                    <Link to={"/Academics/EvalutaionGrading"}>{t("navbar.Evaluation & Grading")}</Link>
                  </li>
                </ul>
              </li>

              <li
                className="nav-item has-dropdown"
                onMouseEnter={() => setLatest_update(true)}
                onMouseLeave={() => setLatest_update(false)}
              >
                <span className="nav-title">{t("navbar.Latest Updates")} +</span>
                <ul className={`dropdown ${Latest_update ? "show" : ""}`}>
                  <li>
                    <Link to={"/Notices"}>{t("navbar.Notices")}</Link>
                  </li>
                  <li>
                    <Link to={"/NewsAndEvents"}>{t("navbar.News & Events")}</Link>
                  </li>
                  <li>
                    <button type="button" className="plain-link">
                      {t("navbar.Academic Calendar")}
                    </button>
                  </li>
                  <li>
                    <Link to={"/Gallery"}>{t("navbar.Gallery")}</Link>
                  </li>
                  <li>
                    <Link to={"/BusRoutes"}>{t("navbar.Bus routes")}</Link>
                  </li>
                </ul>
              </li>

              <li
                className="nav-item has-dropdown"
                onMouseEnter={() => setStudent_life(true)}
                onMouseLeave={() => setStudent_life(false)}
              >
                <span className="nav-title">{t("navbar.Student Life")} +</span>
                <ul className={`dropdown ${Student_life ? "show" : ""}`}>
                  <li>
                    <Link to={"/StudentLife/Activities"}>{t("navbar.Activities")}</Link>
                  </li>
                  <li>
                    <Link to={"/StudentLife/Sports"}>{t("navbar.Sports")}</Link>
                  </li>
                  <li>
                    <Link to={"/StudentLife/Leadership"}>{t("navbar.Leadership")}</Link>
                  </li>
                  <li>
                    <Link to={"/StudentLife/Facilities"}>{t("navbar.Facilities")}</Link>
                  </li>
                  <li>
                    <Link to={"/StudentLife/CommunityEngagement"}>{t("navbar.Community Engagement")}</Link>
                  </li>
                </ul>
              </li>

              <li
                className="nav-item has-dropdown"
                onMouseEnter={() => setAchievements(true)}
                onMouseLeave={() => setAchievements(false)}
              >
                <span className="nav-title">{t("navbar.Achievements")} +</span>
                <ul className={`dropdown ${Achievements ? "show" : ""}`}>
                  <li>
                    <Link to={"/Achievements/Boardtoppers"}>{t("navbar.Board Toppers")}</Link>
                  </li>
                  <li>
                    <Link to={"/Achievements/TrophiesCollection"}>{t("navbar.Trophies")}</Link>
                  </li>
                  <li>
                    <Link to={"/Achievements/Alumni"}>{t("navbar.Alumni Success")}</Link>
                  </li>
                </ul>
              </li>

              <li
                className="nav-item has-dropdown"
                onMouseEnter={() => setPublication(true)}
                onMouseLeave={() => setPublication(false)}
              >
                <span className="nav-title">{t("navbar.Publications")} +</span>
                <ul className={`dropdown ${Publication ? "show" : ""}`}>
                  <li>
                    <Link to={"/Publications/Schoolpublication"}>{t("navbar.School Publications")}</Link>
                  </li>
                  <li>
                    <Link to={"/Publications/Teacherpublication"}>{t("navbar.Teachers' Publications")}</Link>
                  </li>
                  <li>
                    <Link to={"/Publications/Studentpublication"}>{t("navbar.Students' Publications")}</Link>
                  </li>
                </ul>
              </li>
            </ul>

            <button
              type="button"
              className={`hamburger ${open ? "open" : ""}`}
              onClick={() => setOpen(!open)}
            
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>

          <div className={`drawer-overlay ${open ? "show" : ""}`} onClick={closeDrawer}></div>

          <aside className={`mobile-drawer ${open ? "open" : ""}`}>
            <div className="drawer-header">
              <h3>Menu</h3>
              <button type="button" className="close-btn" onClick={closeDrawer}>
                ✕
              </button>
            </div>

            <div className="drawer-links">
              <Link to="/" onClick={closeDrawer} className="drawer-link">
                {t("navbar.home")}
              </Link>

              <div className="drawer-group">
                <button type="button" className="drawer-section" onClick={() => toggleSection("about")}>
                  <span>{t("navbar.about")}</span>
                  <span className={`chev ${mobileSection === "about" ? "up" : ""}`}>⌄</span>
                </button>
                <div className={`drawer-submenu ${mobileSection === "about" ? "show" : ""}`}>
                  <Link to={"/about/Introduction/Overview/"} onClick={closeDrawer}>
                    {t("navbar.Introduction/Overview")}
                  </Link>
                  <Link to={"/about/PrinciplesMessage"} onClick={closeDrawer}>
                    {t("navbar.Principal's Message")}
                  </Link>
                  <Link to={"/about/ChairPersonMessage"} onClick={closeDrawer}>
                    {t("navbar.Chairperson's Message")}
                  </Link>
                  <Link to={"/about/VisionMissionValues"} onClick={closeDrawer}>
                    {t("navbar.Vision, Mission & Values")}
                  </Link>
                  <Link to={"/about/OurTeam"} onClick={closeDrawer}>
                    {t("navbar.Our Team")}
                  </Link>
                  <Link to={"/about/History"} onClick={closeDrawer}>
                    {t("navbar.History of Durgalaxmi")}
                  </Link>
                </div>
              </div>

              <div className="drawer-group">
                <button type="button" className="drawer-section" onClick={() => toggleSection("academics")}>
                  <span>{t("navbar.Academics")}</span>
                  <span className={`chev ${mobileSection === "academics" ? "up" : ""}`}>⌄</span>
                </button>
                <div className={`drawer-submenu ${mobileSection === "academics" ? "show" : ""}`}>
                  <Link to={"/Academics/AcademicsProgram"} onClick={closeDrawer}>
                    {t("navbar.Academic Programs")}
                  </Link>
                  <Link to={"/Academics/LearningResources"} onClick={closeDrawer}>
                    {t("navbar.Learning Resources")}
                  </Link>
                  <Link to={"/Academics/ScholarshipsProgram"} onClick={closeDrawer}>
                    {t("navbar.Scholarships Programs")}
                  </Link>
                  <Link to={"/Academics/EvalutaionGrading"} onClick={closeDrawer}>
                    {t("navbar.Evaluation & Grading")}
                  </Link>
                </div>
              </div>

              <div className="drawer-group">
                <button type="button" className="drawer-section" onClick={() => toggleSection("latest")}>
                  <span>{t("navbar.Latest Updates")}</span>
                  <span className={`chev ${mobileSection === "latest" ? "up" : ""}`}>⌄</span>
                </button>
                <div className={`drawer-submenu ${mobileSection === "latest" ? "show" : ""}`}>
                  <Link to={"/Notices"} onClick={closeDrawer}>
                    {t("navbar.Notices")}
                  </Link>
                  <Link to={"/NewsAndEvents"} onClick={closeDrawer}>
                    {t("navbar.News & Events")}
                  </Link>
                  <button type="button" className="drawer-button">
                    {t("navbar.Academic Calendar")}
                  </button>
                  <Link to={"/Gallery"} onClick={closeDrawer}>
                    {t("navbar.Gallery")}
                  </Link>
                  <Link to={"/BusRoutes"} onClick={closeDrawer}>
                    {t("navbar.Bus routes")}
                  </Link>
                </div>
              </div>

              <div className="drawer-group">
                <button type="button" className="drawer-section" onClick={() => toggleSection("student")}>
                  <span>{t("navbar.Student Life")}</span>
                  <span className={`chev ${mobileSection === "student" ? "up" : ""}`}>⌄</span>
                </button>
                <div className={`drawer-submenu ${mobileSection === "student" ? "show" : ""}`}>
                  <Link to={"/StudentLife/Activities"} onClick={closeDrawer}>
                    {t("navbar.Activities")}
                  </Link>
                  <Link to={"/StudentLife/Sports"} onClick={closeDrawer}>
                    {t("navbar.Sports")}
                  </Link>
                  <Link to={"/StudentLife/Leadership"} onClick={closeDrawer}>
                    {t("navbar.Leadership")}
                  </Link>
                  <Link to={"/StudentLife/Facilities"} onClick={closeDrawer}>
                    {t("navbar.Facilities")}
                  </Link>
                  <Link to={"/StudentLife/CommunityEngagement"} onClick={closeDrawer}>
                    {t("navbar.Community Engagement")}
                  </Link>
                </div>
              </div>

              <div className="drawer-group">
                <button type="button" className="drawer-section" onClick={() => toggleSection("achievements")}>
                  <span>{t("navbar.Achievements")}</span>
                  <span className={`chev ${mobileSection === "achievements" ? "up" : ""}`}>⌄</span>
                </button>
                <div className={`drawer-submenu ${mobileSection === "achievements" ? "show" : ""}`}>
                  <Link to={"/Achievements/Boardtoppers"} onClick={closeDrawer}>
                    {t("navbar.Board Toppers")}
                  </Link>
                  <Link to={"/Achievements/TrophiesCollection"} onClick={closeDrawer}>
                    {t("navbar.Trophies")}
                  </Link>
                  <Link to={"/Achievements/Alumni"} onClick={closeDrawer}>
                    {t("navbar.Alumni Success")}
                  </Link>
                </div>
              </div>

              <div className="drawer-group">
                <button type="button" className="drawer-section" onClick={() => toggleSection("publication")}>
                  <span>{t("navbar.Publications")}</span>
                  <span className={`chev ${mobileSection === "publication" ? "up" : ""}`}>⌄</span>
                </button>
                <div className={`drawer-submenu ${mobileSection === "publication" ? "show" : ""}`}>
                  <Link to={"/Publications/Schoolpublication"} onClick={closeDrawer}>
                    {t("navbar.School Publications")}
                  </Link>
                  <Link to={"/Publications/Teacherpublication"} onClick={closeDrawer}>
                    {t("navbar.Teachers' Publications")}
                  </Link>
                  <Link to={"/Publications/Studentpublication"} onClick={closeDrawer}>
                    {t("navbar.Students' Publications")}
                  </Link>
                </div>
              </div>
            </div>
          </aside>
        </nav>
      </div>
      </div>
    </>
  );
}

export default Navbar;
