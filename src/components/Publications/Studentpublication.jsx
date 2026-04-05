import React,{useState,useEffect} from 'react'
import Navbar from '../Home/Navbar'
import Footer from '../Home/Footer'
import "../Publications/css/Studentpub.css"
import { FaCalendar } from 'react-icons/fa'
import { useTranslation } from "react-i18next";
import axios from 'axios'
import config from '../../config';
import { Link } from 'react-router-dom'
function Studentpublication() {
       const [Teacher, setTeacher] = useState([])
        const {i18n} = useTranslation(); 
        useEffect(() => {
            axios.get(`${config.BASE_URL}/Publication/student-publications/`).then((res)=>{
                console.log(res.data)
                setTeacher(res.data)
            })
    
        }, [])
  return (
  <>
    <Navbar />

            <div className="publicationStudent-section">
                <div className="introduction-header">
                    <h4> Student Publications</h4>
                </div>
                <div className="heading-Student">
                <h1 className="Publicationh1">Publications From <span> Student</span></h1>
                </div>

                      {Teacher.map((item,index)=>(
                    <div className="publicationStudent-card" key={index}>
                    <div className="publicationStudent-img">
                        <img src={`${config.BASE_URL}${item.image}`} alt="publication" />
                    </div>

                    <div className="publicationStudent-content">
                        <h2>{i18n.language ==='en'?item.title_en:item.title_ne}</h2>

                        <div className="publicationStudent-date">
                          
                            <p>Author: {i18n.language ==='en'?item.author_en:item.author_ne}</p>
                        </div>

                        <div className="publicationStudent-buttons">
                          <Link to={`/Publications/StudentDetails/${item.id}`}><button>Read</button></Link>  
                         
                        </div>
                    </div>
                </div>
              

                ))}
                <div className="publicationStudent-card">
                    <div className="publicationStudent-img">
                        <img src="/src/assets/images/publication.jpg" alt="publication" />
                    </div>

                    <div className="publicationStudent-content">
                        <h2>Golden Time At Pokhara (Travellogue)</h2>

                        <div className="publicationStudent-date">
                          
                            <p>Author: Ashish Upadhayay</p>
                        </div>

                        <div className="publicationStudent-buttons">
                          <a href=""><button>Read</button></a>  
                         
                        </div>
                    </div>
                </div>
      <div className="publicationStudent-card">
                    <div className="publicationStudent-img">
                        <img src="/src/assets/images/publication.jpg" alt="publication" />
                    </div>

                    <div className="publicationStudent-content">
                        <h2>Golden Time At Pokhara (Travellogue)</h2>

                        <div className="publicationStudent-date">
                          
                            <p>Author: Ashish Upadhayay</p>
                        </div>

                        <div className="publicationStudent-buttons">
                          <a href=""><button>Read</button></a>  
                         
                        </div>
                    </div>
                </div>
      <div className="publicationStudent-card">
                    <div className="publicationStudent-img">
                        <img src="/src/assets/images/publication.jpg" alt="publication" />
                    </div>

                    <div className="publicationStudent-content">
                        <h2>Golden Time At Pokhara (Travellogue)</h2>

                        <div className="publicationStudent-date">
                          
                            <p>Author: Ashish Upadhayay</p>
                        </div>

                        <div className="publicationStudent-buttons">
                          <a href=""><button>Read</button></a>  
                         
                        </div>
                    </div>
                </div>


     
            </div>

            <Footer />
 
 </>
  )
}

export default Studentpublication