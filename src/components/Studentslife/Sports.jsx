import React, { useState, useEffect } from 'react'
import "../Studentslife/css/sports.css"
import Navbar from "../Home/Navbar";
import Footer from "../Home/Footer";
import api from '../api/axios';
import { useTranslation } from "react-i18next";
function Sports() {
    const { i18n} = useTranslation();
    const [Data, setData] = useState([])
    const [Loading, setLoading] = useState(true)
    
    useEffect(() => {
    api.get("student_life/sports-achievements/")
      .then((res) => {
        setData(res.data);
         console.log(res.data);
        setLoading(false);})
      .catch((err) => {
        console.error(err);
        setLoading(false);
      }) }, []);

     if (Loading) return <p>Loading...</p>;

    return (
        <>
        <Navbar />
        <div className="Sports-section">
            <div className="Sports-header">
                <h4>Student Life &gt; Sports</h4>
            </div>
            <div className="Sports-content">
                <h2> <span className='highlight'> Sports </span>at Durgalaxm</h2>
                <p>Durgalaxmi Model Secondary School places strong emphasis on physical education and competitive sports as an essential part of holistic student development. The school actively participates in all major inter-school sports competitions, including district, municipal, and regional level events.
                    <p>
                        Our students regularly represent the school in prestigious tournaments such as the Rastrapati Running Shield, inter-school athletics meets, and various sports championships organized by educational and sports authorities. Through these platforms, students develop discipline, teamwork, leadership, and competitive spirit.
                    </p>
                    <p>
                        The school also organizes an Annual Sports Day, providing every student the opportunity to participate in track and field events, team sports, and recreational games. This event encourages inclusiveness, physical fitness, and school-wide engagement beyond academics.
                    </p>
                    With regular training, dedicated supervision, and structured practice sessions, Durgalaxmi Model Secondary School strives to promote sportsmanship, healthy competition, and excellence in sports alongside academic achievement.</p>
            </div>
            <div className="sports">
                <h1 className='h1'>Recent <span className='highlight'>Sports Achivements</span></h1>
                <div className="sports-cards">
                    {Data.map((item,index)=>{
                        return(
                        <>   
                            <div className="sports-card" key={index}>
                        <div className="sports-img">
                            <img src={`${item.image}`} alt={item.title} />
                            <h2>{i18n.language ==='en'?item.title_en:item.title_ne}}</h2>
                        </div>

                        <div className="sports-info">
                            <p>
                                {i18n.language ==='en'?item.description_en:item.description_ne}
                            </p>
                        </div>
                    </div>
                    </> 

                        )
                    })}
                
                 
                     
                </div>
            </div>
        </div>
        <Footer />
        </>
    )
}

export default Sports