import React, { useState, useEffect } from "react";
import $ from "jquery";
import "datatables.net-dt/css/dataTables.dataTables.css";
import "datatables.net";
import { FaTrash, FaFileDownload } from "react-icons/fa";   // Trash icon
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
    getLearningResources,
    uploadLearningResource,
    deleteLearningResource, downloadLearningResource,
} from "../../../services/ApiService";
import "./LearningResources.css";
import {FiDownload} from "react-icons/fi";

const LearningResources = () => {
    const [file, setFile] = useState(null);
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [type, setType] = useState("LearningMaterial");
    const [resources, setResources] = useState([]);

    useEffect(() => {
        fetchResources();
    }, []);

    useEffect(() => {
        if (resources.length > 0) {
            $("#resourcesTable").DataTable();
        }
    }, [resources]);

    const fetchResources = async () => {
        try {
            const res = await getLearningResources();
            setResources(res.data.resources);
        } catch (error) {
            console.error("Error fetching resources:", error);
            toast.error("Failed to fetch resources.");
        }
    };

    const handleUpload = async (e) => {
        e.preventDefault();

        if (!file) return alert("Please select a file");

        const formData = new FormData();
        formData.append("file", file);
        formData.append("name", name || file.name);
        formData.append("description", description);
        formData.append("type", type);

        try {
            await uploadLearningResource(formData);
            alert("File uploaded successfully");
            resetForm();
            fetchResources();
        } catch (err) {
            console.error("Upload failed:", err);
            alert("Upload failed");
        }
    };



    const resetForm = () => {
        setFile(null);
        setName("");
        setDescription("");
        setType("LearningMaterial");
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this resource?")) {
            try {
                await deleteLearningResource(id);
                toast.success("Resource deleted successfully!"); // Toast on success
                fetchResources(); // Refresh list
            } catch (error) {
                console.error("Error deleting resource:", error);
                toast.error("Failed to delete resource.");
            }
        }
    };

    const handleDownloadOld = (filePath, fileName) => {
        // Trigger download
        const link = document.createElement("a");
        link.href = filePath;
        link.download = fileName;
        link.click();
    };

    const handleDownload = async (id, fileName) => {
        try {
            const response = await downloadLearningResource(id);

            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement("a");
            link.href = url;
            link.download = fileName;
            //link.setAttribute("download", fileName);
            //document.body.appendChild(link);
            link.click();
            link.remove();

            toast.success(`Downloaded "${fileName}" successfully!`);
        } catch (error) {
            console.error("Error downloading resource:", error);
            toast.error("Failed to download resource.");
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
        <div className="container">
            <h2>Learning Resources</h2>

            <form onSubmit={handleUpload} className="upload-form">
                <input type="text" placeholder="Name (optional)" value={name} onChange={(e) => setName(e.target.value)} />
                <input type="text" placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
                <select value={type} onChange={(e) => setType(e.target.value)}>
                    <option value="LearningMaterial">LearningMaterial</option>
                    <option value="PastPaper">PastPaper</option>
                </select>
                <input type="file" onChange={(e) => setFile(e.target.files[0])} />
                <button type="submit">Upload</button>
            </form>

            <h3>Resource List</h3>
            <table id="resourcesTable" className="display">
                <thead>
                <tr>
                    <th>Name</th>
                    <th>Type</th>
                    <th>Description</th>
                    <th>Uploaded Date</th>
                    <th>Actions</th>
                </tr>
                </thead>
                <tbody>
                {resources.map((res) => (
                    <tr key={res._id}>
                        <td>{res.name}</td>
                        <td>{res.type.type}</td>
                        <td>{res.description}</td>
                        <td>{formatDate(res.uploadedDate)}</td>
                        <td>
                            <div style={{ display: "flex", justifyContent: "center", gap: "10px" }}>
                                <FaFileDownload
                                    size={20}
                                    style={{ color: "#4d9a5d", cursor: "pointer" }}
                                    onClick={() => handleDownload(res._id, res.name)}
                                    title="Download"
                                />
                                <FaTrash
                                    size={20}
                                    style={{ color: "#bd5b5b", cursor: "pointer" }}
                                    onClick={() => handleDelete(res._id)}
                                    title="Delete"
                                />
                            </div>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>

            {/* Toast Container */}
            <ToastContainer position="top-right" autoClose={2500} />
        </div>
    );
};

export default LearningResources;
