import React, { useEffect, useState } from 'react';

import {
    getPersonalDocuments,
    uploadPersonalDocument,
    downloadPersonalDocument,
    deletePersonalDocument,
    verifyPersonalDocument,
} from '../../services/ApiService';
import $ from 'jquery';
import 'datatables.net-dt/css/dataTables.dataTables.css';
import 'datatables.net';
import './AdminDocuments.css';
import { FaDownload, FaTrash, FaCheckCircle } from 'react-icons/fa';

const AdminDocuments = () => {
    const [file, setFile] = useState(null);
    const [fileName, setFileName] = useState('');
    const [fileType, setFileType] = useState('');
    const [userEmail, setUserEmail] = useState('');
    const [documents, setDocuments] = useState([]);

    const loadDocuments = async () => {
        setDocuments([]);
        try {
            const response = await getPersonalDocuments();
            if (response.data.success) {
                setDocuments(response.data.documents);
                setTimeout(() => {
                    $('#adminDocumentTable').DataTable();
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
        if (!file || !fileName || !fileType || !userEmail) {
            alert("All fields are required");
            return;
        }

        const formData = new FormData();
        formData.append('file', file);
        formData.append('fileName', fileName);
        formData.append('fileType', fileType);
        formData.append('userEmail', userEmail);

        try {
            const response = await uploadPersonalDocument(formData);
            if (response.data.success) {
                alert("Document uploaded successfully");
                loadDocuments();
                setFile(null);
                setFileName('');
                setFileType('');
                setUserEmail('');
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

    const handleVerify = async (id) => {
        try {
            const response = await verifyPersonalDocument(id);
            if (response.data.success) {
                alert("Document verified successfully");
                loadDocuments();
            } else {
                alert("Failed to verify document");
            }
        } catch (error) {
            console.error("Verification failed", error);
            alert("Failed to verify document");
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
        <div className="documents-container">
            <h2>Upload Document (Admin)</h2>
            <div className="form-card">
                <form onSubmit={handleSubmit} className="upload-form">
                    <input type="file" onChange={handleFileChange} accept="application/pdf,image/*" />
                    <input
                        type="text"
                        placeholder="File Name"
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
                    <input
                        type="email"
                        placeholder="User Email"
                        value={userEmail}
                        onChange={(e) => setUserEmail(e.target.value)}
                    />
                    <button type="submit">Upload</button>
                </form>
            </div>

            <h2>All Documents</h2>
            <table id="adminDocumentTable" className="display">
                <thead>
                <tr>
                    <th>File Name</th>
                    <th>User Email</th>
                    <th>File Type</th>
                    <th style={{ textAlign: "center" }}>Uploaded</th>
                    <th style={{ textAlign: "center" }}>Verified</th>
                    <th style={{ textAlign: "center" }}>Actions</th>
                </tr>
                </thead>
                <tbody>
                {documents.map((doc) => (
                    <tr key={doc._id}>
                        <td>{doc.name}</td>
                        <td>{doc.userEmail}</td>
                        <td>{doc['fileType']['type']}</td>
                        <td style={{ textAlign: "center" }}>{formatDate(doc.uploadedDate)}</td>
                        <td style={{ textAlign: "center" }}>{doc.verified ? "✅" : "❌"}</td>
                        <td style={{ textAlign: "center" }}>
                            <FaDownload
                                title="Download"
                                className="action-icon download"
                                onClick={() => handleDownload(doc._id, doc.name)}
                            />
                            <FaCheckCircle
                                title="Verify"
                                className="action-icon verify"
                                onClick={() => handleVerify(doc._id)}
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
    );
};

export default AdminDocuments;
