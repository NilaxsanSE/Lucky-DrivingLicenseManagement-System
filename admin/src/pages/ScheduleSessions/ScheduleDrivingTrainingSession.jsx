import React, { useState, useEffect } from 'react';
import { Calendar, Views } from 'react-big-calendar';
import localizer from './calendarUtils';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import './ScheduleDrivingTrainingSession.css';
import Swal from 'sweetalert2';
import { FaTrash } from 'react-icons/fa';

import {
    getDrivingTrainingSessions,
    createDrivingTrainingSession,
    updateDrivingTrainingSession,
    deleteDrivingTrainingSession,
    getVehicleTypes
} from '../../services/ApiService.js';
import $ from "jquery";
import PdfExportService from "../../services/PdfExportService.js";
import dayjs from "dayjs";

const ScheduleDrivingTrainingSession = () => {
    const [events, setEvents] = useState([]);
    const [vehicleTypes, setVehicleTypes] = useState([]);
    const [selectedVehicle, setSelectedVehicle] = useState(null);

    useEffect(() => {
        fetchVehicleTypes();
        fetchSessions();
    }, []);

    const fetchVehicleTypes = async () => {
        try {
            const { data } = await getVehicleTypes();
            setVehicleTypes(data);
            if (data.length) setSelectedVehicle(data[0]);
        } catch (err) {
            console.error('Error fetching vehicle types:', err);
        }
    };

    const fetchSessions = async () => {
        try {
            const { data } = await getDrivingTrainingSessions();
            const mapped = data.map(s => ({
                id: s._id,
                title: `${s.vehicleType.type}  \n (${s.location})`,
                location: s.location, // Changed title to location
                start: new Date(s.start),
                end: new Date(s.end),
                vehicleType: s.vehicleType,
            }));
            setEvents(mapped);
        } catch (err) {
            console.error('Error fetching sessions:', err);
        }
    };

    const handleSelectSlot = async ({ start, end }) => {
        if (!selectedVehicle) return;

        // Prompt user for location before creating the session
        const { value: newLocation } = await Swal.fire({
            title: 'Enter Location',
            input: 'text',
            inputLabel: 'Please enter the location for this session:',
            inputValue: '', // Default to empty
            showCancelButton: true,
            confirmButtonText: 'Create Session',
            cancelButtonText: 'Cancel',
        });

        if (newLocation === null || !newLocation.trim()) return; // If canceled or location is empty, do nothing

        try {
            const payload = {
                vehicleType: selectedVehicle._id,
                start,
                end,
                location: newLocation.trim() // Store location in payload
            };

            const { data: newSession } = await createDrivingTrainingSession(payload);

            setEvents(evts => [
                ...evts,
                {
                    id: newSession._id,
                    title: `${selectedVehicle.type} (${newSession.location})`,
                    location: newSession.location, // Store the location from the response
                    start: new Date(newSession.start),
                    end: new Date(newSession.end),
                    vehicleType: selectedVehicle
                }
            ]);
            Swal.fire('Success', 'Session created successfully!', 'success');
        } catch (err) {
            console.error('Error creating session:', err);
            Swal.fire('Error', 'Failed to create session!', 'error');
        }
    };

    const handleSelectEvent = async (evt) => {
        // Show event details with the option to edit location and delete session
        const { isConfirmed, isDenied, isDismissed, value } = await Swal.fire({
            title: 'Edit Session Details',
            html: `
            <strong>Vehicle Type:</strong> ${evt.vehicleType.type} <br />
            <strong>Location:</strong> ${evt.location} <br />
            <strong>Start Time:</strong> ${evt.start.toLocaleString()} <br />
            <strong>End Time:</strong> ${evt.end.toLocaleString()} <br /><br />
            <label for="location">Edit Location:</label>
            <input id="location" class="swal2-input" type="text" value="${evt.location || ''}" />
        `,
            showCancelButton: true,
            confirmButtonText: 'Save',
            cancelButtonText: 'Cancel',
            denyButtonText: 'Delete', // Text for the deny button (this will be used for deletion)
            showDenyButton: true, // Enable deny button
            focusCancel: true
        });

        console.log( { isConfirmed, isDenied, isDismissed, value } );

        const newLocation = document.getElementById('location')?.value.trim(); // Trimming the value of the new location




        if (isConfirmed) {
            if (newLocation === '' || newLocation === evt.location.trim()) {
                return;
            }
            try {
                const updatedPayload = {
                    vehicleType: evt.vehicleType._id,
                    start: evt.start,
                    end: evt.end,
                    location: newLocation // get the new location value from the input
                };
                const { data: updatedSession } = await updateDrivingTrainingSession(evt.id, updatedPayload);
                console.log(updatedSession);


                // Update the events state
                setEvents(evts => evts.map(e =>
                    e.id === evt.id
                        ? { ...e, location: updatedSession.location,  title: `${evt.vehicleType.type} (${newLocation}` }
                        : e
                ));


                // Show success message and automatically reload (if needed)
                Swal.fire('Success', 'Location updated!', 'success');
            } catch (err) {
                console.error('Error updating session:', err);
                Swal.fire('Error', 'Failed to update location!', 'error');
            }
        }
        if (isDenied) {
            // Handle deletion
            try {
                console.log('denied');
                await deleteDrivingTrainingSession(evt.id);
                setEvents(evts => evts.filter(e => e.id !== evt.id)); // Remove the deleted event from the state
                Swal.fire('Deleted!', 'The session has been deleted.', 'success');
            } catch (err) {
                console.error('Error deleting session:', err);
                Swal.fire('Error', 'Failed to delete session!', 'error');
            }
        }
    };

    const handleExport = () => {


        const jsonArray = events.map(item => ({
            date: dayjs(item.start).format("YYYY-MM-DD"),
            vehicle: item.vehicleType.type,
            start: dayjs(item.start).format("hh:mm A"),
            end: dayjs(item.end).format("hh:mm A"),
            location: item.location
        }));

        const headers = [
            { key: "date", label: "Date" },
            { key: "vehicle", label: "Vehicle" },
            { key: "start", label: "Start Time" },
            { key: "end", label: "End Time" },
            { key: "location", label: "Location" }
        ];

        PdfExportService.exportToPdf(jsonArray, [""], headers, "DrivingTrainingSessions.pdf", "Driving Training Sessions");
    };


    return (
        <div className="session-container">
            <h2 className="session-title">Schedule Driving Training Session</h2>

            <div className="dropdown-container">
                <label className="dropdown-label">Select Vehicle:</label>
                <select
                    className="dropdown-select"
                    value={selectedVehicle?._id || ''}
                    onChange={e => setSelectedVehicle(vehicleTypes.find(v => v._id === e.target.value))}
                >
                    {vehicleTypes.map(v => (
                        <option key={v._id} value={v._id}>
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
                    views={['month', 'week', 'day', 'agenda']}
                    style={{ height: '75vh' }}
                    onSelectSlot={handleSelectSlot}
                    onSelectEvent={handleSelectEvent}
                />
            </div>


            <button id="download-button" onClick={handleExport}>Download Session Data</button>


            <div></div>
        </div>
    );
};

export default ScheduleDrivingTrainingSession;
