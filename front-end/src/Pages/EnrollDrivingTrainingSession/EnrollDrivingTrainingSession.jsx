import React, { useState, useEffect } from 'react';
import { Calendar, Views } from 'react-big-calendar';
import localizer from './calendarUtils';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import './EnrollDrivingTrainingSession.css';
import Swal from 'sweetalert2';
import {getUser} from "../../services/SessionService.js";

import {
    getDrivingTrainingSessions,
    getVehicleTypes,
    createUserSessionEnrollment,
    getEnrollmentsWithProfileByUserId,
    deleteUserSessionEnrollment
} from '../../services/ApiService.js';
import PdfExportService from "../../services/PdfExportService.js";
import dayjs from "dayjs";

const EnrollDrivingTrainingSession = () => {
    const [events, setEvents] = useState([]);
    const [vehicleTypes, setVehicleTypes] = useState([]);
    const [selectedVehicle, setSelectedVehicle] = useState('All');
    const [enrolledSessionIds, setEnrolledSessionIds] = useState([]);

    useEffect(() => {
        fetchVehicleTypes();
        fetchEnrolledSessions();
    }, []);

    useEffect(() => {
        fetchSessions(selectedVehicle);
    }, [enrolledSessionIds, selectedVehicle]);

    const fetchVehicleTypes = async () => {
        try {
            const response = await getVehicleTypes();
            const data = response.data;
            setVehicleTypes(data);
        } catch (err) {
            console.error('Error fetching vehicle types:', err);
        }
    };

    const fetchEnrolledSessions = async () => {
        try {
            const response = await getEnrollmentsWithProfileByUserId(undefined);
            const data = response.data;
            const sessionIds = data.map(enrollment => enrollment.sessionId);
            setEnrolledSessionIds(sessionIds);
        } catch (err) {
            console.error('Error fetching enrolled sessions:', err);
        }
    };

    const fetchSessions = async (vehicleType = 'All') => {
        try {
            const response = await getDrivingTrainingSessions();
            const data = response.data;
            const filteredData = vehicleType === 'All'
                ? data
                : data.filter(s => s.vehicleType.type === vehicleType);

            const mapped = filteredData.map(s => ({
                id: s._id,
                title: `${s.vehicleType.type} (${s.location})`,
                location: s.location,
                start: new Date(s.start),
                end: new Date(s.end),
                vehicleType: s.vehicleType,
                enrolled: enrolledSessionIds.includes(s._id)
            }));
            setEvents(mapped);
        } catch (err) {
            console.error('Error fetching sessions:', err);
        }
    };

    const handleVehicleTypeChange = (e) => {
        const vehicleType = e.target.value;
        setSelectedVehicle(vehicleType);
    };

    const handleSelectEvent = async (evt) => {
        if (evt.enrolled) {
            const { isConfirmed } = await Swal.fire({
                title: 'Already Enrolled',
                html: `
                    <strong>Vehicle Type:</strong> ${evt.vehicleType.type} <br />
                    <strong>Location:</strong> ${evt.location} <br />
                    <strong>Start Time:</strong> ${evt.start.toLocaleString()} <br />
                    <strong>End Time:</strong> ${evt.end.toLocaleString()} <br />
                `,
                showCancelButton: true,
                confirmButtonText: 'Delete Enrollment',
                cancelButtonText: 'Cancel'
            });
            if (isConfirmed) {
                try {
                    const user = await getUser();
                    console.log(user);
                    const response = await deleteUserSessionEnrollment(user['_id'], evt.id);
                    const data = response.data;
                    Swal.fire('Deleted', 'You have been unenrolled.', 'success').then(window.location.reload());
                    fetchEnrolledSessions();
                } catch (err) {
                    console.error('Error deleting enrollment:', err);
                    Swal.fire('Error', 'Failed to delete enrollment!', 'error');
                }
            }
        } else {
            const { isConfirmed } = await Swal.fire({
                title: 'Session Details',
                html: `
                    <strong>Vehicle Type:</strong> ${evt.vehicleType.type} <br />
                    <strong>Location:</strong> ${evt.location} <br />
                    <strong>Start Time:</strong> ${evt.start.toLocaleString()} <br />
                    <strong>End Time:</strong> ${evt.end.toLocaleString()} <br />
                `,
                showCancelButton: true,
                confirmButtonText: 'Enroll',
                cancelButtonText: 'Cancel'
            });

            if (isConfirmed) {
                try {
                    await createUserSessionEnrollment(undefined, evt.id).then(value => {
                        Swal.fire('Success', 'You have successfully enrolled!', 'success');
                        fetchEnrolledSessions();
                    }).catch(error => {
                        console.error(error);
                    })
                } catch (err) {
                    console.error('Error enrolling in session:', err);
                    Swal.fire('Error', 'Failed to enroll!', 'error');
                }
            }
        }
    };

    const handleExport = () => {


        const jsonArray = events.map(item => ({
            date: dayjs(item.start).format("YYYY-MM-DD"),
            vehicle: item.vehicleType.type,
            start: dayjs(item.start).format("hh:mm A"),
            end: dayjs(item.end).format("hh:mm A"),
            location: item.location,
            enrolled: item.enrolled ? 'YES' : ''
        }));

        const headers = [
            { key: "date", label: "Date" },
            { key: "vehicle", label: "Vehicle" },
            { key: "start", label: "Start Time" },
            { key: "end", label: "End Time" },
            { key: "location", label: "Location" },
            { key: "enrolled", label: "Enrolled" }
        ];

        PdfExportService.exportToPdf(jsonArray, [""], headers, "DrivingTrainingSessions.pdf", "Driving Training Sessions");
    };

    return (
        <div className="session-container">
            <h2 className="session-title">Enroll in Driving Training Session</h2>

            <div className="dropdown-container">
                <label className="dropdown-label">Select Vehicle:</label>
                <select
                    className="dropdown-select"
                    value={selectedVehicle}
                    onChange={handleVehicleTypeChange}
                >
                    <option value="All">All</option>
                    {vehicleTypes.map(v => (
                        <option key={v._id} value={v.type}>
                            {v.type}
                        </option>
                    ))}
                </select>
            </div>

            <div className="calendar-container">
                <Calendar
                    selectable
                    localizer={localizer}
                    events={events}
                    defaultView={Views.WEEK}
                    views={['week', 'day', 'agenda']}
                    style={{ height: '75vh' }}
                    onSelectEvent={handleSelectEvent}
                    eventPropGetter={(event) => ({
                        style: {
                            backgroundColor: event.enrolled ? '#4CAF50' : '',
                            color: event.enrolled ? 'white' : '',
                        }
                    })}
                />
            </div>

            <button id="download-button" onClick={handleExport}>Download Session Data</button>

        </div>
    );
};

export default EnrollDrivingTrainingSession;
