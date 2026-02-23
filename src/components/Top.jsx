import React from 'react'
import PropTypes from 'prop-types'
import about from '../assets/About/about.png'
import './Top.scss'
function Top(props) {
   
  return (
    <div className='TopContainer'>
         <div className="top">
                    <span>{props.title}</span>
                    <img src={about} alt="" />
        
                </div>


    </div>
  )
}

Top.propTypes = {
  title: PropTypes.string.isRequired,
}

export default Top