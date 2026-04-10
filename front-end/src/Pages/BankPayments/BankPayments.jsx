import React, { useEffect, useState } from 'react';
import {
    getMyBankPayments,
    uploadBankPayment,
    downloadBankPayment,
    deleteBankPayment
} from '../../services/ApiService';
import { getUser } from '../../services/SessionService';
import $ from 'jquery';
import 'datatables.net-dt/css/dataTables.dataTables.css';
import 'datatables.net';
import './BankPayments.css';
import { FaDownload, FaTrash } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import dayjs from 'dayjs';
import PdfExportService from '../../services/PdfExportService';

const BankPayments = () => {
    const [file, setFile] = useState(null);

    const [amount, setAmount] = useState(0);
    const [bankCode, setBankCode] = useState('');
    const [branchCode, setBranchCode] = useState('');
    const [referenceNumber, setReferenceNumber] = useState('');

    const [payments, setPayments] = useState([]);
    const user = getUser();
    const navigate = useNavigate();

    const loadPayments = async () => {
        setPayments([]);
        try {
            const response = await getMyBankPayments();
            if (response.data.success) {
                setPayments(response.data.payments);
                setTimeout(() => {
                    $('#bankPaymentsTable').DataTable();
                }, 500);
            }
        } catch (err) {
            console.error('Failed to fetch payments', err);
        }
    };

    useEffect(() => {
        loadPayments();
    }, []);

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();



        if (
            file == null ||
            bankCode == '' ||
            branchCode == '' ||
            referenceNumber == '' ||
            amount == 0
        ) {
            alert("All fields are required");
            return;
        }


        const formData = new FormData();

        formData.append('file', file);
        formData.append('amount', amount);
        formData.append('bankCode', bankCode);
        formData.append('branchCode', branchCode);
        formData.append('referenceNumber', referenceNumber);
        formData.append('userEmail', user.email || 'user@gmail.com');

        try {
            const response = await uploadBankPayment(formData);
            if (response.data.success) {
                alert("Payment document uploaded successfully");
                setFile(null);
                setAmount(0);
                setBankCode('');
                setBranchCode('');
                setReferenceNumber('');
                loadPayments();
            } else {
                alert("Upload failed");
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
        if (!window.confirm("Are you sure you want to delete this payment record?")) return;
        try {
            const response = await deleteBankPayment(id);
            if (response.data.success) {
                alert("Payment record deleted successfully");
                loadPayments();
            } else {
                alert("Deletion failed");
            }
        } catch (error) {
            console.error("Delete error", error);
            alert("Failed to delete record");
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
            { key: "userEmail", label: "User's Email" },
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

    const formatDate = (dateStr) => {
        const date = new Date(dateStr);
        return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    };

    return (
        <div className="bank-payment-page-container">
            <div className="sidebar">
                <p>Account</p>
                <ul>
                    <li onClick={() => navigate('/profile')}>👩🏻‍💻 Profile</li>
                    <li onClick={() => navigate('/documents')}>📄 Documents</li>
                    <li onClick={() => navigate('/medical-reports')}>💉 Medical Reports</li>
                    <li onClick={() => navigate('/bank-payments')} id="bank-pay-li">🏦 Bank Payments</li>
                </ul>
            </div>

            <div className="bank-payments-container">
                <div className="form-card">
                    <h2>Upload Bank Payment</h2>
                    <form onSubmit={handleSubmit} className="upload-form">
                        <input type="file" onChange={handleFileChange} accept="application/pdf,image/*" />
                        <input
                            type="number"
                            placeholder="Amount"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                        />
                        <input
                            type="text"
                            placeholder="Bank Code"
                            value={bankCode}
                            onChange={(e) => setBankCode(e.target.value)}
                        />
                        <input
                            type="text"
                            placeholder="Branch Code"
                            value={branchCode}
                            onChange={(e) => setBranchCode(e.target.value)}
                        />
                        <input
                            type="text"
                            placeholder="Reference Number"
                            value={referenceNumber}
                            onChange={(e) => setReferenceNumber(e.target.value)}
                        />
                        <button type="submit">Upload</button>
                    </form>
                </div>

                <div className="bank-payments-table">
                    <h2 id="table-heading">My Bank Payments</h2>
                    <table id="bankPaymentsTable" className="display">
                        <thead>
                        <tr>
                            <th>File Name</th>
                            <th>Bank Code</th>
                            <th>Branch Code</th>
                            <th>Reference Number</th>
                            <th style={{ textAlign: "center" }}>Uploaded Date</th>
                            <th style={{ textAlign: "center" }}>Verified</th>
                            <th style={{ textAlign: "center" }}>Actions</th>
                        </tr>
                        </thead>
                        <tbody>
                        {payments.map((payment) => (
                            <tr key={payment._id}>
                                <td>{payment.name}</td>
                                <td>{payment.bankCode}</td>
                                <td>{payment.branchCode}</td>
                                <td>{payment.referenceNumber}</td>
                                <td style={{ textAlign: "center" }}>{formatDate(payment.uploadedDate)}</td>
                                <td style={{ textAlign: "center" }}>{payment.verified ? "✅ Verified" : "❌ Not Verified"}</td>
                                <td style={{ textAlign: "center" }}>
                                    <FaDownload
                                        title="Download"
                                        className="action-icon download"
                                        onClick={() => handleDownload(payment._id, payment.name)}
                                    />
                                    <FaTrash
                                        title="Delete"
                                        className="action-icon delete"
                                        onClick={() => handleDelete(payment._id)}
                                    />
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>

                <button id="download-button" onClick={handleExport}>Download Bank Payments</button>
            </div>
        </div>
    );
};

export default BankPayments;
