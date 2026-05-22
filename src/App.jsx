
import './components/Style/Navbar/navbar.scss';
import { Routes, Route } from "react-router-dom";
import Home from "./components/Home/Home";
import Introduction_Overview from './components/About/Introduction_Overview';
import PrimaryLevel from './components/Academics/PrimaryLevel';
import LearningResources from './components/Academics/LearningResources';
import ScholarshipsPrograms from './components/Academics/ScholarshipsPrograms';
import Notices from './components/NewsAndEvents/Notices';
import NewsAndEvents from './components/NewsAndEvents/NewsAndEvents'
import Gallery from './components/NewsAndEvents/Gallery';
import Bus_Routes from './components/NewsAndEvents/Bus_Routes';
import Activities from './components/Studentslife/Activities'
import Sports from './components/Studentslife/Sports'

import Facilities from './components/Studentslife/Facilities';
import Leadership from './components/Studentslife/Leadership';

import CommunityEngagement from './components/Studentslife/CommunityEngagement';
import Boardtoppers from './components/Achivements/Boardtoppers';
import Trophicscollection from './components/Achivements/Trophicscollection';
import Alumni from './components/Achivements/Alumni';
import Awards from './components/Achivements/Awards';
import Schoolpublication from './components/Publications/Schoolpublication';
import DetailsPage from './components/Publications/DetailsPage';
import TeacherDetails from './components/Publications/TeacherDetails'
import StudentDetails from './components/Publications/StudentDetails';
import Teacherpublication from './components/Publications/Teacherpublication';
import Studentpublication from './components/Publications/Studentpublication';
import PrincipleMessage from './components/About/PrincipleMessage';
import ChairPerson from './components/About/ChairPerson';
import OurTeam from './components/About/OurTeam';
import EvaluationGrading from './components/Academics/EvaluationGrading';
import VisionMissionValues from './components/About/VisionMissionValues';
import History from './components/About/History';
import NoticeDetail from './components/NewsAndEvents/NoticeDetail';
import DetailNewsAndEvents from './components/NewsAndEvents/DetailNewsAndEvents';
function App() {
  return (
    <div>
      <Routes>
      <Route path="/" element={<Home />} />
      <Route path="about/Introduction/Overview/"  element={<Introduction_Overview/>}/>
      <Route path='/about/PrinciplesMessage'element={<PrincipleMessage/>} />
      <Route path='/about/ChairPersonMessage' element={<ChairPerson/>} />
      <Route path='/about/VisionMissionValues' element={<VisionMissionValues/>}/>
      <Route path='/about/OurTeam' element={<OurTeam/>} />
      <Route path='/about/History' element={<History/>}/>
      <Route path='Academics/AcademicsProgram' element={<PrimaryLevel/>}/>
      <Route path='Academics/LearningResources' element={<LearningResources/>}/>
      <Route path='Academics/ScholarshipsProgram' element={<ScholarshipsPrograms/>}/>
      <Route path='/Academics/EvalutaionGrading' element={<EvaluationGrading/>}/>
      <Route path='/Notices' element={<Notices/>}/>
      <Route path="/notices/:id" element={<NoticeDetail  />} />
      <Route path='/NewsAndEvents' element={<NewsAndEvents/>}/>
      <Route path='/news-events/:id' element={<DetailNewsAndEvents/>}/>
    
      <Route path='/Gallery' element={<Gallery/>}/>
      <Route path='/BusRoutes' element={<Bus_Routes/>}/>
      <Route path='/StudentLife/Activities' element={<Activities/>}/>
      <Route path='/StudentLife/Sports' element={<Sports/>} />
      <Route path='/StudentLife/Leadership' element={<Leadership/>}/>
      <Route path='/StudentLife/Facilities' element={<Facilities />} />
      <Route path='/StudentLife/CommunityEngagement' element={<CommunityEngagement />} />
      <Route path='/Achievements/Boardtoppers' element={<Boardtoppers />} />
      <Route path='/Achievements/TrophiesCollection' element={<Trophicscollection />} />
      <Route path='/Achievements/AwardsAndRecognitions' element={<Awards/>} />
      <Route path='/Achievements/Alumni' element={<Alumni />} />
      <Route path='/Publications/Schoolpublication' element={<Schoolpublication />} />
      <Route path='/Publications/Teacherpublication' element={<Teacherpublication />} />
      <Route path='/Publications/Studentpublication' element={<Studentpublication />}/>
      <Route path='/Publications/SchoolDetails/:id' element={<DetailsPage/>}/>
      <Route path='/Publications/TeacherDetails/:id' element={<TeacherDetails/>}/>
      <Route path="/Publications/StudentDetails/:id" element={<StudentDetails/>}/>
      {/* <Route path='/StudentLife/' */}
     
    </Routes>

    </div>
  )
}

export default App