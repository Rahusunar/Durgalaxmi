import React from "react";
import Navbar from "../Home/Navbar";
import Footer from "../Home/Footer";
import "../Publications/css/Schoolpub.css";
import { FaCalendar } from "react-icons/fa";
import { useEffect } from "react";
import { useState } from "react";
import axios from "axios";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import config from "../../config";
import bgImage from "../../assets/images/Schoolbg.png";
function Schoolpublication() {
  const { i18n } = useTranslation();
  const [SchoolPublication, setSchoolPublication] = useState([]);
  useEffect(() => {
    axios
      .get(`${config.BASE_URL}/Publication/school-publications/`)
      .then((res) => {
        console.log(res.data);
        setSchoolPublication(res.data);
      });
  }, []);

  return (
    <>
      <Navbar />

      <div className="publication-section">
        <div
          className="publication-header"
          style={{ backgroundImage: `url(${bgImage})` }}
        >
          <h4>Publications</h4>
        </div>
        <h1 className="Publicationh1">
          Publications From <span className="school"> School</span>
        </h1>

        {SchoolPublication.map((item, index) => (
          <div className="publication-card" key={index}>
            <div className="publication-img">
              <img src={`${config.BASE_URL}${item.image}`} alt="publication" />
            </div>

            <div className="publication-content">
              <h2>{i18n.language === "en" ? item.title_en : item.title_ne}</h2>

              <div className="publication-date">
                <i className="bx bx-calendar"></i>
                <p>
                  {" "}
                  <FaCalendar />{" "}
                  {i18n.language === "en" ? item.date_en : item.date_ne}
                </p>
              </div>

              <div className="publication-buttons">
                <Link to={`/Publications/SchoolDetails/${item.id}`}>
                  <button>View More</button>
                </Link>
                <Link href="#">Download</Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Footer />
    </>
  );
}

export default Schoolpublication;
