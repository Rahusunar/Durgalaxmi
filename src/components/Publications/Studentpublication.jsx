import React from 'react'
import Navbar from '../Home/Navbar'
import Footer from '../Home/Footer'
import "../Publications/css/Studentpub.css"
import { FaCalendar } from 'react-icons/fa'

function Studentpublication() {
  return (
  <>
    <Navbar />

            <div className="publicationStudent-section">
                <div className="publicationStudent-header">
                    <h4>Publications</h4>
                </div>
                <div className="heading-Student">
                <h1>Publications From <span> Student</span></h1>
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