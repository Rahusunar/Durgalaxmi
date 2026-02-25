import React from 'react'
import Top from '../Top'
import Navbar from '../Home/Navbar'
import Footer from '../Home/Footer'
import '../Style/Academics/Evaluation.scss'
function EvaluationGrading() {
  return (
    <>
    <Navbar/>
    <Top title={'Evaluation & Grading'}/>
    <div className="EvaluationContainer">
        <div className="first">
            <h1>Evaluation & Grading</h1>

        </div>
        <div className="second">
            <p>At Durgalaxmi Model Secondary School, we evaluate and grade students strictly in accordance with the rules and guidelines set by the National Examination Board (NEB). Our assessment system is designed to fairly measure academic performance, practical skills, and overall development, ensuring transparency, consistency, and support for every student’s learning journey.</p>

        </div>
        <div className="third">
            <p>Here’s the detailed document regarding evaluation and grading:</p>

        </div>
        <div className="fourth">
            <button>
                <i class="ri-arrow-down-line"></i>
                Download
            </button>
            <button>
                Preview

            </button>
        </div>
    </div>
    <Footer/>
    </>
  )
}

export default EvaluationGrading