
import UpperNav from './UpperNav'
import '../Style/Navbar/navbar.scss'
// import { FaChevronDown } from "react-icons/fa";
import { Link } from 'react-router-dom';
import AboutsData from '../../data/about.json'
import { useState } from 'react';
import ResponsiveNav from './ResponsiveNav';
import { useTranslation } from "react-i18next";
function Navbar() {


   const [open, setOpen] = useState(false);
   const [about, setabout] = useState(false)
   const [Academics, setAcademics] = useState(false)
   const [Latest_update, setLatest_update] = useState(false)
   const [Student_life, setStudent_life] = useState(false)
   const [Achievements, setAchievements] = useState(false)
   const [Publication, setPublication] = useState(false)
   const { t} = useTranslation();
   
  return (
    <>
    <UpperNav />
    <div className="Containers">
        <nav className={`nav`}>
           {open?<ResponsiveNav className="Animation" />: <ul className={` ${open ? "Navbar-active" : "navbar-off"}`}>
                <li className='nav-item'><Link  to="/"><h2>{t("navbar.home")}</h2></Link></li>
                <li className='nav-item' onMouseEnter={()=>{setabout(true)}} onMouseLeave={()=>{setabout(false)}}>
                  <h2>
                    
                  {t("navbar.about")}+
                  </h2>
                  <ul className={`dropdown ${about ? "show" : ""}`}>

                  <li><Link to={"/about/Introduction/Overview/"} data={AboutsData.aboutData.intro}>{t("navbar.Introduction/Overview")}</Link></li>
                  <li><Link to={'/about/PrinciplesMessage'}>{t("navbar.Principal's Message")}</Link></li>
                  <li><Link to={'/about/ChairPersonMessage'}>{t("navbar.Chairperson's Message")}</Link></li>
                  <li><Link>{t("navbar.Vision, Mission & Values")}</Link></li>
                  <li><Link to={'/about/OurTeam'}>{t("navbar.Our Team")}</Link></li>
                  <li><Link>{t("navbar.History of Durgalaxmi")}</Link></li>

                  </ul>
                </li>
                <li className='nav-item' onMouseEnter={()=>{setAcademics(true)}} onMouseLeave={()=>{setAcademics(false)}}>
                  <h2>
                  {t("navbar.Academics")}+
                  </h2>
                   <ul className={`dropdown ${Academics ? "show" : ""}`}>

                  <li><Link to={"/Academics/AcademicsProgram"}>{t("navbar.Academic Programs")}</Link></li>
                  <li><Link to={"/Academics/LearningResources"}>{t("navbar.Learning Resources")}</Link></li>
                  <li><Link to={"/Academics/ScholarshipsProgram"}>{t("navbar.Scholarships Programs")}</Link></li>
                  <li><Link to={'/Academics/EvalutaionGrading'}>{t("navbar.Evaluation & Grading")}</Link></li>
                  

                  </ul>
                  </li>
                <li className='nav-item' onMouseEnter={()=>{setLatest_update(true)}} onMouseLeave={()=>{setLatest_update(false)}}><h2>{t("navbar.Latest Updates")}+</h2>
                <ul className={`dropdown ${Latest_update ? "show" : ""}`}>

                  <li><Link to={'/Notices'}>{t("navbar.Notices")}</Link></li>
                  <li><Link to={'/NewsAndEvents'}>{t("navbar.News & Events")}</Link></li>
                  <li><Link>{t("navbar.Academic Calendar")}</Link></li>
                  <li><Link to={'/Gallery'}>{t("navbar.Gallery")}</Link></li>
                  <li><Link to={'/BusRoutes'}>{t("navbar.Bus routes")}</Link></li>
                  

                  </ul>
                </li>
                <li className='nav-item' onMouseEnter={()=>{setStudent_life(true)}} onMouseLeave={()=>{setStudent_life(false)}} >
                  <h2>{t("navbar.Student Life")}+</h2>
                    <ul className={`dropdown ${Student_life ? "show" : ""}`}>

                  <li><Link to={'/StudentLife/Activities'}>{t("navbar.Activities")}</Link></li>
                  <li><Link to={'/StudentLife/Sports'}>{t("navbar.Sports")}</Link></li>
                  <li><Link to={'/StudentLife/Leadership'}>{t("navbar.Leadership")}</Link></li>
                  <li><Link to={'/StudentLife/Facilities'}>{t("navbar.Facilities")}</Link></li>
                  <li><Link to={'/StudentLife/CommunityEngagement'}>{t("navbar.Community Engagement")}</Link></li>
                  

                  </ul>
                
                </li>
                <li className='nav-item'onMouseEnter={()=>{setAchievements(true)}} onMouseLeave={()=>{setAchievements(false)}}>
                  <h2>{t("navbar.Achievements")} +</h2>
                  <ul className={`dropdown ${Achievements ? "show" : ""}`}>

                  <li><Link to={'/Achievements/Boardtoppers'}>{t("navbar.Board Toppers")}</Link></li>
                  <li><Link to={'/Achievements/TrophiesCollection'}>{t("navbar.Trophies")}</Link></li>
                  <li><Link to={'/Achievements/AwardsAndRecognitions'}>{t("navbar.Awards and Recognitions")}</Link></li>
                  <li><Link to={'/Achievements/Alumni'}>{t("navbar.Alumni Success")}</Link></li>
                  
                  

                  </ul>
                
                  
                  </li>
                <li className='nav-item' onMouseEnter={()=>{setPublication(true)}} onMouseLeave={()=>{setPublication(false)}}>
                  <h2>{t("navbar.Publications")}+</h2>
                   <ul className={`dropdown ${Publication ? "show" : ""}`}>

                  <li><Link to={'/Publications/Schoolpublication'}>{t("navbar.School Publications")}</Link></li>
                  <li><Link to={'/Publications/Teacherpublication'}>{t("navbar.Teachers' Publications")}</Link></li>
                  <li><Link to={'/Publications/Studentpublication'}>{t("navbar.Students' Publications")}</Link></li>
                  
                  
                  

                  </ul>
                
                   

                </li>
            </ul>}
            <div className="hamburger" onClick={() => setOpen(!open)}>
              {open ? "✕" : "☰"}
            </div>
        </nav>
        
        
    </div>
    </>
  )
}

export default Navbar

