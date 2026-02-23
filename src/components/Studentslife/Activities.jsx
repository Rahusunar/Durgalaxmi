import React from "react";
import "../Studentslife/css/Activities.css";
import activityImg from "/src/assets/images/activityImg.jpg";
import nccImg from "/src/assets/images/ncc.jpg";
import nccImg2 from "/src/assets/images/ncc2.jpg";
import Navbar from "../Home/Navbar";
import Footer from "../Home/Footer";
const Activities = () => {
    const activityData = [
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

    const nccData = [
        { title: "National Cadet Corps (NCC)", paragraph: "Basic military training, discipline, leadership, and national service orientation.", img: nccImg },
        { title: "Scouts Program", paragraph: "Outdoor skills, discipline, leadership, and community service training.", img: nccImg2 },
   
         { title: "Scouts Program", paragraph: "Outdoor skills, discipline, leadership, and community service training.", img: nccImg2 },     
    ]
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
                    {activityData.map((activity, index) => (
                        <div key={index} className="activity-card">
                            <img src={activity.img} alt={activity.title} />
                            <h3>{activity.title}</h3>
                            <p className="cp">{activity.paragraph}</p>
                        </div>
                        
                    ))}
                </div>

                <div className="NCC">
                    <h2 className="h2">Uniformed & <span className="highlight">Service-Based Activities</span></h2>

                    <div className="ncc-cards">
                        {nccData.map((item, index) => (
                            <div key={index} className="ncc-card">
                                <img src={item.img} alt={item.title} />
                                <h3>{item.title}</h3>
                                <p className="np">{item.paragraph}</p>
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
