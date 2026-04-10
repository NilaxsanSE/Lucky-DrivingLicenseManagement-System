import React, { useState, useEffect } from "react";
import $ from "jquery";
import "datatables.net-dt/css/dataTables.dataTables.css";
import "datatables.net";
import { getLearningResources, downloadLearningResource } from "../../services/ApiService";
import "./LearningResources.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FiDownload } from "react-icons/fi";
import { FaFileDownload } from "react-icons/fa";


const LearningResources = () => {
    const [resources, setResources] = useState([]);

    useEffect(() => {
        fetchResources();
    }, []);

    const fetchResources = async () => {
        try {
            const res = await getLearningResources();
            setResources(res.data.resources);

            setTimeout(() => {
                $('#resourcesTable').DataTable();
            }, 500);
        } catch (error) {
            console.error("Error fetching resources:", error);
            toast.error("Failed to fetch resources.");
        }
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
        <div id="root-lr-div">
            <h2>Available Learning Resources</h2>
            <table id="resourcesTable" className="display">
                <thead>
                <tr>
                    <th>Name</th>
                    <th>Type</th>
                    <th>Description</th>
                    <th>Uploaded Date</th>
                    <th style={{ display: "flex", justifyContent: "center"}}>Actions</th>
                </tr>
                </thead>
                <tbody>
                {resources.map((resource) => (
                    <tr key={resource._id}>
                        <td>{resource.name}</td>
                        <td>{resource.type.type}</td>
                        <td>{resource.description}</td>
                        <td>{formatDate(resource.uploadedDate)}</td>
                        <td>
                            <div style={{ display: "flex", justifyContent: "center", gap: "10px" }}>
                                <FiDownload
                                    size={20}
                                    style={{ color: "#4d9a5d", cursor: "pointer" }}
                                    onClick={() => handleDownload(resource._id, resource.name)}
                                    title="Download"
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
