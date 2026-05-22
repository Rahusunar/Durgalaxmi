// import React from 'react'
// import {Link} from 'react-router-dom'
// import '../Style/about/about.scss'
// import "../Style/about/aboutheader.css"
// import { useTranslation } from "react-i18next";
// function About() {
//     const { t, i18n } = useTranslation();
//   return (
//     <>
       
//     <aside className='aside'>
//         <div className="top">
//             <h2>{t("About.About Links")}</h2>

//         </div>
//         <div className="below">
//             <ul>
//                 <li className="items"><Link to="/about/Introduction/Overview/">{t("About.Links.Introduction")}</Link></li>
//                 <li className="items"><Link to="/about/PrinciplesMessage">{t("About.Links.Principal’s Message")}</Link></li>
//                 <li className="items"><Link to="/about/ChairPersonMessage">{t("About.Links.Chairman’s Message")}</Link></li>
//                 <li className="items"><Link to="/about/VisionMissionValues">{t("About.Links.Vision, Mission & Values")}</Link></li>
//                 <li className="items"><Link to="/about/OurTeam">{t("About.Links.Our Team")}</Link></li>
//                 <li className="items"><Link to="/about/History">{t("About.Links.History of Durgalaxmi")}</Link></li>
//             </ul>
//         </div>
//     </aside>
//     </>
//   )
// }

// export default About

import React from "react";
import { Link, useLocation } from "react-router-dom";
import styles from "../Style/about/About.module.css";
import { useTranslation } from "react-i18next";

function About() {
  const { t } = useTranslation();
  const location = useLocation();

  const menuItems = [
    {
      path: "/about/Introduction/Overview/",
      label: t("About.Links.Introduction"),
    },
    {
      path: "/about/PrinciplesMessage",
      label: t("About.Links.Principal’s Message"),
    },
    {
      path: "/about/ChairPersonMessage",
      label: t("About.Links.Chairman’s Message"),
    },
    {
      path: "/about/VisionMissionValues",
      label: t("About.Links.Vision, Mission & Values"),
    },
    {
      path: "/about/OurTeam",
      label: t("About.Links.Our Team"),
    },
    {
      path: "/about/History",
      label: t("About.Links.History of Durgalaxmi"),
    },
  ];

  return (
    <aside className={styles.aside}>
      <div className={styles.top}>
        <h2>{t("About.About Links")}</h2>
      </div>

      <div className={styles.below}>
        <ul className={styles.list}>
          {menuItems.map((item, index) => (
            <li
              key={index}
              className={
                location.pathname === item.path ? styles.activeLi : ""
              }
            >
              <Link to={item.path}>{item.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

export default About;