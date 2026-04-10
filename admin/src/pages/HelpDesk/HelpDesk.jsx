import React, { useEffect, useState } from 'react';
import './HelpDesk.css';
import jsonData from './messages_sample.json';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import {
    getAllMessages,
    createMessage,
    deleteMessagesByEmail,
    markMessagesReadByEmailAndByUser
} from '../../services/ApiService' // adjust path as needed
import * as bootstrap from 'bootstrap'; // ✅ Add this import
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { Modal } from 'bootstrap';
import $ from 'jquery';

const HelpDesk = () => {
    const [groupedData, setGroupedData] = useState({});
    const [selectedEmail, setSelectedEmail] = useState(null);
    const [newEmail, setNewEmail] = useState('');
    const [newMessage, setNewMessage] = useState('');
    const [messageInput, setMessageInput] = useState('');

    /*
    useEffect(() => {
        let tempData = {};
        for (let i = 0; i < jsonData.length; i++) {
            const json = jsonData[i];
            if (tempData[json.email]) {
                tempData[json.email].messages.push(json);
                tempData[json.email].byUser = tempData[json.email].byUser || json.byUser;
                tempData[json.email].isRead = tempData[json.email].isRead && json.isRead;
            } else {
                tempData[json.email] = {
                    byUser: json.byUser,
                    isRead: json.isRead && json.byUser,
                    messages: [json]
                };
            }
        }

        for (const email in tempData) {
            tempData[email].messages.sort((a, b) => new Date(b.sentDate) - new Date(a.sentDate));
        }

        const sorted = Object.entries(tempData).sort(
            (a, b) => new Date(b[1].messages[0].sentDate) - new Date(a[1].messages[0].sentDate)
        ).reduce((acc, [key, value]) => {
            acc[key] = value;
            return acc;
        }, {});

        setGroupedData(sorted);
    }, []);
     */

    const fetchMessages = async () => {
        try {
            const { data } = await getAllMessages();

            let tempData = {};
            //Group messages (complete message object include email) with email as json
            //example
            /*
            {
                "test@gmail.com": {
                    "byUser": true,
                    "unRead": false,
                    "messages": [
                        {
                            "_id": "681cd122cd6e41b720158361",
                            "message": "hi",
                            "email": "test@gmail.com",
                            "mobile": "0712345678",
                            "sentDate": "2025-05-08T15:43:30.455Z",
                            "isRead": true,
                            "byUser": true,
                            "__v": 0
                        }
                    ]
                },
                "ami@gmail.com": {
                    "byUser": true,
                    "unRead": false,
                    "messages": [
                        {
                            "_id": "681cdeacd9dbda623ae1d625",
                            "message": "hello how can i help",
                            "email": "ami@gmail.com",
                            "sentDate": "2025-05-08T16:41:16.541Z",
                            "isRead": true,
                            "byUser": false,
                            "__v": 0
                        },
                        {
                            "_id": "681cde7bd9dbda623ae1d60f",
                            "message": "hii there",
                            "email": "ami@gmail.com",
                            "mobile": "0998765432",
                            "sentDate": "2025-05-08T16:40:27.463Z",
                            "isRead": true,
                            "byUser": true,
                            "__v": 0
                        }
                    ]
                }
            }
             */
            for (let i = 0; i < data.length; i++) {
                const msg = data[i];
                if (tempData[msg.email]) {
                    tempData[msg.email].messages.push(msg);
                    tempData[msg.email].byUser = tempData[msg.email].byUser || msg.byUser;
                    tempData[msg.email].unRead = tempData[msg.email].unRead || (!msg.isRead && msg.byUser);
                } else {
                    tempData[msg.email] = {
                        byUser: msg.byUser,
                        unRead: !msg.isRead && msg.byUser,
                        messages: [msg]
                    };
                }
            }

            console.log(tempData);


            //This time sort meesage array of each users descending order according to date
            for (const email in tempData) {
                tempData[email].messages.sort((a, b) => new Date(b.sentDate) - new Date(a.sentDate));
            }

            console.log(tempData);

            const sorted = Object.entries(tempData)
                .sort((a, b) => new Date(b[1].messages[0].sentDate) - new Date(a[1].messages[0].sentDate))
                .reduce((acc, [key, value]) => {
                    acc[key] = value;
                    return acc;
                }, {});


            setGroupedData(sorted);
        } catch (err) {
            console.error('Error loading messages:', err);
        }
    };

    useEffect(() => {


        fetchMessages();
    }, []);


    const handleDeleteUser = async (email) => {
        // const updated = { ...groupedData };
        // delete updated[email];
        // setGroupedData(updated);
        setSelectedEmail(email);

        await deleteMessagesByEmail(email);
        const updated = {...groupedData};
        delete updated[email];
        setGroupedData(updated);


    };


    const renderUsers = () => {
        return (

            <>
                {Object.entries(groupedData).map(([email, group], index) => {
                    const uniqueKey = `${email}-${group.messages?.[0]?._id || index}`;

                    return (
                        <div
                            key={uniqueKey}
                            className={`user-item d-flex justify-content-between align-items-center ${email === selectedEmail ? 'active' : ''}`}
                            onClick={() => {
                                group.unRead = false;
                                setSelectedEmail(email);
                                markMessagesReadByEmailAndByUser(email, true).then(() => {});
                            }}
                        >
                            <div>
                                <div className="email">{email}</div>
                                <div className="preview">{group.messages?.[0]?.message}</div>
                                <div className="time">{formatTime(group.messages?.[0]?.sentDate)}</div>
                            </div>

                            {group.unRead && <span className="unread-dot mt-2"></span>}

                            <button
                                className="btn btn-sm btn-outline-danger me-5"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleDeleteUser(email);
                                }}
                                title="Delete"
                            >
                                🗑️
                            </button>
                        </div>
                    );
                })}


            </>

        );
    };

    const renderMessages = () => {
        if (!selectedEmail || !groupedData[selectedEmail]) return <div className="placeholder">Select a conversation</div>;
        const messages = groupedData[selectedEmail].messages;
        return (
            <div className="messages">
                {messages.slice().reverse().map((msg) => (
                    <div
                        key={msg._id} // ✅ better unique key
                        className={`message-bubble ${msg.byUser ? 'bubble-user' : 'bubble-admin'}`}
                    >
                        <div className="text">{msg.message}</div>
                        <div className="meta">
                            {formatDate(msg.sentDate)} | {formatTime(msg.sentDate)}
                            {msg.isRead && !msg.byUser && <span className="tick">✓✓</span>}
                        </div>
                    </div>
                ))}





            </div>
        );
    };

    function formatDate(dateStr) {
        const date = new Date(dateStr);
        const options = { year: 'numeric', month: 'short', day: '2-digit' };
        return date.toLocaleDateString(undefined, options); // Example: 2025 May 05
    }

    function formatTime(dateStr) {
        const date = new Date(dateStr);
        return date.toLocaleTimeString(undefined, {
            hour: '2-digit',
            minute: '2-digit',
        });
    }


    const handleNewChat = async () => {

        const obj = {
            email: newEmail,
            message: newMessage,
            byUser: false,
            isRead: false,
            sentDate: new Date().toISOString()
        }

        console.log(obj);


        await createMessage(obj).then(async value => {
            await fetchMessages();
        });



        // Clear fields
        setNewEmail('');
        setNewMessage('');

        // Close modal manually
        const modal = bootstrap.Modal.getInstance(
            document.getElementById('newChatModal')
        );
        modal.hide();
        //$(document.body).removeClass("modal-open");
        $(".modal-backdrop").remove();
    };

    const handleSendMessage = async (email) => {
        console.log({
            email,
            byUser: false,
            message: messageInput,
            sentDate: new Date().toISOString()
        });

        const obj = {
            email: email,
            message: messageInput,
            byUser: false,
            isRead: false,
            sentDate: new Date().toISOString()
        }

        console.log(obj);


        await createMessage(obj).then(async value => {
            await fetchMessages();
        });


        setMessageInput('');
    };


    return (
        <div className="HelpDesk container-fluid">
            <div className="row h-100 inner-con">
                <div className="col-3 p-0 border-end bg-light user-container">
                    <div className="d-flex justify-content-between align-items-center m-2">
                        <h5 className="m-0">Users</h5>
                        <button
                            className="btn btn-sm btn-primary"
                            data-bs-toggle="modal"
                            data-bs-target="#newChatModal"
                        >
                            Start New Chat
                        </button>
                    </div>
                    <div className="user-list overflow-auto h-100">
                        {renderUsers()}
                    </div>
                </div>
                <div className="col-9 p-0 message-container">
                    <div className="messages-wrapper p-3 overflow-auto h-100">
                        {renderMessages()}

                        {selectedEmail && (
                            <div className="p-2 border-top d-flex message-input-bar mt-5 mb-5">
                                <input
                                    type="text"
                                    className="form-control me-2 custom-message-input"
                                    placeholder="Type your message..."
                                    value={messageInput}
                                    onChange={(e) => setMessageInput(e.target.value)}
                                />
                                <button
                                    className="btn btn-primary custom-send-btn"
                                    onClick={() => handleSendMessage(selectedEmail)}
                                >
                                    Send
                                </button>
                            </div>

                        )}

                    </div>

                </div>
            </div>


            <div
                className="modal fade"
                id="newChatModal"
                tabIndex="-1"
                aria-labelledby="newChatModalLabel"
                aria-hidden="true"
            >
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title" id="newChatModalLabel">Start New Chat</h5>
                            <button
                                type="button"
                                className="btn-close"
                                data-bs-dismiss="modal"
                                aria-label="Close"
                            ></button>
                        </div>
                        <div className="modal-body">
                            <div className="mb-3">
                                <label className="form-label">Email / Username</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={newEmail}
                                    onChange={(e) => setNewEmail(e.target.value)}
                                />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Message</label>
                                <textarea
                                    className="form-control"
                                    rows="3"
                                    value={newMessage}
                                    onChange={(e) => setNewMessage(e.target.value)}
                                ></textarea>
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button
                                type="button"
                                className="btn btn-secondary"
                                data-bs-dismiss="modal"
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                className="btn btn-success"
                                onClick={handleNewChat}
                            >
                                Send
                            </button>
                        </div>
                    </div>
                </div>
            </div>


        </div>

    );
};

export default HelpDesk;
