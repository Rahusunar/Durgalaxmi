// import React from "react";
// import Navbar from "../Home/Navbar";
// import Footer from "../Home/Footer";
// import "../Style/about/aboutheader.css";
// import about from "../../assets/About/about.png";
// import intro from "../../assets/About/intro.jpg";
// import "../Style/about/Introduction_Overview.scss";
// import About from "./About";
// import data from "../../data/about.json";
// function Introduction_Overview() {
//   const Data = data.aboutData.intro;
//   console.log(Data.ImageSrc);

//   return (
//     <>
//       <Navbar />
//       <main>
//         <div className="top">
//           <div className="introduction-header">
//             <h4>About &gt; Introduction </h4>
//           </div>
//           {/* <span>{"About > Introduction"}</span>
//             <img src={about} alt="" /> */}
//         </div>
//         <div className="container">
//           <div className="bottom">
//             <div className="Image">
//               <img src={intro} alt="" />
//             </div>
//             <div className="text">
//               <h2>Welcome To Durgalaxmi</h2>
//               <p className="p1">
//                 Durgalaxmi Model Secondary School is a well-established
//                 community-based educational institution located in Godawari-02,
//                 Attariya, Kailali, Sudurpaschim Province, Nepal. Founded in 1973
//                 AD (2030 BS), the school has been serving the community with a
//                 strong commitment to quality education and student
//                 development.{" "}
//               </p>
//               <p className="p2">
//                 The school is affiliated with the National Examinations Board
//                 (NEB) and approved by the Ministry of Education, Nepal. It
//                 offers Ten Plus Two (+2) programs in Education, Humanities,
//                 Management, Science, and Computer Engineering, designed to
//                 prepare students for higher education, professional careers, and
//                 responsible citizenship
//               </p>
//               <p className="p3">
//                 The school is affiliated with the National Examinations Board
//                 (NEB) and approved by the Ministry of Education, Nepal. It
//                 offers Ten Plus Two (+2) programs in Education, Humanities,
//                 Management, Science, and Computer Engineering, designed to
//                 prepare students for higher education, professional careers, and
//                 responsible citizenship
//               </p>
//               <p className="p4">
//                 The school maintains a moderate and affordable fee structure and
//                 provides scholarships for deserving and economically
//                 disadvantaged students, ensuring inclusive and accessible
//                 education for all. Through continuous improvement, innovation,
//                 and community involvement, Durgalaxmi Model Secondary School
//                 strives to nurture confident, skilled, and responsible
//                 individuals ready to meet future challenges.
//               </p>
//             </div>
//           </div>
//           <About />
//         </div>
//       </main>

//       <Footer />
//     </>
//   );
// }

// export default Introduction_Overview;



import React from "react";
import Navbar from "../Home/Navbar";
import Footer from "../Home/Footer";
import "../Style/about/aboutheader.css";
import about from "../../assets/About/about.png";
import intro from "../../assets/About/intro.jpg";
import styles from "../Style/about/Introduction_Overview.module.css";
import About from "./About";
import data from "../../data/about.json";

function Introduction_Overview() {
  const Data = data.aboutData.intro;
  console.log(Data.ImageSrc);

  return (
    <>
      <Navbar />

      <main className={styles.main}>
        <div className={styles.top}>
          <div className="introduction-header">
            <h4>About &gt; Introduction </h4>
          </div>

          {/* <span>{"About > Introduction"}</span>
          <img src={about} alt="" /> */}
        </div>

        <div className={styles.container}>
          <div className={styles.bottom}>
            <div className={styles.Image}>
              <img src={intro} alt="" />
            </div>

            <div className={styles.text}>
              <h2>Welcome To Durgalaxmi</h2>

              <p className="p1">
                Durgalaxmi Model Secondary School is a well-established
                community-based educational institution located in Godawari-02,
                Attariya, Kailali, Sudurpaschim Province, Nepal. Founded in
                1973 AD (2030 BS), the school has been serving the community
                with a strong commitment to quality education and student
                development.{" "}
              </p>

              <p className="p2">
                The school is affiliated with the National Examinations Board
                (NEB) and approved by the Ministry of Education, Nepal. It
                offers Ten Plus Two (+2) programs in Education, Humanities,
                Management, Science, and Computer Engineering, designed to
                prepare students for higher education, professional careers, and
                responsible citizenship
              </p>

              <p className="p3">
                The school is affiliated with the National Examinations Board
                (NEB) and approved by the Ministry of Education, Nepal. It
                offers Ten Plus Two (+2) programs in Education, Humanities,
                Management, Science, and Computer Engineering, designed to
                prepare students for higher education, professional careers, and
                responsible citizenship
              </p>

              <p className="p4">
                The school maintains a moderate and affordable fee structure and
                provides scholarships for deserving and economically
                disadvantaged students, ensuring inclusive and accessible
                education for all. Through continuous improvement, innovation,
                and community involvement, Durgalaxmi Model Secondary School
                strives to nurture confident, skilled, and responsible
                individuals ready to meet future challenges.
              </p>
            </div>
          </div>

          <About />
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Introduction_Overview;