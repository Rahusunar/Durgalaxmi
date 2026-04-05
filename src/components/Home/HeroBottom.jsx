

// function HeroBottom() {
//   return (
//     <div>
//         <div className="Hero-bottom">
//             <div className="left">
//                 Notices
//             </div>
//             <div className="right">
//                 <ul className="marquee">
                  
//                     <li><a href="/">PTM On 5th Poush</a></li>
//                     <li><a href="/">PTM On 5th Poush</a></li>
//                     <li><a href="/">PTM On 5th Poush</a></li>
//                     <li><a href="/">PTM On 5th Poush</a></li>
//                     <li><a href="/">PTM On 5th Poush</a></li>
//                 </ul>
//             </div>
//         </div>
//     </div>
//   )
// }

// export default HeroBottom


import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import config from "../../config";
import { useTranslation } from "react-i18next";

function HeroBottom() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
    const { i18n ,t} = useTranslation();
  useEffect(() => {
    const fetchNotices = async () => {
      try {
        setLoading(true);
        const res = await fetch(`${config.BASE_URL}/api/Notices/notices/`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setNotices(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error fetching notices:", error);
        setNotices([]);
      } finally {
        setLoading(false);
      }
    };

    fetchNotices();
  }, []);

  return (
    <div className="Hero-bottom">
      <div className="left">{t('navbar.Notices')}</div>

      <div className="right">
        <ul className="marquee">
          {loading ? (
            <li><a href="/">Loading...</a></li>
          ) : notices.length > 0 ? (
            notices.slice(0, 5).map((notice) => (
              <li key={notice.id}>
                <Link to={`/notices/${notice.id}`}>
                  {i18n.language === 'en' ? notice.title_en : notice.title_ne || "Untitled Notice"}
                </Link>
              </li>
            ))
          ) : (
            <li><a href="/">No notices available</a></li>
          )}
        </ul>
      </div>
    </div>
  );
}

export default HeroBottom;