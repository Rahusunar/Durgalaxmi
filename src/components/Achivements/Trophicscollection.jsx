import React from 'react'
import Navbar from '../Home/Navbar'
import Footer from '../Home/Footer'
import "../Achivements/css/Trophicscollection.css"
import trophis from "/src/assets/images/trophis.png"
import trophis1 from "/src/assets/images/trophis1.jpg"
import trophis2 from "/src/assets/images/trophis2.jpg"
import trophis3 from "/src/assets/images/trophis3.jpg"

function Trophicscollection() {
    const TrophicsData = [
        { paragraph: "Runner Up Municipality Cricket Championship 2025", img: trophis },
        { paragraph: "Encouraging imagination and innovation", img: trophis1 },
        { paragraph: "Pushpanjani Under 10 Class Cricket Tournament Champions", img: trophis2 },
        { paragraph: "Winner of Rastrapati Running Shield Championship 2082", img: trophis3 },
        { paragraph: "Runner Up Municipality Cricket Championship 2025", img: trophis },
        { paragraph: "Encouraging imagination and innovation", img: trophis1 },
        { paragraph: "Pushpanjani Under 10 Class Cricket Tournament Champions", img: trophis2 },
        { paragraph: "Winner of Rastrapati Running Shield Championship 2082", img: trophis3 },
        { paragraph: "Runner Up Municipality Cricket Championship 2025", img: trophis },
        { paragraph: "Encouraging imagination and innovation", img: trophis1 },
        { paragraph: "Pushpanjani Under 10 Class Cricket Tournament Champions", img: trophis2 },
        { paragraph: "Winner of Rastrapati Running Shield Championship 2082", img: trophis3 },
        { paragraph: "Pushpanjani Under 10 Class Cricket Tournament Champions", img: trophis2 },
        { paragraph: "Winner of Rastrapati Running Shield Championship 2082", img: trophis3 },

    ];
    return (
        <>
            <Navbar />
            <div className="Trophics-section">

                <div className="Trophics-header">
                    <h4>Achievements &gt; Trophies Collection</h4>
                </div>
                <div className="Trophics-content">
                    <h2>
                        Our <span className="highlight"> Trophics Collection</span>
                    </h2>

                    <p>
                        Our trophies reflect consistent excellence and competitive success.
                    </p>

                    <div className="Trophics-cards">
                        {TrophicsData.map((Trophics, index) => (
                            <div key={index} className="Trophics-card">
                                <img src={Trophics.img} alt={Trophics.title} />
                                <p className="cp">{Trophics.paragraph}</p>
                            </div>

                        ))}
                    </div>

                </div>
            </div>

            <Footer />
        </>
    )
}

export default Trophicscollection