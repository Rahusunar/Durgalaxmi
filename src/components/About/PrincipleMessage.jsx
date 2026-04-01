import React from 'react'
import Navbar from '../Home/Navbar'
import Footer from '../Home/Footer'
import about from "../../assets/About/about.png"
import intro from "../../assets/About/Principle.jpg"
import "../Style/about/Introduction_Overview.scss"
import About from './About'
import "../Style/about/aboutheader.css"
import data from '../../data/about.json'
function PrincipleMessage() {
  return (
<>
    <Navbar/>

    <main>
    

        
        <div className="top">
             <div className="introduction-header">
                <h4>About &gt; Principal Message </h4>
            </div>
            {/* <span>{"About > Introduction"}</span>
            <img src={about} alt="" /> */}

        </div>
        <div className="container">
        <div className="bottom">
            <div className="Image">
                <img src={intro} alt="" />
            </div>
            <div className="text">
                    <h2>Message From Principal</h2>
                   <p className="p1">It is my great pleasure to welcome you to Durgalaxmi Model Secondary School. Our school has a long tradition of academic excellence, discipline, and community service, and we remain committed to providing a safe, supportive, and inspiring learning environment for every student.</p>
                   <p className="p2">We believe that education is not only about academic achievement but also about building character, confidence, and responsibility. Our dedicated teachers work closely with students to encourage critical thinking, creativity, and practical skills that prepare them for higher education and future careers.</p>
                   <p className="p3">To our students, I encourage you to remain curious, disciplined, and committed to your goals. Make the best use of the opportunities provided by the school and strive to become responsible and capable individuals. To our respected guardians, your guidance, trust, and cooperation play a vital role in your child’s success, and we value your continued support.</p>
                   <p className="p4">To our students, I encourage you to remain curious, disciplined, and committed to your goals. Make the best use of the opportunities provided by the school and strive to become responsible and capable individuals. To our respected guardians, your guidance, trust, and cooperation play a vital role in your child’s success, and we value your continued support.</p>
                   <p className='p5'>Warm Regards  <br />Bir Singh Mahata</p>     
            </div>

        </div>
        <About/>
        </div>
    </main>


    <Footer/>
</>

  )
}

export default PrincipleMessage