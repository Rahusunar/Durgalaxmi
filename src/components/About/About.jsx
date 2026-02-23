import React from 'react'
import {Link} from 'react-router-dom'
import '../Style/about/about.scss'
function About() {
  return (
    <>
    <aside>
        <div className="top">
            <h2>About Links</h2>

        </div>
        <div className="below">
            <ul>
                <li className="items"><Link>Introduction</Link></li>
                <li className="items"><Link>Principal’s Message</Link></li>
                <li className="items"><Link>Chairman’s Message</Link></li>
                <li className="items"><Link>Vision, Mission & Values</Link></li>
                <li className="items"><Link>Our Team</Link></li>
                <li className="items"><Link>History of Durgalaxmi</Link></li>
            </ul>
        </div>
    </aside>
    </>
  )
}

export default About