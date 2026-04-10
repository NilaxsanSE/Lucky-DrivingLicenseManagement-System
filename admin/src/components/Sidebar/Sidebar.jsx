import React, {useState} from "react";
import "./Sidebar.css";
import {Link} from "react-router-dom";

const Sidebar = () => {
    const [openDropdown, setOpenDropdown] = useState(null);

    const toggleDropdown = (menu) => {
        setOpenDropdown(openDropdown === menu ? null : menu);
    };

    return (
        <div className="sidebar">
            {/* Medical Applications Dropdown */}
            {/*<div className="sidebar-item" onClick={() => toggleDropdown("medical")}>*/}
            {/*  <span className="label">Medical Applications</span>*/}
            {/*  <button className="dropdown-toggle">{openDropdown === "medical" ? "▲" : "▼"}</button>*/}
            {/*</div>*/}
            {/*{openDropdown === "medical" && (*/}
            {/*    <div className="dropdown-options">*/}
            {/*      <ul>*/}
            {/*        <Link to="/list-applications"><li>List Applications</li></Link>*/}
            {/*        <Link to="/approve-certificate"><li>Approve Certificates</li></Link>*/}
            {/*        <Link to="/send-mail"><li>Send Email Notification</li></Link>*/}
            {/*        <Link to="/generate-report"><li>Generate Report</li></Link>*/}
            {/*      </ul>*/}
            {/*    </div>*/}
            {/*)}*/}

            {/* Additional Menu Items */}
            {[
                {
                    key: "menu1", label: "Users", subitems: [
                        {label: "Manage", path: "/manage-users"}
                    ]
                },
                {
                    key: "menu2", label: "Learning Resources", subitems: [
                        {label: "Manage", path: "/learning-resources"}
                    ]
                },
                {
                    key: "menu3", label: "Medical Reports", subitems: [
                        {label: "Manage", path: "/admin-medical-reports"},
                    ]
                },
                {
                    key: "menu4", label: "Personal Documents", subitems: [
                        {label: "Manage", path: "/admin-documents"},
                    ]
                },
                {
                    key: "menu5", label: "Training Sessions", subitems: [
                        {label: "Schedule Sessions", path: "/schedule-sessions"},
                        {label: "Manage Attendance", path: "/manage-attendance"}
                    ]
                },
                {
                    key: "menu6", label: "Licence Applications", subitems: [
                        {label: "Manage", path: "/licence-applications"},
                    ]
                },
                {
                    key: "menu7", label: "Payments", subitems: [
                        {label: "Bank payments", path: "/admin-bank-payments"},
                    ]
                },
                {
                    key: "menu8", label: "Help Desk", subitems: [
                        {label: "Chat", path: "/help-desk"},
                    ]
                }
            ].map((menu) => (
                <div key={menu.key}>
                    <div className="sidebar-item" onClick={() => toggleDropdown(menu.key)}>
                        <span className="label">{menu.label}</span>
                        <button className="navbar-dropdown-toggle">{openDropdown === menu.key ? "▲" : "▼"}</button>
                    </div>
                    {openDropdown === menu.key && (
                        <div className="dropdown-options">
                            <ul>
                                {menu.subitems.map((item, index) => (
                                    <Link to={item.path} key={index}>
                                        <li>{item.label}</li>
                                    </Link>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
};

export default Sidebar;
