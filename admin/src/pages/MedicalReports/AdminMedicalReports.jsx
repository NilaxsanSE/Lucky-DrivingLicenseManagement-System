import React, { useEffect, useState } from 'react';
import {
    getAllMedicalReports, uploadMedicalReport, downloadMedicalReport,
    deleteMedicalReport, verifyMedicalReport
} from '../../services/ApiService';
import $ from 'jquery';
import 'datatables.net-dt/css/dataTables.dataTables.css';
import 'datatables.net';
import './AdminMedicalReports.css';
import { FaDownload, FaTrash, FaCheckCircle } from 'react-icons/fa';
import PdfExportService from "../../services/PdfExportService.js";
import dayjs from "dayjs";

const AdminMedicalReports = () => {
    const [file, setFile] = useState(null);
    const [doctorName, setDoctorName] = useState('');
    const [hospitalName, setHospitalName] = useState('');
    const [userEmail, setUserEmail] = useState('');
    const [reports, setReports] = useState([]);

    const loadReports = async () => {
        setReports([]);
        try {
            const response = await getAllMedicalReports();
            if (response.data.success) {
                setReports(response.data.reports);
                setTimeout(() => {
                    $('#adminMedicalReportTable').DataTable();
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
        if (!file || !doctorName || !hospitalName || !userEmail) {
            alert("All fields are required");
            return;
        }

        const formData = new FormData();
        formData.append('file', file);
        formData.append('doctorName', doctorName);
        formData.append('hospitalName', hospitalName);
        formData.append('userEmail', userEmail);

        try {
            const response = await uploadMedicalReport(formData);
            if (response.data.success) {
                alert("Report uploaded successfully");
                loadReports();
                setFile(null);
                setDoctorName('');
                setHospitalName('');
                setUserEmail('');
            } else {
                alert("Failed to upload report");
            }
        } catch (err) {
            console.error("Upload failed", err);
            alert("An error occurred");
        }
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

    const handleVerify = async (id) => {
        try {
            const response = await verifyMedicalReport(id);
            if (response.data.success) {
                alert("Report verified successfully");
                loadReports();
            } else {
                alert("Failed to verify report");
            }
        } catch (error) {
            console.error("Verification failed", error);
            alert("Failed to verify report");
        }
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();
        return `${year}-${month}-${day}`;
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
        <div className="medical-reports-container">
            <h2>Upload Medical Report (Admin)</h2>
            <div className="form-card">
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
                    <input
                        type="email"
                        placeholder="User Email"
                        value={userEmail}
                        onChange={(e) => setUserEmail(e.target.value)}
                    />
                    <button type="submit">Upload</button>
                </form>
            </div>

            <h2>All Medical Reports</h2>
            <table id="adminMedicalReportTable" className="display">
                <thead>
                <tr>
                    <th>File Name</th>
                    <th>User Email</th>
                    <th>Doctor</th>
                    <th>Hospital</th>
                    <th style={{ textAlign: "center" }}>Uploaded</th>
                    <th style={{ textAlign: "center" }}>Verified</th>
                    <th style={{ textAlign: "center" }}>Actions</th>
                </tr>
                </thead>
                <tbody>
                {reports.map((report) => (
                    <tr key={report._id}>
                        <td>{report.name}</td>
                        <td>{report.userEmail}</td>
                        <td>{report.doctorName}</td>
                        <td>{report.hospitalName}</td>
                        <td style={{ textAlign: "center" }}>{formatDate(report.uploadedDate)}</td>
                        <td style={{ textAlign: "center" }}>{report.verified ? "✅" : "❌"}</td>
                        <td style={{ textAlign: "center" }}>
                            <FaDownload
                                title="Download"
                                className="action-icon download"
                                onClick={() => handleDownload(report._id, report.name)}
                            />
                            <FaCheckCircle
                                title="Verify"
                                className="action-icon verify"
                                onClick={() => handleVerify(report._id)}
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

            <button id="download-button" onClick={handleExport}>Download Medical Reports</button>

        </div>
    );
};

export default AdminMedicalReports;
