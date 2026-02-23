import React from 'react'
import { FaCalendar } from 'react-icons/fa'
import Navbar from '../Home/Navbar'
import Footer from '../Home/Footer'
import "../Publications/css/Teacherpub.css"
function Teacherpublication() {
  return (
 <>
    <Navbar />

            <div className="publicationTeacher-section">
                <div className="publicationTeacher-header">
                    <h4>Publications</h4>
                </div>
                <div className="heading">
                <h1>Publications From <span> Teacher</span></h1>
                </div>
                <div className="publicationTeacher-card">
                    <div className="publicationTeacher-img">
                        <img src="/src/assets/images/publication.jpg" alt="publication" />
                    </div>

                    <div className="publicationTeacher-content">
                        <h2>Integrating Technology in Classroom Learning</h2>

                        <div className="publicationTeacher-date">
                          
                            <p>Author: Ashish Upadhayay</p>
                        </div>

                        <div className="publicationTeacher-buttons">
                          <a href=""><button>Read</button></a>  
                         
                        </div>
                    </div>
                </div>


             <div className="publicationTeacher-card">
                    <div className="publicationTeacher-img">
                        <img src="/src/assets/images/publication.jpg" alt="publication" />
                    </div>

                    <div className="publicationTeacher-content">
                        <h2>Integrating Technology in Classroom Learning</h2>

                        <div className="publicationTeacher-date">
                          
                            <p>Author: Ashish Upadhayay</p>
                        </div>

                        <div className="publicationTeacher-buttons">
                          <a href=""><button>Read</button></a>  
                         
                        </div>
                    </div>
                </div> <div className="publicationTeacher-card">
                    <div className="publicationTeacher-img">
                        <img src="/src/assets/images/publication.jpg" alt="publication" />
                    </div>

                    <div className="publicationTeacher-content">
                        <h2>Integrating Technology in Classroom Learning</h2>

                        <div className="publicationTeacher-date">
                          
                            <p>Author: Ashish Upadhayay</p>
                        </div>

                        <div className="publicationTeacher-buttons">
                          <a href=""><button>Read</button></a>  
                         
                        </div>
                    </div>
                </div> <div className="publicationTeacher-card">
                    <div className="publicationTeacher-img">
                        <img src="/src/assets/images/publication.jpg" alt="publication" />
                    </div>

                    <div className="publicationTeacher-content">
                        <h2>Integrating Technology in Classroom Learning</h2>

                        <div className="publicationTeacher-date">
                          
                            <p>Author: Ashish Upadhayay</p>
                        </div>

                        <div className="publicationTeacher-buttons">
                          <a href=""><button>Read</button></a>  
                         
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
 
 </>
  )
}

export default Teacherpublication