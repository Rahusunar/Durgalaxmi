// import axios from "axios";
// import { useEffect, useState } from "react";
// import config from "../../config";
// import './Hero.css'
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay, Pagination, Navigation, EffectFade } from "swiper/modules";

// import "swiper/css";
// import "swiper/css/pagination";
// import "swiper/css/navigation";
// import "swiper/css/effect-fade";

// function Hero() {
//   const [heroImages, setHeroImages] = useState([]);

//   useEffect(() => {
//     axios.get(`${config.BASE_URL}/api/hero-image/`).then((res) => {
//       console.log(res.data);
//       setHeroImages(res.data);
//     });
//   }, []);

//   return (
//     <div className="hero">
//       <Swiper
//         modules={[Autoplay, Pagination, Navigation, EffectFade]}
//         loop={true}
//         autoplay={{
//           delay: 3000,
//           disableOnInteraction: false,
//         }}
        
//         effect="fade"
//         fadeEffect={{ crossFade: true }}
//         pagination={{ clickable: true }}
//         navigation={true}
//         className="heroSwiper"
//       >
//         {heroImages.map((item, index) => (
//           <SwiperSlide key={index}>
//             <div className="hero-slide">
//               <img
//                 src={item.image}
//                 alt={item.title_en || "hero"}
//                 className="hero-img"
//               />
//               <div className="hero-overlay">
//                 <h2>{item.title_en}</h2>
                
//               </div>
//             </div>
//           </SwiperSlide>
//         ))}
//       </Swiper>
//     </div>
//   );
// }

// export default Hero;

import axios from "axios";
import { useEffect, useState } from "react";
import config from "../../config";
import "./Hero.css";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";
import { useTranslation } from "react-i18next";
function Hero() {
  const [heroImages, setHeroImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const { i18n } = useTranslation();
  useEffect(() => {
    axios
      .get(`${config.BASE_URL}/api/hero-image/`)
      .then((res) => {
        setHeroImages(Array.isArray(res.data) ? res.data : []);
      })
      .catch((err) => {
        console.log(err);
        setHeroImages([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const hasMultipleSlides = heroImages.length > 1;

  if (loading) {
    return <div className="hero">Loading...</div>;
  }

  if (heroImages.length === 0) {
    return <div className="hero">No hero images found</div>;
  }

  return (
    <div className="hero">
      <Swiper
        key={heroImages.length}
        modules={[Autoplay, Pagination, Navigation, EffectFade]}
        slidesPerView={1}
        loop={hasMultipleSlides}
        loopedSlides={heroImages.length}
        observer={true}
        observeParents={true}
        autoplay={
          hasMultipleSlides
            ? {
                delay: 3000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }
            : false
        }
        effect="fade"
        fadeEffect={{ crossFade: true }}
        pagination={hasMultipleSlides ? { clickable: true } : false}
        navigation={hasMultipleSlides}
        className="heroSwiper"
      >
        {heroImages.map((item, index) => (
          <SwiperSlide key={item.id ?? index}>
            <div className="hero-slide">
              <img
                src={
                  item.image.startsWith("http")
                    ? item.image
                    : `${config.BASE_URL}${item.image}`
                }
                alt={item.title_en || "hero"}
                className="hero-img"
              />
              <div className="hero-overlay">
                <h2>{i18n.language === 'en' ? item.title_en : item.title_ne || "Untitled Hero Image"}</h2>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default Hero;