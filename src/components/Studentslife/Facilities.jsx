import React from "react";
import "../Studentslife/css/Facilitiespage.css";
import activityImg from "/src/assets/images/activityImg.jpg";
import Navbar from "../Home/Navbar";
import Footer from "../Home/Footer";

const facilities = [
  {
    title: "Science Laboratories",
    description: [
      "Separate Physics, Chemistry & Biology Labs",
      "Hands on experiments",
      "Safety equipment and supervision"
    ],
    image: "https://scontent.fbwa5-1.fna.fbcdn.net/v/t39.30808-6/605538029_852066597748101_5504829562623249442_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeEMz_er4_MO62VsMIfU5n67ynT8KDBYvJfKdPwoMFi8lzJKLH9uaTMseWcNm8yZZYmekNLQHB1UmWJB-SRjStFt&_nc_ohc=Y6Z9QAQ7N40Q7kNvwEeyCQe&_nc_oc=AdnHxLyc1BmrJZx4onhaiBdE1uOzMatjKy3CknELd6xKYprLzT0z_GpQxWxKy_ajHYM&_nc_zt=23&_nc_ht=scontent.fbwa5-1.fna&_nc_gid=ByJF70HbqGZ2Kp0WNu6gDg&oh=00_Aft-qt8Iw1v1d8CT-vMctMU-o6iTZz5zyaZeOsQRh0Q68w&oe=698FC705",
    blueBackground: true
  },
  {
    title: "Sports Ground",
    description: [
      "Training area for football, athletics, and outdoor sports",
      "Volleyball court",
      "Tap water available"
    ],
    image: "https://scontent.fbwa5-1.fna.fbcdn.net/v/t39.30808-6/605538029_852066597748101_5504829562623249442_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeEMz_er4_MO62VsMIfU5n67ynT8KDBYvJfKdPwoMFi8lzJKLH9uaTMseWcNm8yZZYmekNLQHB1UmWJB-SRjStFt&_nc_ohc=Y6Z9QAQ7N40Q7kNvwEeyCQe&_nc_oc=AdnHxLyc1BmrJZx4onhaiBdE1uOzMatjKy3CknELd6xKYprLzT0z_GpQxWxKy_ajHYM&_nc_zt=23&_nc_ht=scontent.fbwa5-1.fna&_nc_gid=ByJF70HbqGZ2Kp0WNu6gDg&oh=00_Aft-qt8Iw1v1d8CT-vMctMU-o6iTZz5zyaZeOsQRh0Q68w&oe=698FC705",
    blueBackground: false
  },
  {
    title: "Library",
    description: [
      "Extensive collection of books and reference material",
      "Quiet study zones for students",
      "Regularly updated academic and exam-oriented resources"
    ],
    image: "https://scontent.fbwa5-1.fna.fbcdn.net/v/t39.30808-6/605538029_852066597748101_5504829562623249442_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeEMz_er4_MO62VsMIfU5n67ynT8KDBYvJfKdPwoMFi8lzJKLH9uaTMseWcNm8yZZYmekNLQHB1UmWJB-SRjStFt&_nc_ohc=Y6Z9QAQ7N40Q7kNvwEeyCQe&_nc_oc=AdnHxLyc1BmrJZx4onhaiBdE1uOzMatjKy3CknELd6xKYprLzT0z_GpQxWxKy_ajHYM&_nc_zt=23&_nc_ht=scontent.fbwa5-1.fna&_nc_gid=ByJF70HbqGZ2Kp0WNu6gDg&oh=00_Aft-qt8Iw1v1d8CT-vMctMU-o6iTZz5zyaZeOsQRh0Q68w&oe=698FC705",
    blueBackground: true
  }
];


function Facilities() {
    const facilitiesData = [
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
     
       <Navbar/>
        <div className="facilities-section">
            <div className="facilities-header">
                <h4>About &gt; Our Team</h4>
            </div>

            <div className="facilities-content">
                <h2>
                    Our
                    <span className="highlight">Facilities</span>
                </h2>

                <p>Designed to support learning, safety, and holistic development. </p>

                <div className="facilities-cards">
                    {facilitiesData.map((facilities, index) => (
                        <div key={index} className="facilities-card">
                            <img src={facilities.img} alt={facilities.title} />
                            <h3>{facilities.title}</h3>
                            <p className="cp">{facilities.paragraph}</p>
                        </div>

                    ))}
                </div>

                <div className="facilities-container">
      <h2>Featured <span className="highlight">Facilities</span></h2>
      {facilities.map((facility, index) => (
        <div
          key={index}
          className={`facility-card ${facility.blueBackground ? "blue-bg" : ""}`}
        >
          <div className="facility-image">
            <img src={facility.image} alt={facility.title} />
          </div>
          <div className="facility-content">
            <h3>{facility.title}</h3>
            <ul>
              {facility.description.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
    </div>
    </div>
    <Footer />
     </>
    );
};


export default Facilities