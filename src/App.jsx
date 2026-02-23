
import './components/Style/Navbar/navbar.scss';
import { Routes, Route } from "react-router-dom";
import Home from "./components/Home/Home";
import Introduction_Overview from './components/About/Introduction_Overview';
import AcademicsProgram from './components/Academics/AcademicsProgram';
import LearningResources from './components/Academics/LearningResources';
import ScholarshipsPrograms from './components/Academics/ScholarshipsPrograms';
import Notices from './components/NewsAndEvents/Notices';
import NewsAndEvents from './components/NewsAndEvents/NewsAndEvents'
import Gallery from './components/NewsAndEvents/Gallery';
import Bus_Routes from './components/NewsAndEvents/Bus_Routes';
import Activities from './components/Studentslife/Activities'
import Sports from './components/Studentslife/Sports'

import Facilities from './components/Home/Facilities';
import Leadership from './components/Studentslife/Leadership';

import CommunityEngagement from './components/Studentslife/CommunityEngagement';
import Boardtoppers from './components/Achivements/Boardtoppers';
import Trophicscollection from './components/Achivements/Trophicscollection';
import Alumni from './components/Achivements/Alumni';
import Schoolpublication from './components/Publications/Schoolpublication';
import Teacherpublication from './components/Publications/Teacherpublication';
import Studentpublication from './components/Publications/Studentpublication';

function App() {
  return (
    <div>
      <Routes>
      <Route path="/" element={<Home />} />
      <Route path="about/Introduction/Overview/"  element={<Introduction_Overview/>}/>
      <Route path='Academics/AcademicsProgram' element={<AcademicsProgram/>}/>
      <Route path='Academics/LearningResources' element={<LearningResources/>}/>
      <Route path='Academics/ScholarshipsProgram' element={<ScholarshipsPrograms/>}/>
      <Route path='/Notices' element={<Notices/>}/>
      <Route path='/NewsAndEvents' element={<NewsAndEvents/>}/>
      <Route path='/Gallery' element={<Gallery/>}/>
      <Route path='/BusRoutes' element={<Bus_Routes/>}/>
      <Route path='/StudentLife/Activities' element={<Activities/>}/>
      <Route path='/StudentLife/Sports' element={<Sports/>} />
      <Route path='/StudentLife/Leadership' element={<Leadership/>}/>
      <Route path='/StudentLife/Facilities' element={<Facilities />} />
      <Route path='/StudentLife/CommunityEngagement' element={<CommunityEngagement />} />
      <Route path='/Achivements/Boardtoppers' element={<Boardtoppers />} />
      <Route path='/Achivements/Trophicscollection' element={<Trophicscollection />} />
      <Route path='/Achivements/Alumni' element={<Alumni />} />
      <Route path='/Publications/Schoolpublication' element={<Schoolpublication />} />
      <Route path='/Publications/Teacherpublication' element={<Teacherpublication />} />
      <Route path='/Publication/Studentpublication' element={<Studentpublication />}/>
      {/* <Route path='/StudentLife/' */}
     
    </Routes>

    </div>
  )
}

export default App