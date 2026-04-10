import React, { useEffect, useState, useRef } from 'react';
import { getMyMedicalReports, uploadMedicalReport, downloadMedicalReport, deleteMedicalReport } from '../../services/ApiService';
import { getUser } from "../../services/SessionService.js";
import $ from 'jquery';
import 'datatables.net-dt/css/dataTables.dataTables.css';
import 'datatables.net';
import './MedicalReports.css';
import { FaDownload, FaTrash } from 'react-icons/fa';
import {useNavigate} from "react-router-dom";
import dayjs from "dayjs";
import PdfExportService from "../../services/PdfExportService.js";

const MedicalReports = () => {
    const [file, setFile] = useState(null);
    const [doctorName, setDoctorName] = useState('');
    const [hospitalName, setHospitalName] = useState('');
    const [reports, setReports] = useState([]);
    const user = getUser();
    const navigate = useNavigate();

    // Load user reports
    const loadReports = async () => {
        setReports([]);
        try {
            const response = await getMyMedicalReports();
            if (response.data.success) {
                const rep = response.data['reports'];
                setReports(rep);
                setTimeout(() => {
                    $('#medicalReportTable').DataTable();
                }, 500);
            }
        } catch (err) {
            console.error('Failed to fetch reports', err);
        }
    };

    useEffect(() => {
        loadReports();
    }, []);

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!file || !doctorName || !hospitalName) {
            alert("All fields are required");
            return;
        }

        const formData = new FormData();
        formData.append('file', file);
        formData.append('doctorName', doctorName);
        formData.append('hospitalName', hospitalName);
        formData.append('userEmail', user['email'] || 'user@gmail.com');

        try {
            const response = await uploadMedicalReport(formData);
            if (response.data.success) {
                alert("Report uploaded successfully");
                loadReports();
                setFile(null);
                setDoctorName('');
                setHospitalName('');
            } else {
                alert("Failed to upload report");
            }
        } catch (err) {
            console.error("Upload failed", err);
            alert("An error occurred");
        }
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();
        return `${year}-${month}-${day}`;
    };

    const handleDownload = async (id, name) => {
        try {
            const response = await downloadMedicalReport(id);
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', name);
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            console.error("Download failed", error);
            alert("Failed to download file");
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this report?")) return;
        try {
            const response = await deleteMedicalReport(id);
            if (response.data.success) {
                alert("Report deleted successfully");
                loadReports();
            } else {
                alert("Failed to delete report");
            }
        } catch (error) {
            console.error("Delete failed", error);
            alert("Failed to delete report");
        }
    };

    const handleExport = () => {

        const jsonArray = reports.map(item => ({
            userEmail: item.userEmail,
            name: item.name,
            doctorName:item.doctorName,
            hospitalName: item.hospitalName,
            verified: item.verified ? 'Yes' : 'No' ,
            uploadedDate: dayjs(item.uploadedDate).format("YYYY-MM-DD hh:mm A"),
        }));


        const headers = [
            { key: "userEmail", label: "User's Email" },
            { key: "name", label: "File Name" },
            { key: "doctorName", label: "Doctor Name" },
            { key: "hospitalName", label: "Hospital Name" },
            { key: "verified", label: "Verified" },
            { key: "uploadedDate", label: "Uploaded Date" }
        ];

        PdfExportService.exportToPdf(jsonArray, [""], headers, "MedicalReports.pdf", "Medical Reports");
    };


    return (

        <div className="medical-report-page-container">
            <div className="sidebar">
                <p>Account</p>
                <ul>
                    <li  onClick={() => navigate('/profile')}>👩🏻‍💻 Profile</li>
                    <li onClick={() => navigate('/documents')}>📄 Documents</li>
                    <li id="med-rep-li" onClick={() => navigate('/medical-reports')}>💉 Medical Reports</li>
                    <li onClick={() => navigate('/bank-payments')}>🏦 Bank Payments</li>
                </ul>
            </div>


            <div className="medical-reports-container">
                <div className="form-card">
                    <h2>Upload Medical Report</h2>
                    <form onSubmit={handleSubmit} className="upload-form">
                        <input type="file" onChange={handleFileChange} accept="application/pdf,image/*" />
                        <input
                            type="text"
                            placeholder="Doctor Name"
                            value={doctorName}
                            onChange={(e) => setDoctorName(e.target.value)}
                        />
                        <input
                            type="text"
                            placeholder="Hospital Name"
                            value={hospitalName}
                            onChange={(e) => setHospitalName(e.target.value)}
                        />
                        <button type="submit">Upload</button>
                    </form>
                </div>


                <div className="medical-reports-table">

                    <h2 id="table-heading">My Medical Reports</h2>
                    <table id="medicalReportTable" className="display">
                        <thead>
                        <tr>
                            <th>File Name</th>
                            <th>Doctor Name</th>
                            <th>Hospital Name</th>
                            <th style={{ textAlign: "center" }}>Uploaded Date</th>
                            <th style={{ textAlign: "center" }}>Verified</th>
                            <th style={{ textAlign: "center" }}>Actions</th>
                        </tr>
                        </thead>
                        <tbody>
                        {reports.map((report) => (
                            <tr key={report._id}>
                                <td>{report.name}</td>
                                <td>{report.doctorName}</td>
                                <td>{report.hospitalName}</td>
                                <td style={{ textAlign: "center" }}>{formatDate(report.uploadedDate)}</td>
                                <td style={{ textAlign: "center" }}>{report.verified ? "✅ Verified" : "❌ Not Verified"}</td>
                                <td style={{ textAlign: "center" }}>
                                    <FaDownload
                                        title="Download"
                                        className="action-icon download"
                                        onClick={() => handleDownload(report._id, report.name)}
                                    />
                                    <FaTrash
                                        title="Delete"
                                        className="action-icon delete"
                                        onClick={() => handleDelete(report._id)}
                                    />
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>

                <button id="download-button" onClick={handleExport}>Download Medical Reports</button>

            </div>

        </div>


    );

};

export default MedicalReports;
