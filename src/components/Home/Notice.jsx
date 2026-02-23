
import "../Style/HomePage/notice.css";
import { useState } from "react";
const notices = [
  {
    day: "29",
    month: "Baisakh",
    title: "Class 12 Examination Registration form submission opens",
  },
  {
    day: "29",
    month: "Shrawan",
    title: "Winter vacation notice for grade 1-10",
  },
  {
    day: "29",
    month: "Ashad",
    title: "Secondary level IT teacher required for class 9-10 full time",
  },
  {
    day: "29",
    month: "Jestha",
    title: "Class 12 Examination Registration form submission opens",
  },
];

const events = [
  {
    date: "29 Dec 2025",
    title: "Winner of the Durgalaxmi School Running Shield Competition",
    author: "Ashish",
    img: "/src/assets/images/notice.jpg",
  },
  {
    date: "10 Jan 2026",
    title: "Annual Sports Week Program Successfully Completed",
    author: "Durgalaxmi Team",
      img: "/src/assets/images/notice.jpg",
  },
  {
    date: "18 Feb 2026",
    title: "New Computer Lab Setup for Grade 9-12 Students",
    author: "Admin",
    img: "/src/assets/images/notice.jpg",

  },
   {
    date: "18 Feb 2026",
    title: "New Computer Lab Setup for Grade 9-12 Students",
    author: "Admin",
         img: "/src/assets/images/notice.jpg",
  },
];

export default function NoticesAndEvents() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="ne-wrapper">
      <div className="ne-container">
        
        {/* NOTICES */}
        <div className="notices">
          <div className="section-header">
            <h2>NOTICES</h2>
            <a href="/">View All →</a>
          </div>

          {notices.map((item, index) => (
            <div className="notice-card" key={index}>
              <div className="date-box">
                <span className="day">{item.day}</span>
                <span className="month">{item.month}</span>
              </div>
              <p>{item.title}</p>
            </div>
          ))}
        </div>

        {/* NEWS & EVENTS */}
        <div className="events">
          <div className="section-header">
            <div>
            <h2>NEWS & EVENTS</h2>
            <img src="src/assets/images/HeroCalendar.png" alt="calendar" />
            </div>
            <a href="/">View All →</a>
          </div>

          {/* Event Card */}
          <div className="event-card fade">
            <img src={events[activeIndex].img} alt="event" />

            <div className="event-content">
              <span className="event-date">{events[activeIndex].date}</span>

              <h3>{events[activeIndex].title}</h3>

              <p className="author">Author: {events[activeIndex].author}</p>

              <a href="/" className="details-link">
                View Details →
              </a>
            </div>
          </div>

          {/* Dots */}
          <div className="dots">
            {events.map((_, index) => (
              <span
                key={index}
                className={activeIndex === index ? "active" : ""}
                onClick={() => setActiveIndex(index)}
              ></span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
