// import React from 'react'
import Navbar from '../Home/Navbar'
import Footer from '../Home/Footer'
// import about from "../../assets/About/about.png"
import intro from "../../assets/About/ChairPerson.jpg"
import styles from  "../Style/about/Introduction_Overview.module.css"
import About from './About'
import "../Style/about/aboutheader.css"
// import data from '../../data/about.json'


function ChairPerson() {
  return (
    <>
      <Navbar />
      <main className={styles.main}>
        <div className={styles.top}>
          <div className="introduction-header">
            <h4>About &gt; Chairman Message</h4>
          </div>
        </div>

        <div className={styles.container}>
          <div className={styles.bottom}>
            <div className={styles.image}>
              <img src={intro} alt="" />
            </div>

            <div className={styles.text}>
              <h2>Message From Chairperson</h2>
              <p className="p1">
                It is a matter of pride and responsibility for us to lead
                Durgalaxmi Model Secondary School, an institution built on
                strong values, discipline, and a commitment to quality
                education. As the Chairperson, my foremost responsibility is to
                ensure that the school continues to grow with a clear vision,
                and ethical governance
              </p>
              <p className="p2">
                In an ever-changing world, education must evolve without
                compromising its core principles. Our focus remains on
                strengthening academic standards, improving infrastructure, and
                creating opportunities that help students compete confidently at
                national and global levels. Every decision taken by the
                management is guided by the long-term interest of students and
                the trust placed in us by parents and guardians.
              </p>
              <p className="p3">
                To our students, remember that success is not achieved by talent
                alone, but by discipline, consistency, and integrity. Use your
                time at school wisely and develop habits that will serve you
                throughout life. To our respected guardians, your trust
                motivates us to maintain transparency, accountability, and
                continuous improvement in every aspect of the institution
              </p>
              <p className="p4">
                Together, with a shared commitment from management, teachers,
                students, and guardians, Durgalaxmi Model Secondary School will
                continue to move forward as a center of learning that produces
                capable, responsible, and socially conscious individuals.
              </p>
              <p className="p5">
                Warm Regards <br /> Hari Datta Bhattarai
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

export default ChairPerson;