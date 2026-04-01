import {useState} from 'react'
import styles from './Bus_Routes.module.css'
import Navbar from '../Home/Navbar'
import Footer from '../Home/Footer'
import Top from '../Top'
import { useEffect } from 'react'
import axios from 'axios'
import config from '../../config';
import { useTranslation } from "react-i18next";
function Bus_Routes() {
  const [route, setroute] = useState([])
   const { i18n} = useTranslation();
  useEffect(() => {
    axios.get(`${config.BASE_URL}/api/Notices/bus-routes/`).then((res)=>{
      setroute(res.data)
      console.log(res.data)
    }).catch((err)=>{ console.log(err)})
  }, [])
  

  return (
    <div>
    <Navbar/>
     <div className="introduction-header">
          <h4>Latest Updates &gt; Bus Routes </h4>
        </div>
    {/* <Top title={'Latest Updates > Bus Routes'}/> */}
    <div className={styles.container}>
      <h1 className={styles.title}>School Bus Routes & Timings</h1>
      <p className={styles.description}>Each route covers designated areas as approved by the school administration.</p>

      <table className={styles.table}>
        <thead>
          <tr>
            <th>Route No</th>
            <th>Route Area</th>
            <th>Pickup Points</th>
            <th>Pickup Time</th>
            <th>Return Time</th>
            <th>Bus No</th>
          </tr>
        </thead>
        <tbody>
          {route.map((item,index)=>(
            <tr key={index}>
            <td>{item.route_no_en}</td>
            <td>{i18n.language ==='en'?item.route_area_en:item.route_area_ne}</td>
            <td>{i18n.language ==='en'?item.pickup_point_en:item.pickup_point_ne}</td>
            <td>{i18n.language ==='en'?item.pickup_time_en:item.pickup_time_ne}</td>
            <td>{i18n.language ==='en'?item.return_time_en:item.return_time_ne}</td>
            <td>{i18n.language ==='en'?item.bus_no_en:item.bus_no_ne}</td>
          </tr>

          ))}
          {/* <tr>
            <td>01</td>
            <td>Attariya - Geta</td>
            <td>Attariya, geta Chowk, Campus</td>
            <td>9:45 AM</td>
            <td>4:00 PM</td>
            <td>01</td>
          </tr>
          <tr>
            <td>01</td>
            <td>Attariya - Geta</td>
            <td>Attariya, geta Chowk, Campus</td>
            <td>9:45 AM</td>
            <td>4:00 PM</td>
            <td>01</td>
          </tr>
          <tr>
            <td>01</td>
            <td>Attariya - Geta</td>
            <td>Attariya, geta Chowk, Campus</td>
            <td>9:45 AM</td>
            <td>4:00 PM</td>
            <td>01</td>
          </tr>
          <tr>
            <td>01</td>
            <td>Attariya - Geta</td>
            <td>Attariya, geta Chowk, Campus</td>
            <td>9:45 AM</td>
            <td>4:00 PM</td>
            <td>01</td>
          </tr>
          <tr>
            <td>01</td>
            <td>Attariya - Geta</td>
            <td>Attariya, geta Chowk, Campus</td>
            <td>9:45 AM</td>
            <td>4:00 PM</td>
            <td>01</td>
          </tr> */}
        </tbody>
      </table>

      <p className={styles.note}>
        Note: Bus timings may vary slightly depending on traffic conditions. Please be ready 5-10 minutes earlier.
      </p>
    </div>
    <Footer/>
    </div>
  )
}

export default Bus_Routes