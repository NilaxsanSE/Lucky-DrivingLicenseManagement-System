import React, {useEffect, useState, useRef} from 'react';
import './ModifyUsers.css';
import {useNavigate} from "react-router-dom";
import {getRoles, getUsersWithRoles, deleteUser as deleteUserApi, updateUser as updateUserApi} from "../../services/ApiService.js";
import {FaEdit, FaTrash} from 'react-icons/fa';
import Swal from 'sweetalert2';

// Import DataTables and its styles
import $ from 'jquery';
import 'datatables.net';
import 'datatables.net-dt/css/dataTables.dataTables.css';
import PdfExportService from "../../services/PdfExportService.js";

const ModifyUsers = () => {
    const navigate = useNavigate();
    const tableRef = useRef(null);  // Reference to the table element

    const [users, setUsers] = useState([]);
    const [roles, setRoles] = useState([]);
    const [selectedUser, setSelectedUser] = useState(null);
    const [showModal, setShowModal] = useState(false);

    const loadUsers = async () => {
        try {
            const response = await getUsersWithRoles();
            if (response.data.success) {
                setUsers(response.data.users);
            }
        } catch (err) {
            console.error('Failed to fetch users', err);
        }
    };

    const loadRoles = async () => {
        try {
            const response = await getRoles();
            if (response.data.success) {
                setRoles(response.data.roles);
            }
        } catch (err) {
            console.error('Failed to fetch roles', err);
        }
    };

    useEffect(() => {
        loadRoles();
        loadUsers();
    }, []);

    useEffect(() => {
        // Initialize the DataTable after users have loaded
        if (users.length > 0) {
            $(tableRef.current).DataTable();
        }
    }, [users]);

    const editUser = (user) => {
        console.log(user);
        setSelectedUser(user);
        setShowModal(true);
    };

    const handleModalClose = () => {
        setShowModal(false);
        setSelectedUser(null);
    };

    const handleUpdateUser = async () => {
        try {
            const updatedUser = {
                ...selectedUser,
                role: selectedUser.role
            };
            console.log(updatedUser);
            await updateUserApi(updatedUser._id, updatedUser);
            Swal.fire('Updated!', 'User details have been updated.', 'success');
            handleModalClose();
            loadUsers();
        } catch (err) {
            Swal.fire('Error!', 'Failed to update user.', 'error');
            console.error("Update failed", err);
        }
    };

    const handleExport = () => {

        const dataArray = $('#usersTable').DataTable().rows().data().toArray();
        console.log(dataArray);

        let jsonArray = [];

        dataArray.map((item) => {
            jsonArray.push({
                email: item[0],
                firstName: item[1],
                lastName: item[2],
                mobile: item[3],
                role: item[4]
            });

        })

        let headers = [
            {key: "email", label: "Email"},
            {key: "firstName", label: "First Name"},
            {key: "lastName", label: "Last Name"},
            {key: "mobile", label: "Mobile"},
            {key: "role", label: "Role"}
        ]


        PdfExportService.exportToPdf(jsonArray, [""], headers, "Users.pdf", "User Data");
    };

    const deleteUser = async (id) => {
        const result = await Swal.fire({
            title: 'Are you sure?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Yes, delete it!'
        });

        if (result.isConfirmed) {
            try {
                await deleteUserApi(id);
                Swal.fire('Deleted!', 'User has been deleted.', 'success');
                loadUsers();
            } catch (err) {
                Swal.fire('Error!', 'Failed to delete user.', 'error');
                console.error("Delete failed", err);
            }
        }
    };

    const filterRolebyId = (id) => {
        console.log(id);
        console.log(roles);
        return roles.find((role) => role._id === id);
    }

    return (
        <div className="ModifyUsers">
            <h2>Users List</h2>
            <table id="usersTable" className="users-table" ref={tableRef}>
                <thead>
                <tr>
                    <th>Email</th>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Mobile</th>
                    <th>Role</th>
                    <th>Actions</th>
                </tr>
                </thead>
                <tbody>
                {users.map(user => (
                    <tr key={user._id}>
                        <td>{user.email}</td>
                        <td>{user.firstName}</td>
                        <td>{user.lastName}</td>
                        <td>{user.mobile}</td>
                        <td>{user.roleName}</td>
                        <td>
                            <button className="edit-btn" onClick={() => editUser(user)} title="Edit">
                                ✍
                            </button>
                            <button className="delete-btn" onClick={() => deleteUser(user._id)} title="Delete">
                                🗑
                            </button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>

            <button id="download-button" onClick={handleExport}>Download All Users</button>

            {selectedUser && (
                <div className="modal show d-block" tabIndex="-1" role="dialog">
                    <div className="modal-dialog" role="document">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Edit User</h5>
                                <button type="button" className="btn-close" onClick={handleModalClose}></button>
                            </div>
                            <div className="modal-body">

                                <label>First Name:</label>
                                <input type="text" value={selectedUser.firstName} onChange={e => setSelectedUser({ ...selectedUser, firstName: e.target.value })} />

                                <label>Last Name:</label>
                                <input type="text" value={selectedUser.lastName} onChange={e => setSelectedUser({ ...selectedUser, lastName: e.target.value })} />

                                <label>Email:</label>
                                <input type="text" value={selectedUser.email} onChange={e => setSelectedUser({ ...selectedUser, email: e.target.value })} />

                                <label>Mobile:</label>
                                <input type="text" value={selectedUser.mobile} onChange={e => setSelectedUser({ ...selectedUser, mobile: e.target.value })} />

                                <label>Psssword:</label>
                                <input type="text" placeholder="If you don't want to modify existing leave it blank." onChange={e => setSelectedUser({ ...selectedUser, password: e.target.value })} />

                                <label>Role:</label>
                                <select value={selectedUser.role._id} onChange={e => setSelectedUser({ ...selectedUser, role: filterRolebyId(e.target.value) })}>
                                    {roles.map(role => (
                                        <option key={role._id} value={role._id}>{role.name}</option>
                                    ))}
                                </select>

                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary" onClick={handleModalClose}>Close</button>
                                <button type="button" className="btn btn-primary" onClick={handleUpdateUser}>Save changes</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
};

export default ModifyUsers;
