// import '../Style/HomePage/Footer.css'
// import {
//   FaFacebookF,
//   FaInstagram,
//   FaYoutube,
//   FaPhoneAlt,
//   FaEnvelope,
//   FaMapMarkerAlt,
// } from "react-icons/fa";
// import { LinkPreview } from '../ui/link-preview';
// const Footer = () => {
//   return (
//     <footer className="footer">
//       <div className="footer-container">

//         <div className="footer-about">
//           <img
//             src="/src/assets/images/logo2.png"
//             alt="School Logo"
//             className="footer-logo"
//           />
//           <p>
//             Established to deliver quality education, Durgalaxmi Model
//             Secondary School is recognized for academic discipline and
//             consistent performance.
//           </p>

//           <div className="footer-social">
//             <FaFacebookF />
//             <FaInstagram />
//             <FaYoutube />
//           </div>
//         </div>

//         {/* Quick Links */}
//         <div className="footer-links">
//           <h3>Quick Links</h3>
//           <ul>
//             <li>Home</li>
//             <li>About</li>
//             <li>Academics</li>
//             <li>Gallery</li>
//             <li>Scholarships</li>
//             <li>Board Toppers</li>
//           </ul>
//         </div>

//         {/* Resources */}
//         <div className="footer-links">
//           <h3>Resources</h3>
//           <ul>
//             <li>Notice</li>
//             <li>Calender</li>
//             <li>Publication</li>
//             <li>News</li>
//             <li>Download Center</li>
//             <li>Bus Routes</li>
//           </ul>
//         </div>

//         {/* Contact */}
//         <div className="footer-contact">
//           <h3>Contact Us</h3>
//           <p>
//             <FaPhoneAlt /> +977 1234567890
//           </p>
//           <p>
//             <FaEnvelope /> durgalaxmi2030@gmail.com.np
//           </p>
//           <p>
//             <FaMapMarkerAlt /> Godawari-02, Attariya, Kailali
//           </p>
//         </div>
//       </div>

//       {/* Bottom Bar */}
//       <div className="footer-powered-mobile">
//         <div className="powered-left">
//           <h4>Powered By</h4>
//           <img src="/src/assets/images/websaathy.png" alt="WebSaathy" className="powered-logo" />
//         </div>

//         <div className="powered-right">
//           <img src="/src/assets/images/Qr.png" alt="QR Code" className="powered-qr" />
//         </div>
//       </div>
//       <div className="footer-bottom">
//         <p>
//           © Copyright 2082 Durgalaxmi Model Secondary School | All Rights
//           Reserved
//         </p>
//         <div className="made">
//           <p>Made By :- <a href="https://websaathy.com/">
//             <LinkPreview url="https://websaathy.com" className="font-bold">
//           websaathy
//         </LinkPreview>{" "}
//           </a> </p>
//         </div>
//       </div>

//     </footer>
//   );
// };

// export default Footer;

import "../Style/HomePage/Footer.css";
import websaathy from "../../assets/images/3d_websaathy.png";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { LinkPreview } from "../ui/link-preview";
import logo2 from "../../assets/images/logo2.png";
// import websaathy from '../../assets/images/websaathy.png'
import Qr from "../../assets/images/Qr.png";
const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-about">
          <img src={logo2} alt="School Logo" className="footer-logo" />
          <p>
            Established to deliver quality education, Durgalaxmi Model Secondary
            School is recognized for academic discipline and consistent
            performance.
          </p>

          <div className="footer-social">
            <FaFacebookF />
            <FaInstagram />
            <FaYoutube />
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <a href="/">
              <li>Home</li>
            </a>
            <a href="/about/Introduction/Overview/">
              <li>About</li>
            </a>
            <a href="/Academics/AcademicsProgram">
              <li>Academics</li>
            </a>
            <a href="/Gallery">
              <li>Gallery</li>
            </a>
            <a href="/Academics/ScholarshipsProgram">
              <li>Scholarships</li>
            </a>
            <a href="/Achievements/Boardtoppers">
              <li>Board Toppers</li>
            </a>
          </ul>
        </div>

        {/* Resources */}
        <div className="footer-links">
          <h3>Resources</h3>
          <ul>
            <a href="/Notices">
              <li>Notice</li>
            </a>
            <a href="/calender">
              <li>Calender</li>
            </a>
            <a href="/Publications/Schoolpublication">
              <li>Publication</li>
            </a>
            <a href="/NewsAndEvents">
              <li>News</li>
            </a>
            <a href="/Academics/LearningResources">
              <li>Download Center</li>
            </a>
            <a href="/BusRoutes">
              <li>Bus Routes</li>
            </a>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>
            <FaPhoneAlt /> +977 1234567890
          </p>
          <p>
            <FaEnvelope /> durgalaxmi2030@gmail.com.np
          </p>
          <p>
            <FaMapMarkerAlt /> Godawari-02, Attariya, Kailali
          </p>
        </div>
      </div>

      {/* Bottom Bar */}

      <div className="footer-bottom">
        <p>
          © Copyright 2082 Durgalaxmi Model Secondary School | All Rights
          Reserved
        </p>
        <div className="bottom-right">
          
            <span>Made By :- </span>
            <a href="https://websaathy.com/">
              <img className="websaathy" src={websaathy} alt="WebSaathy" />
            </a>
          
        </div>
      </div>
    </footer>
  );
};

export default Footer;
