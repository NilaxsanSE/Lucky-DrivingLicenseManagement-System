import React from 'react'
import Navbar from './components/Navbar/Navbar'
import Sidebar from './components/Sidebar/Sidebar'
import {Routes, Route, useNavigate} from "react-router-dom"
import Home from './pages/Home/Home';
import Listapplication from './pages/MedicalApplications/Listapplications/Listapplications'
import Approvecertificate from './pages/MedicalApplications/Approvecertificate/Approvecertificate'
import Sendmail from './pages/MedicalApplications/Sendmail/Sendmail'
import LearningResources from "./pages/Resources/LearningResources/LearningResources.jsx";
import User from "./pages/User/User.jsx";
import {isSignedIn} from "./services/SessionService.js";
import AdminMedicalReports from "./pages/MedicalReports/AdminMedicalReports.jsx";
import ScheduleDrivingTrainingSession from "./pages/ScheduleSessions/ScheduleDrivingTrainingSession.jsx";
import Attendance from "./pages/Attendance/Attendance.jsx";
import AdminDocuments from "./pages/Documents/AdminDocuments.jsx";
import ModifyUsers from "./pages/ModifyUsers/ModifyUsers.jsx";
import LicenceApplication from "./pages/LicenceApplication/LicenceApplication.jsx";
import AdminBankPayments from "./pages/AdminBankPayments/AdminBankPayments.jsx";
import HelpDesk from "./pages/HelpDesk/HelpDesk.jsx";
import 'bootstrap/dist/css/bootstrap.min.css';




const App = () => {




    return (
        <div>
            <Navbar/>
            <hr/>
            <Routes>
                <Route path='/user' element={<User />} />
                <Route
                    path="*"
                    element={
                        <div className="app-content">
                            <Sidebar/>
                            <Routes>
                                <Route path='/' element={<Home/>}/>
                                <Route path='/list-applications' element={<Listapplication/>}/>
                                <Route path='/approve-certificate' element={<Approvecertificate/>}/>
                                <Route path='/send-mail' element={<Sendmail/>}/>
                                <Route path='/learning-resources' element={<LearningResources/>}/>
                                <Route path='/admin-medical-reports' element={<AdminMedicalReports/>}/>
                                <Route path='/admin-documents' element={<AdminDocuments/>}/>
                                <Route path='/schedule-sessions' element={<ScheduleDrivingTrainingSession/>}/>
                                <Route path='/manage-attendance' element={<Attendance/>}/>
                                <Route path='/manage-users' element={<ModifyUsers />}/>
                                <Route path='/licence-applications' element={<LicenceApplication />}/>
                                <Route path='/admin-bank-payments' element={<AdminBankPayments />}/>
                                <Route path='/help-desk' element={<HelpDesk/>}/>
                            </Routes>
                        </div>
                    }
                />
            </Routes>
        </div>

    )
}

export default App
