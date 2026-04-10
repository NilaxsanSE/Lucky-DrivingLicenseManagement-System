import React, { useEffect, useState } from "react";
import { Link, useNavigate } from 'react-router-dom';
import {
    getMyPersonalDocuments,
    uploadPersonalDocument,
    downloadPersonalDocument,
    deletePersonalDocument
} from '../../services/ApiService';
import { getUser } from "../../services/SessionService.js";
import $ from 'jquery';
import 'datatables.net-dt/css/dataTables.dataTables.css';
import 'datatables.net';
import { FaDownload, FaTrash } from 'react-icons/fa';
import "./Documents.css";

const Documents = () => {

    const navigate = useNavigate();
    const user = getUser();

    const [file, setFile] = useState(null);
    const [fileName, setFileName] = useState("");
    const [fileType, setFileType] = useState("");
    const [documents, setDocuments] = useState([]);

    // Load documents
    const loadDocuments = async () => {
        setDocuments([]);
        try {
            const response = await getMyPersonalDocuments();
            if (response.data.success) {
                const docs = response.data['documents'];
                console.log('docs', docs);
                setDocuments(docs);
                setTimeout(() => {
                    $('#documentsTable').DataTable();
                }, 500);
            }
        } catch (err) {
            console.error('Failed to fetch documents', err);
        }
    };

    useEffect(() => {
        loadDocuments();
    }, []);

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
        setFileName(e.target.files[0].name);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!file || !fileType) {
            alert("File and File Type are required");
            return;
        }

        const formData = new FormData();
        formData.append('file', file);
        formData.append('fileName', fileName || file.name);  // fallback to actual file name
        formData.append('fileType', fileType);
        formData.append('userEmail', user['email'] || 'user@gmail.com');

        try {
            const response = await uploadPersonalDocument(formData);
            if (response.data.success) {
                alert("Document uploaded successfully");
                loadDocuments();
                setFile(null);
                setFileName('');
                setFileType('');
            } else {
                alert("Failed to upload document");
            }
        } catch (err) {
            console.error("Upload failed", err);
            alert("An error occurred");
        }
    };

    const handleDownload = async (id, name) => {
        try {
            const response = await downloadPersonalDocument(id);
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
        if (!window.confirm("Are you sure you want to delete this document?")) return;
        try {
            const response = await deletePersonalDocument(id);
            if (response.data.success) {
                alert("Document deleted successfully");
                loadDocuments();
            } else {
                alert("Failed to delete document");
            }
        } catch (error) {
            console.error("Delete failed", error);
            alert("Failed to delete document");
        }
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();
        return `${year}-${month}-${day}`;
    };

    return (
        <div className="documents-page-container">
            <div className="sidebar">
                <p>Account</p>
                <ul>
                    <li id="profile-li" onClick={() => navigate('/profile')}>👩🏻‍💻 Profile</li>
                    <li id="documents-li" onClick={() => navigate('/documents')}>📄 Documents</li>
                    <li onClick={() => navigate('/medical-reports')}>💉 Medical Reports</li>
                    <li onClick={() => navigate('/bank-payments')}>🏦 Bank Payments</li>
                </ul>
            </div>

            <div className="documents-container">
                <div className="form-card">
                    <h2>Upload Personal Documents</h2>
                    <form onSubmit={handleSubmit} className="upload-form">
                        <input
                            type="file"
                            onChange={handleFileChange}
                            accept="application/pdf,image/*"
                        />

                        <input
                            type="text"
                            placeholder="File Name (Optional)"
                            value={fileName}
                            onChange={(e) => setFileName(e.target.value)}
                        />

                        <select
                            value={fileType}
                            onChange={(e) => setFileType(e.target.value)}
                        >
                            <option value="">Select File Type</option>
                            <option value="Photo">Photo</option>
                            <option value="NIC Front">NIC (Front)</option>
                            <option value="NIC Back">NIC (Back)</option>
                            <option value="Passport Front">Passport (Front)</option>
                            <option value="Passport Back">Passport (Back)</option>
                            <option value="Birth Certificate Front">Birth Certificate (Front)</option>
                            <option value="Birth Certificate Back">Birth Certificate (Back)</option>
                            <option value="Driving Licence Front">Driving Licence (Front)</option>
                            <option value="Driving Licence Back">Driving Licence (Back)</option>
                        </select>

                        <button type="submit">Upload</button>
                    </form>
                </div>

                <div className="documents-table">
                    <h2 id="table-heading">My Personal Documents</h2>
                    <table id="documentsTable" className="display">
                        <thead>
                        <tr>
                            <th>File Name</th>
                            <th>File Type</th>
                            <th style={{ textAlign: "center" }}>Uploaded Date</th>
                            <th style={{ textAlign: "center" }}>Verified</th>
                            <th style={{ textAlign: "center" }}>Actions</th>
                        </tr>
                        </thead>
                        <tbody>
                        {documents.map((doc) => (
                            <tr key={doc._id}>
                                <td>{doc.name}</td>
                                <td>{doc['fileType']['type']}</td>
                                <td style={{ textAlign: "center" }}>{formatDate(doc.uploadedDate)}</td>
                                <td style={{ textAlign: "center" }}>{doc.verified ? "✅ Verified" : "❌ Not Verified"}</td>
                                <td style={{ textAlign: "center" }}>
                                    <FaDownload
                                        title="Download"
                                        className="action-icon download"
                                        onClick={() => handleDownload(doc._id, doc.name)}
                                    />
                                    <FaTrash
                                        title="Delete"
                                        className="action-icon delete"
                                        onClick={() => handleDelete(doc._id)}
                                    />
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>

            </div>
            <br/>

        </div>
    );
};

export default Documents;
