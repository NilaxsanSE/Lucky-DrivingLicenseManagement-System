
import React, {useEffect} from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Nav bar/Navbar';
import Footer from './components/Footer/Footer';
import Home from './Pages/Home/Home';
import Medical from './Pages/Medical/Medical';
import User from './Pages/User/User';
import Exampage from './Pages/Resources/Exampage';
import Tutorial from './Pages/Resources/Tutorial';
import Profile from "./Pages/Profile/Profile.jsx";
import Documents from "./Pages/Documents/Documents.jsx";
import LearningResources from "./Pages/LearningResources/LearningResources.jsx";
import MedicalReports from "./Pages/MedicalReports/MedicalReports.jsx";
import EnrollDrivingTrainingSession from "./Pages/EnrollDrivingTrainingSession/EnrollDrivingTrainingSession.jsx";
import LicenceApplication from "./Pages/LicenceApplication/LicenceApplication.jsx";
import BankPayments from "./Pages/BankPayments/BankPayments.jsx";
import HelpDesk from "./Pages/HelpDesk/HelpDesk.jsx";



const App = () => {

  const location = useLocation(); // Get current route path

  // Hide Navbar & Footer on /user page
  const hideNavbarFooter = location.pathname === "/user";

  return (
    <>
      {!hideNavbarFooter && <Navbar />}
      <div className='App'>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/profile' element={<Profile />}/>
          <Route path='/documents' element={<Documents />}/>
          <Route path='/medical-application' element={<Medical />} />
          <Route path='/medical-reports' element={<MedicalReports />} />
          <Route path='/exampage' element={<Exampage/>}/>
          <Route path='/tutorial' element={<Tutorial/>}/>
          <Route path='/user' element={<User />} />
          <Route path='/learning-resources' element={<LearningResources />} />
          <Route path='/enroll-driving-training-session' element={<EnrollDrivingTrainingSession />} />
          <Route path='/licence-application' element={<LicenceApplication/>}/>
          <Route path='/bank-payments' element={<BankPayments/>}/>
          <Route path='/help-desk' element={<HelpDesk/>}/>
        </Routes>
      </div>
      {!hideNavbarFooter && <Footer />}
    </>
  );
};

export default App;
