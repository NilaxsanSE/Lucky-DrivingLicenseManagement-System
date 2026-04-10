import React, { useEffect, useState } from 'react';
import {
    getAllBankPayments,
    uploadBankPayment,
    downloadBankPayment,
    deleteBankPayment,
    verifyBankPayment
} from '../../services/ApiService';
import $ from 'jquery';
import 'datatables.net-dt/css/dataTables.dataTables.css';
import 'datatables.net';
import './AdminBankPayments.css';
import { FaDownload, FaTrash, FaCheckCircle } from 'react-icons/fa';
import PdfExportService from '../../services/PdfExportService';
import dayjs from 'dayjs';

const AdminBankPayments = () => {
    const [file, setFile] = useState(null);
    const [amount, setAmount] = useState('');
    const [bankCode, setBankCode] = useState('');
    const [branchCode, setBranchCode] = useState('');
    const [referenceNumber, setReferenceNumber] = useState('');
    const [userEmail, setUserEmail] = useState('');
    const [payments, setPayments] = useState([]);

    const loadPayments = async () => {
        setPayments([]);
        try {
            const response = await getAllBankPayments();
            if (response.data.success) {
                setPayments(response.data.payments);
                setTimeout(() => $('#adminBankPaymentTable').DataTable(), 500);
            }
        } catch (err) {
            console.error('Failed to fetch payments', err);
        }
    };

    useEffect(() => {
        loadPayments();
    }, []);

    const handleFileChange = (e) => setFile(e.target.files[0]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!file || !bankCode || !branchCode || !referenceNumber || !userEmail || !amount) {
            alert("All fields are required");
            return;
        }

        const formData = new FormData();
        formData.append('file', file);
        formData.append('amount', amount);
        formData.append('bankCode', bankCode);
        formData.append('branchCode', branchCode);
        formData.append('referenceNumber', referenceNumber);
        formData.append('userEmail', userEmail);

        try {
            const response = await uploadBankPayment(formData);
            if (response.data.success) {
                alert("Payment uploaded successfully");
                setFile(null);
                setAmount('');
                setBankCode('');
                setBranchCode('');
                setReferenceNumber('');
                setUserEmail('');
                loadPayments();
            } else {
                alert("Failed to upload payment");
            }
        } catch (err) {
            console.error("Upload error", err);
            alert("An error occurred");
        }
    };

    const handleDownload = async (id, name) => {
        try {
            const response = await downloadBankPayment(id);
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
        if (!window.confirm("Are you sure you want to delete this payment?")) return;
        try {
            const response = await deleteBankPayment(id);
            if (response.data.success) {
                alert("Payment deleted successfully");
                loadPayments();
            } else {
                alert("Failed to delete payment");
            }
        } catch (error) {
            console.error("Delete failed", error);
            alert("Failed to delete payment");
        }
    };

    const handleVerify = async (id) => {
        try {
            const response = await verifyBankPayment(id);
            if (response.data.success) {
                alert("Payment verified successfully");
                loadPayments();
            } else {
                alert("Failed to verify payment");
            }
        } catch (error) {
            console.error("Verification failed", error);
            alert("Failed to verify payment");
        }
    };

    const handleExport = () => {
        const data = payments.map(p => ({
            userEmail: p.userEmail,
            name: p.name,
            bankCode: p.bankCode,
            branchCode: p.branchCode,
            referenceNumber: p.referenceNumber,
            amount: p.amount,
            verified: p.verified ? 'Yes' : 'No',
            uploadedDate: dayjs(p.uploadedDate).format("YYYY-MM-DD hh:mm A")
        }));

        const headers = [
            { key: "userEmail", label: "User Email" },
            { key: "name", label: "File Name" },
            { key: "bankCode", label: "Bank Code" },
            { key: "branchCode", label: "Branch Code" },
            { key: "referenceNumber", label: "Reference Number" },
            { key: "amount", label: "Amount" },
            { key: "verified", label: "Verified" },
            { key: "uploadedDate", label: "Uploaded Date" }
        ];

        PdfExportService.exportToPdf(data, [""], headers, "BankPayments.pdf", "Bank Payments");
    };

    const formatDate = (dateString) => dayjs(dateString).format('YYYY-MM-DD');

    return (
        <div className="admin-bank-payments-container">
            <h2>Upload Bank Payment (Admin)</h2>
            <div className="form-card">
                <form onSubmit={handleSubmit} className="upload-form">
                    <input type="file" onChange={handleFileChange} accept="application/pdf,image/*" />
                    <input type="number" placeholder="Amount" value={amount} onChange={(e) => setAmount(e.target.value)} />
                    <input type="text" placeholder="Bank Code" value={bankCode} onChange={(e) => setBankCode(e.target.value)} />
                    <input type="text" placeholder="Branch Code" value={branchCode} onChange={(e) => setBranchCode(e.target.value)} />
                    <input type="text" placeholder="Reference Number" value={referenceNumber} onChange={(e) => setReferenceNumber(e.target.value)} />
                    <input type="email" placeholder="User Email" value={userEmail} onChange={(e) => setUserEmail(e.target.value)} />
                    <button type="submit">Upload</button>
                </form>
            </div>

            <h2>All Bank Payments</h2>
            <table id="adminBankPaymentTable" className="display">
                <thead>
                <tr>
                    <th>File Name</th>
                    <th>User Email</th>
                    <th>Bank Code</th>
                    <th>Branch Code</th>
                    <th>Reference No</th>
                    <th>Amount</th>
                    <th style={{ textAlign: "center" }}>Uploaded</th>
                    <th style={{ textAlign: "center" }}>Verified</th>
                    <th style={{ textAlign: "center" }}>Actions</th>
                </tr>
                </thead>
                <tbody>
                {payments.map(payment => (
                    <tr key={payment._id}>
                        <td>{payment.name}</td>
                        <td>{payment.userEmail}</td>
                        <td>{payment.bankCode}</td>
                        <td>{payment.branchCode}</td>
                        <td>{payment.referenceNumber}</td>
                        <td>{payment.amount}</td>
                        <td style={{ textAlign: "center" }}>{formatDate(payment.uploadedDate)}</td>
                        <td style={{ textAlign: "center" }}>{payment.verified ? "✅" : "❌"}</td>
                        <td style={{ textAlign: "center" }}>
                            <FaDownload className="action-icon download" onClick={() => handleDownload(payment._id, payment.name)} />
                            <FaCheckCircle className="action-icon verify" onClick={() => handleVerify(payment._id)} />
                            <FaTrash className="action-icon delete" onClick={() => handleDelete(payment._id)} />
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>

            <button id="download-button" onClick={handleExport}>Download Bank Payments</button>
        </div>
    );
};

export default AdminBankPayments;
