import axios from "axios"
import { useEffect } from "react"
import { useState } from "react"
import config from '../../config';
function Hero() {
  const [HeroImage, setHeroImage] = useState([])
  useEffect(() => {
    axios.get(`${config.BASE_URL}/api/hero-image/`).then((res)=>{
      console.log(res.data)
      setHeroImage(res.data)
    })
  }, [])
  
  return (
    <div className="hero">
      {HeroImage.map((item,index)=>(
        <img key={index} src={item.image} alt={item.title_en} />

      ))}
     
    </div>
  )
}

export default Hero