
// import "../Style/HomePage/notice.css";
// import { useState } from "react";
// import imgs from "../../assets/images/notice.jpg"
// import { useEffect } from "react";
// const notices = [
//   {
//     day: "29",
//     month: "Baisakh",
//     title: "Class 12 Examination Registration form submission opens",
//   },
//   {
//     day: "29",
//     month: "Shrawan",
//     title: "Winter vacation notice for grade 1-10",
//   },
//   {
//     day: "29",
//     month: "Ashad",
//     title: "Secondary level IT teacher required for class 9-10 full time",
//   },
//   {
//     day: "29",
//     month: "Jestha",
//     title: "Class 12 Examination Registration form submission opens",
//   },
// ];

// const events = [
//   {
//     date: "29 Dec 2025",
//     title: "Winner of the Durgalaxmi School Running Shield Competition",
//     author: "Ashish",
//     img: imgs,
//   },
//   {
//     date: "10 Jan 2026",
//     title: "Annual Sports Week Program Successfully Completed",
//     author: "Durgalaxmi Team",
//       img: imgs,
//   },
//   {
//     date: "18 Feb 2026",
//     title: "New Computer Lab Setup for Grade 9-12 Students",
//     author: "Admin",
//     img: imgs,
//   },
//    {
//     date: "18 Feb 2026",
//     title: "New Computer Lab Setup for Grade 9-12 Students",
//     author: "Admin",
//     img: imgs,
//   },
// ];

// export default function NoticesAndEvents() {
//   const [activeIndex, setActiveIndex] = useState(0);
  
//   return (
//     <section className="ne-wrapper">
//       <div className="ne-container">
        
//         {/* NOTICES */}
//         <div className="notices">
//           <div className="section-header">
//             <h2>NOTICES</h2>
//             <a href="/">View All →</a>
//           </div>

//           {notices.map((item, index) => (
//             <div className="notice-card" key={index}>
//               <div className="date-box">
//                 <span className="day">{item.day}</span>
//                 <span className="month">{item.month}</span>
//               </div>
//               <p>{item.title}</p>
//             </div>
//           ))}
//         </div>

//         {/* NEWS & EVENTS */}
//         <div className="events">
//           <div className="section-header">
//             <div>
//             <h2>NEWS & EVENTS</h2>
//             <img src="src/assets/images/HeroCalendar.png" alt="calendar" />
//             </div>
//             <a href="/">View All →</a>
//           </div>

//           {/* Event Card */}
//           <div className="event-card fade">
//             <img src={events[activeIndex].img} alt="event" />

//             <div className="event-content">
//               <span className="event-date">{events[activeIndex].date}</span>

//               <h3>{events[activeIndex].title}</h3>

//               <p className="author">Author: {events[activeIndex].author}</p>

//               <a href="/" className="details-link">
//                 View Details →
//               </a>
//             </div>
//           </div>

//           {/* Dots */}
//           <div className="dots">
//             {events.map((_, index) => (
//               <span
//                 key={index}
//                 className={activeIndex === index ? "active" : ""}
//                 onClick={() => setActiveIndex(index)}
//               ></span>
//             ))}
//           </div>
//         </div>

//       </div>
//     </section>
//   );
// }



import "../Style/HomePage/notice.css";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import config from "../../config";
import HeroCalendar from "../../assets/images/HeroCalendar.png";

export default function NoticesAndEvents() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔥 NOW EVENTS COME FROM API
  const [events, setEvents] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);

  // NOTICES API
  useEffect(() => {
    const fetchNotices = async () => {
      try {
        setLoading(true);
        const res = await fetch(`${config.BASE_URL}/api/Notices/notices/`);
        const data = await res.json();
        setNotices(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error(err);
        setNotices([]);
      } finally {
        setLoading(false);
      }
    };

    fetchNotices();
  }, []);

  // EVENTS API
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await fetch(`${config.BASE_URL}/api/Notices/news-events/`);
        const data = await res.json();

        const formatted = Array.isArray(data)
          ? data.sort(
              (a, b) => new Date(b.created_at) - new Date(a.created_at)
            )
          : [];

        setEvents(formatted);
        setActiveIndex(0);
      } catch (err) {
        console.error("Error fetching events:", err);
        setEvents([]);
      }
    };

    fetchEvents();
  }, []);

  return (
    <section className="ne-wrapper">
      <div className="ne-container">

        {/* NOTICES (UNCHANGED) */}
        <div className="notices">
          <div className="section-header">
            <h2>NOTICES</h2>
            <Link to="/notices">View All →</Link>
          </div>

          {loading ? (
            <p>Loading...</p>
          ) : (
            notices.slice(0, 4).map((item) => (
              <Link key={item.id} to={`/notices/${item.id}`} className="notice-link">
                <div className="notice-card">
                  <div className="date-box">
                    <span className="day">
                      {item.day || item.nepali_date_en?.split(" ")[0] || "--"}
                    </span>
                    <span className="month">
                      {item.month || item.nepali_date_en?.split(" ")[1] || ""}
                    </span>
                  </div>
                  <p>{item.title_en || item.title_ne || "Untitled Notice"}</p>
                </div>
              </Link>
            ))
          )}
        </div>

        {/* NEWS & EVENTS (NOW DYNAMIC) */}
        <div className="events">
          <div className="section-header">
            <div>
              <h2>NEWS & EVENTS</h2>
              <img src={HeroCalendar} alt="calendar" />
            </div>
            <Link to="/events">View All →</Link>
          </div>

          {events.length > 0 && (
            <>
              <div className="event-card fade">
                <img
                  src={events[activeIndex].image}
                  alt={events[activeIndex].title_en}
                />

                <div className="event-content">
                  <span className="event-date">
                    {events[activeIndex].nepali_date_en}
                  </span>

                  <h3>{events[activeIndex].title_en}</h3>

                  {(events[activeIndex].Author_en ||
                    events[activeIndex].Author_ne) && (
                    <p className="author">
                      Author:{" "}
                      {events[activeIndex].Author_en ||
                        events[activeIndex].Author_ne}
                    </p>
                  )}

                  <Link to={`/news-events/${events[activeIndex].id}`} className="details-link">
                    View Details →
                  </Link>
                </div>
              </div>

              <div className="dots">
                {events.map((_, index) => (
                  <span
                    key={index}
                    className={activeIndex === index ? "active" : ""}
                    onClick={() => setActiveIndex(index)}
                  ></span>
                ))}
              </div>
            </>
          )}
        </div>

      </div>
    </section>
  );
}