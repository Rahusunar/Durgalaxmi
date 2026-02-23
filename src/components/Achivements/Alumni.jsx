import React from 'react'
import Navbar from '../Home/Navbar'
import Footer from '../Home/Footer'
import "./css/Alumni.css"
function Alumni() {
  return (
    <>
      <Navbar />
      <div className="Alumni-section">

        <div className="Alumni-header">
          <h4>Achievements &gt; Trophies Collection</h4>
        </div>
        <div className="Alumni-heading">
          <h1>Durgalaxmi <span>Alumni Association</span> </h1>
          <div className="p">
          <p>Alumni Association of Durgalaxmi School was officially established under the leadership and founding initiative of Ashish Pokhrel. An ad hoc committee comprising four members was formed to initiate its activities and structural development. The association has since been officially registered and works in close coordination with the school for the betterment of society. Its primary objective is to create a strong and unified platform for former students of Durgalaxmi to connect, collaborate, and contribute collectively toward institutional growth and social impact.</p>
        </div>
        </div>
        <div className="Alumni-content">
          <h3>Success Stories</h3>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default Alumni