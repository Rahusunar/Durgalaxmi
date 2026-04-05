import React from 'react'
import {Link} from 'react-router-dom'
import '../Style/about/about.scss'
import "../Style/about/aboutheader.css"
import { useTranslation } from "react-i18next";
function About() {
    const { t, i18n } = useTranslation();
  return (
    <>
       
    <aside className='aside'>
        <div className="top">
            <h2>{t("About.About Links")}</h2>

        </div>
        <div className="below">
            <ul>
                <li className="items"><Link to="/about/Introduction/Overview/">{t("About.Links.Introduction")}</Link></li>
                <li className="items"><Link to="/about/PrinciplesMessage">{t("About.Links.Principal’s Message")}</Link></li>
                <li className="items"><Link to="/about/ChairPersonMessage">{t("About.Links.Chairman’s Message")}</Link></li>
                <li className="items"><Link to="/about/VisionMissionValues">{t("About.Links.Vision, Mission & Values")}</Link></li>
                <li className="items"><Link to="/about/OurTeam">{t("About.Links.Our Team")}</Link></li>
                <li className="items"><Link to="/about/History">{t("About.Links.History of Durgalaxmi")}</Link></li>
            </ul>
        </div>
    </aside>
    </>
  )
}

export default About