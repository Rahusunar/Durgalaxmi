import { FaBus, FaBook } from "react-icons/fa";
import { GiChemicalDrop, GiMicroscope } from "react-icons/gi";
import { MdComputer, MdSmartScreen } from "react-icons/md";
import { TbAtom } from "react-icons/tb";
import { FaBasketballBall } from "react-icons/fa";
import "../Style/HomePage/facilities.css";
import { Link } from "lucide-react";
function Facilities() {
  const items = [
    { icon: <FaBus />, text: "Transportation", color: "#A5C2F8" },
    { icon: <GiChemicalDrop />, text: "Chemistry Lab", color: "#B6F8A5" },
    { icon: <TbAtom />, text: "Physics Lab", color: "#F8B6A5" },
    { icon: <MdComputer />, text: "Computer Lab", color: "#F8EBA5" },
    { icon: <GiMicroscope />, text: "Biology Lab", color: "#F8A5F2" },
    { icon: <FaBook />, text: "Library", color: "#A5E2F8" },
    { icon: <MdSmartScreen />, text: "Smartboards", color: "#A5E2F8" },
    { icon: <FaBasketballBall />, text: "Sports", color: "#F8EBA5" },
  ];

  return (
    <section className="facilities-section">
      <h2>Facilities Don't Stop</h2>
      <p className="description">
        Durgalaxmi school offers state-of-the-art facilities including smart classrooms,
        modern labs, a digital library, and vibrant campus amenities. We ensure a supportive
        environment for both academic excellence and student well-being.
      </p>

      <div className="facilities-grid">
        {items.map((item, index) => (
         <>
         <a href="StudentLife/Facilities">
          <div
            key={index}
            className="facility-card"
            style={{ backgroundColor: item.color }}
          > 
            {item.icon && <div className="facility-icon">{item.icon}</div>}
            <p className="facility-text">{item.text}</p>
         
          </div>
        </a>
        </>
        
        ))}
      </div>
      <a className="read-more-btn" href="StudentLife/Facilities">Read More &gt;&gt;</a>
      {/* <button  className="read-more-btn">Read More &gt;&gt;</button> */}
    </section>
  );
}

export default Facilities;
