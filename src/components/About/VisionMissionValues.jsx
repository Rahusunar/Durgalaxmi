import React from 'react'
import Navbar from '../Home/Navbar'
import Footer from '../Home/Footer'
import about from "../../assets/About/about.png"
import intro from "../../assets/About/Vision.png"
import "../Style/about/Vision.scss"
import About from './About'
function VisionMissionValues() {
  return (
<>
    <Navbar/>
    <main>
    

        
        <div className="top">
           <div className="introduction-header">
          <h4>About &gt; Vision, Mission and Values </h4>
        </div>

        </div>
        <div className="container">
        <div className="bottom">
            <div className="Image">
                <img src={intro} alt="" />
            </div>
            <div className="text">
                    <h2>हाम्रो इच्छा घर–घरमा शिक्षा
</h2>
                    <h2>Our Vision</h2>
                   <p className="p">
                    To be a leading institution that empowers students to become lifelong learners, responsible citizens, and future leaders. We envision a nurturing environment where academic excellence, ethical conduct, and holistic development go hand in hand, preparing students to face global challenges with confidence, creativity, and compassion.
                    </p>
                   <p className="pV">
                    <ul>
                        <li>To provide a comprehensive and quality education that balances academic rigor with personal growth</li>
                        <li>To foster critical thinking, problem-solving, and innovative skills through interactive and experiential learning.</li>
                        <li>To nurture moral values, social responsibility, and respect for diversity in every student.</li>
                        <li>To create a safe, inclusive, and supportive environment that encourages curiosity and creativity.</li>
                        <li>To collaborate actively with parents, community, and educators to ensure the holistic development of every learner.</li>
                    </ul>
                   
                   </p>
                     <h2>Our Core Values</h2>
                   <p className="pV">
                         <ul>
                        <li>To provide a comprehensive and quality education that balances academic rigor with personal growth</li>
                        <li>To foster critical thinking, problem-solving, and innovative skills through interactive and experiential learning.</li>
                        <li>To nurture moral values, social responsibility, and respect for diversity in every student.</li>
                        <li>To create a safe, inclusive, and supportive environment that encourages curiosity and creativity.</li>
                        <li>To collaborate actively with parents, community, and educators to ensure the holistic development of every learner.</li>
                    </ul>
                   </p>
                  
            </div>

        </div>
        <About/>
        </div>
    </main>


    <Footer/>
</>
  )
}

export default VisionMissionValues