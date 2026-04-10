import React, { useEffect, useState } from 'react';
import './HelpDesk.css';
import {
    getMessagesByEmail,
    createMessage, markMessagesReadByEmailAndByUser
} from '../../services/ApiService';
import { getUser } from '../../services/SessionService';

const HelpDesk = () => {
    const { email, mobile } = getUser();
    const [messages, setMessages] = useState([]);
    const [messageInput, setMessageInput] = useState('');

    const fetchMessages = async () => {
        try {
            const { data } = await getMessagesByEmail(email);
            const sorted = data.sort((a, b) => new Date(a.sentDate) - new Date(b.sentDate));
            setMessages(sorted);
        } catch (err) {
            console.error('Error loading messages:', err);
        }
    };

    useEffect(() => {
        fetchMessages();
    }, []);

    useEffect(() => {
        setTimeout(() => {
            console.log('Two');
            markMessagesReadByEmailAndByUser(email, 'false');
        }, 2000);
    }, messages);

    const handleSendMessage = async () => {
        if (!messageInput.trim()) return;

        const newMsg = {
            email,
            mobile,
            message: messageInput,
            byUser: true,
            isRead: false,
            sentDate: new Date().toISOString()
        };

        await createMessage(newMsg);
        setMessageInput('');
        fetchMessages();
    };

    const renderMessages = () => {
        return (
            <div className="messages">
                {messages.map((msg) => (
                    <div
                        key={msg._id}
                        className={`message-bubble ${msg.byUser ? 'bubble-user' : 'bubble-admin'}`}
                    >
                        <div className="text">{msg.message}</div>
                        <div className="meta">
                            {formatDate(msg.sentDate)} | {formatTime(msg.sentDate)}
                            {msg.isRead && msg.byUser && <span className="tick">✓✓</span>}
                        </div>
                    </div>
                ))}
            </div>
        );
    };

    function formatDate(dateStr) {
        const date = new Date(dateStr);
        return date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: '2-digit' });
    }

    function formatTime(dateStr) {
        const date = new Date(dateStr);
        return date.toLocaleTimeString(undefined, {
            hour: '2-digit',
            minute: '2-digit',
        });
    }

    return (
        <div className="HelpDesk container-fluid">
            <div className="row h-100 inner-con">
                <div className="col-12 p-0 message-container">
                    <div className="messages-wrapper p-3 overflow-auto h-100">
                        {renderMessages()}

                        <div className="p-2 border-top d-flex message-input-bar mt-5 mb-5">


                            <input
                                type="text"
                                className="custom-message-input"
                                placeholder="Type your message..."
                                value={messageInput}
                                onChange={(e) => setMessageInput(e.target.value)}
                            />
                            <button
                                className="custom-send-btn"
                                onClick={handleSendMessage}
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
