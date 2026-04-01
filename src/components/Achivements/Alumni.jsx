import React from 'react'
import Navbar from '../Home/Navbar'
import Footer from '../Home/Footer'
import "./css/Alumni.css"
import AlumniTestimonialSlider from './AlumniTestimonialSlider'
import StudentTestimonialsSlider from './StudentTestimonialsSlider'
function Alumni() {
  const testimonials2 = [
    {
      id: 1,
      quote:
        "Bhattа Kaji is a proud alumnus of Durgalaxmi who has successfully built his career in the global technology industry. Currently serving at Microsoft, he represents the dedication, discipline, and strong academic foundation nurtured during his time at Durgalaxmi. Through continuous learning, technical excellence, and professional commitment, Bhattа Kaji has progressed into an international work environment where innovation, problem-solving, and high standards define daily performance. His journey reflects what focused effort and the right educational base can achieve.",
      name: "Bharat Nepali",
      role: "Class 12 Student / Computer Engineering Faculty",
    },
    {
      id: 2,
      quote:
        "The environment at Durgalaxmi helped me build discipline, confidence, and a clear direction for my future. The support from teachers and peers made learning meaningful.",
      name: "Sunil Pari",
      role: "Class 12 Student / Computer Engineering Faculty",
    },
    {
      id: 3,
      quote:
        "I always felt encouraged to ask questions, try new ideas, and improve every day. That habit continues to help me in higher studies and beyond.",
      name: "Asha Khatri",
      role: "Class 12 Student / Computer Engineering Faculty",
    },
    {
      id: 4,
      quote:
        "The school taught me more than lessons from books. It taught me responsibility, teamwork, and how to stay committed to my goals.",
      name: "Ramesh Thapa",
      role: "Class 12 Student / Computer Engineering Faculty",
    },
  ];
  

  
  const testimonials = [
    {
      quote:
        "Bhattа Kaji is a proud alumnus of Durgalaxmi who has successfully built his career in the global technology industry. Currently serving at Microsoft, he represents dedication, discipline, and strong academic foundation.",
      name: "Bikram Singh Rana",
      batch: "2071 SLC Batch Durgalaxmi",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80",
    },
    {
      quote:
        "Durgalaxmi gave me confidence and a strong base to succeed in my professional journey.",
      name: "Sanjay Shrestha",
      batch: "2070 SLC Batch Durgalaxmi",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80",
    },
    {
      quote:
        "The values and discipline I learned here shaped my career and personality.",
      name: "Aayusha Karki",
      batch: "2072 SLC Batch Durgalaxmi",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=900&q=80",
    },
  ];

  return (
    <>
      <Navbar />

      <div className="Alumni-section">

        <div className="Alumni-header">
          <h4>Achievements &gt; Trophies Collection</h4>
        </div>

        <div className="Alumi">

          <div className="Alumni-heading">
            <h1>Durgalaxmi <span>Alumni Association</span></h1>

            <div className="p">
              <p>
                Alumni Association of Durgalaxmi School was officially established under the leadership and founding initiative of Ashish Pokhrel. The association creates a strong platform for former students to connect, collaborate, and contribute.
              </p>
            </div>
          </div>

          <div className="Alumni-content">
            <h3>Success <span>Stories</span></h3>

            {/* ✅ REPLACED COMPONENT */}
            <div className="AnimatedTestimonials">
              <AlumniTestimonialSlider slides={testimonials} />
              <StudentTestimonialsSlider testimonials={testimonials2} />
            </div>

          </div>

        </div>
      </div>

      <Footer />
    </>
  )
}

export default Alumni