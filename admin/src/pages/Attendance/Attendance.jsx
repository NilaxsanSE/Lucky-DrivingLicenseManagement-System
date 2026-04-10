import React, {useEffect, useState} from 'react';
import { Calendar, Views } from 'react-big-calendar';
import './Attendance.css';
import localizer from '../ScheduleSessions/calendarUtils.js';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import Swal from 'sweetalert2';
import $ from 'jquery';
import 'datatables.net-dt/css/dataTables.dataTables.css';
import 'datatables.net';


import {
    getDrivingTrainingSessions,
    getDrivingTrainingSessionById,
    getVehicleTypes,
    createUserSessionEnrollment,
    getEnrollmentsWithProfileByUserId,
    deleteUserSessionEnrollment,
    updateAttendance,
    getEnrollmentsWithProfileBySessionId,
    getDrivingTrainingSessionsWithCount
} from '../../services/ApiService.js';
import dayjs from "dayjs";
import PdfExportService from "../../services/PdfExportService.js";


const Attendance = () => {

    const [showDownload, setShowDownload] = useState(false);

    const [users, setUsers] = useState([]);
    const [sessionId, setSessionId] = useState(undefined);

    const [events, setEvents] = useState([]);
    const [vehicleTypes, setVehicleTypes] = useState([]);
    const [selectedVehicle, setSelectedVehicle] = useState('All');
    const [enrolledSessionIds, setEnrolledSessionIds] = useState([]);

    const fetchVehicleTypes = async () => {
        try {
            const response = await getVehicleTypes();
            setVehicleTypes(response.data);
        } catch (err) {
            console.error('Error fetching vehicle types:', err);
        }
    };


    const fetchSessions = async (vehicleType = 'All') => {
        try {
            const response = await getDrivingTrainingSessionsWithCount();
            const data = response.data;

            const filteredData = vehicleType === 'All'
                ? data
                : data.filter(s => s.vehicleType.type === vehicleType);

            const mapped = filteredData.map(s => ({
                id: s._id,
                title: `${s.vehicleType.type} - ${s.enrolledCount}`,
                location: s.location,
                start: new Date(s.start),
                end: new Date(s.end),
                vehicleType: s.vehicleType,
                enrolledCount: s.enrolledCount,
                enrolled: s.enrolledCount > 0
            }));
            console.log(mapped);
            setEvents(mapped);
        } catch (err) {
            console.error('Error fetching sessions:', err);
        }
    };

    const fetchUsers = async (sessionId) => {
        try {
            const response = await getEnrollmentsWithProfileBySessionId(sessionId);
            const data = response.data;
            setUsers(data)
            setShowDownload(data.length > 0);
            console.log('fetched-users', data);

        } catch (err) {
            console.error('Error fetching sessions:', err);
        }
    }

    const handleAttendance = async (userId, sessionId, attended) => {
        try {
            await updateAttendance(userId, sessionId, attended);
            Swal.fire('Success', `Marked as ${attended ? 'Present' : 'Absent'}`, 'success');
            await fetchUsers(sessionId); // Refresh the table
        } catch (error) {
            Swal.fire('Error', 'Failed to update attendance', 'error');
            console.error(error);
        }
    };

    const handleSelectEvent = async (evt) => {
        if (evt.enrolled) {
            console.log('selectEvent:', evt);
            setSessionId(evt.id); // <--- Add this line
            await fetchUsers(evt.id);
        }else{
            Swal.fire(
                'No Enrollments Available.',
                'Sorry! There are no students enrolled for this session.',
                'info'
            );
        }
    };




    useEffect(() => {
        fetchVehicleTypes();
    }, []);

    useEffect(() => {
        fetchSessions(selectedVehicle);
    }, []);


    const openModal = () => setIsOpen(true);
    const closeModal = () => setIsOpen(false);

    const handleExport = () => {


        const jsonArray = users.map(user => ({
            firstName: user.userId?.firstName,
            mobile: user.userId?.mobile,
            email: user.userId?.email,
            attended: user.attended ? 'Yes' : 'No'
        }));

        const headers = [
            { key: "firstName", label: "First Name" },
            { key: "mobile", label: "Mobile" },
            { key: "email", label: "Email" },
            { key: "attended", label: "Attended" }
        ];

        PdfExportService.exportToPdf(jsonArray, [""], headers, "Attendance.pdf", "Attendance");
    };

    return (
        <div className="attendance">
            <h1>Available Sessions</h1>
            <div className="attendance-container">
                <div className="calendar-container">
                    <Calendar
                        selectable
                        localizer={localizer}
                        events={events}
                        defaultView={Views.WEEK}
                        views={['week', 'day', 'agenda']}
                        style={{ height: '40vh' }}
                        onSelectEvent={handleSelectEvent}
                        eventPropGetter={(event) => ({
                            style: {
                                backgroundColor: event.enrolled ? '#4CAF50' : '',
                                color: event.enrolled ? 'white' : '',
                            }
                        })}
                    />
                </div>

                <h1 id="heading-2">Attendance</h1>

                <table id="usersTable" style={{ width: '100%' }}>
                    <thead>
                    <tr>
                        <th>First Name</th>
                        <th>Mobile</th>
                        <th>Email</th>
                        <th>Attended</th>
                        <th>Actions</th>
                    </tr>
                    </thead>
                    <tbody>
                    {users.map((user, index) => (
                        <tr key={index}>
                            <td>{user.userId?.firstName}</td>
                            <td>{user.userId?.mobile}</td>
                            <td>{user.userId?.email}</td>
                            <td>{user.attended ? 'Yes' : 'No'}</td>
                            <td>
                                <button
                                    onClick={() => handleAttendance(user.userId._id, sessionId, true)}
                                    style={{ marginRight: '5px' }}
                                >
                                    Present
                                </button>
                                <button
                                    onClick={() => handleAttendance(user.userId._id, sessionId, false)}
                                >
                                    Absent
                                </button>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>


            </div>


            {showDownload && (
                <div id="btn-div">
                    <button id="download-button" onClick={handleExport}>Download Attendance Data</button>
                </div>
            )}


            <br/>

        </div>

    );
};

export default Attendance;
