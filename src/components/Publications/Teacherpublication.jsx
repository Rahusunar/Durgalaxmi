import React from 'react'
import { FaCalendar } from 'react-icons/fa'
import Navbar from '../Home/Navbar'
import Footer from '../Home/Footer'
import "../Publications/css/Teacherpub.css"
import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import { useTranslation } from "react-i18next";
import { Link } from 'react-router-dom'
import config from '../../config';
function Teacherpublication() {
    const [Teacher, setTeacher] = useState([])
    const {i18n} = useTranslation(); 
    useEffect(() => {
        axios.get(`${config.BASE_URL}/Publication/teacher-publications/`).then((res)=>{
            console.log(res.data)
            setTeacher(res.data)
        })

    }, [])
    
  return (
 <>
    <Navbar />

            <div className="publicationTeacher-section">
                <div className="introduction-header">
                    <h4>Teacher Publications</h4>
                </div>
                <div className="heading">
                <h1 className="Publicationh1">Publications From <span> Teacher</span></h1>
                </div>
                {Teacher.map((item,index)=>(
                    <div className="publicationTeacher-card" key={index}>
                    <div className="publicationTeacher-img">
                        <img src={`${config.BASE_URL}${item.image}`} alt="publication" />
                    </div>

                    <div className="publicationTeacher-content">
                        <h2>{i18n.language ==='en'?item.title_en:item.title_ne}</h2>

                        <div className="publicationTeacher-date">
                          
                            <p>Author:{i18n.language ==='en'?item.author_en:item.author_ne}</p>
                        </div>

                        <div className="publicationTeacher-buttons">
                          <Link to={`/Publications/TeacherDetails/${item.id}`}><button>Read</button></Link>  
                         
                        </div>
                    </div>
                </div>

                ))}

            </div>

            <Footer />
 
 </>
  )
}

export default Teacherpublication