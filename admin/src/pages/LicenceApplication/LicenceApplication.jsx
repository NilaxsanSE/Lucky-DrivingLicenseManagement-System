import React, { useEffect, useState } from 'react';
import './LicenceApplication.css';
import { getAllLicenceApplications } from "../../services/ApiService";
import PdfExportService from "../../services/PdfExportService";
import dayjs from "dayjs";

// DataTables
import $ from 'jquery';
import 'datatables.net';
import 'datatables.net-dt/css/dataTables.dataTables.css';

const LicenceApplication = () => {
    const [licenceApplications, setLicenceApplications] = useState([]);

    const fetchLicenceApplications = async () => {
        try {
            const response = await getAllLicenceApplications();
            const data = response.data;

            const mapped = data.map(item => ({
                firstName: item.userId.firstName,
                lastName: item.userId.lastName,
                email: item.userId.email,
                mobile: item.userId.mobile,
                vehicle: item.vehicleTypeId.type,
                type: item.isRenewal ? 'Renewal' : 'New',
                date: dayjs(item.createdAt).format("YYYY-MM-DD hh:mm A")
            }));

            setLicenceApplications(mapped);
        } catch (error) {
            console.error("Failed to fetch licence applications", error);
        }
    };

    useEffect(() => {
        fetchLicenceApplications();
    }, []);

    useEffect(() => {
        if (licenceApplications.length > 0) {
            // Destroy existing DataTable (if exists) to prevent re-initialization issues
            if ($.fn.DataTable.isDataTable('#licenceTable')) {
                $('#licenceTable').DataTable().destroy();
            }
            $('#licenceTable').DataTable();
        }
    }, [licenceApplications]);

    const handleExport = () => {
        const dataArray = $('#licenceTable').DataTable().rows().data().toArray();
        const jsonArray = dataArray.map(item => ({
            firstName: item[0],
            lastName: item[1],
            email: item[2],
            mobile: item[3],
            vehicle: item[4],
            type: item[5],
            date: item[6]
        }));

        const headers = [
            { key: "firstName", label: "First Name" },
            { key: "lastName", label: "Last Name" },
            { key: "email", label: "Email" },
            { key: "mobile", label: "Mobile" },
            { key: "vehicle", label: "Vehicle" },
            { key: "type", label: "Type" },
            { key: "date", label: "Applied Date" }
        ];

        PdfExportService.exportToPdf(jsonArray, [""], headers, "LicenceApplications.pdf", "Licence Applications");
    };

    return (
        <div className="LicenceApplication">
            <h2>Licence Applications</h2>
            <table id="licenceTable" className="licence-table">
                <thead>
                <tr>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Email</th>
                    <th>Mobile</th>
                    <th>Vehicle</th>
                    <th>Type</th>
                    <th>Applied Date</th>
                </tr>
                </thead>
                <tbody>
                {licenceApplications.map((app, index) => (
                    <tr key={index}>
                        <td>{app.firstName}</td>
                        <td>{app.lastName}</td>
                        <td>{app.email}</td>
                        <td>{app.mobile}</td>
                        <td>{app.vehicle}</td>
                        <td>{app.type}</td>
                        <td>{app.date}</td>
                    </tr>
                ))}
                </tbody>
            </table>

            <button id="download-button" onClick={handleExport}>Download All Applications</button>
        </div>
    );
};

export default LicenceApplication;
