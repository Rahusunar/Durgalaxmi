// import React from "react";
// import styles from "./Sidebar.module.css";

// const Sidebar = ({ title, items, activeIndex = 0, onItemClick }) => {
//   return (
//     <div className={styles.sidebar}>
//       <div className={styles.card}>
//         <div className={styles.header}>
//           <h3>{title}</h3>
//         </div>

//         <div className={styles.menu}>
//           {items.map((item, index) => (
//             <button
//               key={index}
//               className={`${styles.menuItem} ${
//                 activeIndex === index ? styles.active : ""
//               }`}
//               onClick={() => onItemClick && onItemClick(index)}
//             >
//               {item}
//             </button>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Sidebar;



import React from "react";
import styles from "./Sidebar.module.css";
import { useTranslation } from "react-i18next";
const Sidebar = ({ title_en = "Menu",title_ne ,items = [], activeIndex = 0, onItemClick }) => {
   const { t,i18n} = useTranslation();
  return (
    <div className={styles.sidebar}>
      <div className={styles.card}>
        <div className={styles.header}>
          <h3>{i18n.language==='en'?title_en:title_ne}</h3>
        </div>

        <div className={styles.menu}>
          {items.length === 0 ? (
            <p style={{ padding: "8px 12px", margin: 0 }}>No items</p>
          ) : (
            items.map((item, index) => (
              <button
                key={index}
                className={`${styles.menuItem} ${
                  activeIndex === index ? styles.active : ""
                }`}
                onClick={() => onItemClick && onItemClick(index)}
                type="button"
              >
                {i18n.language === "en" ? item.title_en : item.title_ne}
                {/* {i18n.language==='en'?item_en:item_ne} */}
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;