import React, {useEffect, useState} from 'react';
import './Navbar.css';
import { assets } from '../../assets/assets';
import {Link, useLocation, useNavigate} from 'react-router-dom';
import { isSignedIn, getUser, clearSession } from '../../services/SessionService.js';
import {getAllUnreadMessagesByEmailAndByUser} from "../../services/ApiService.js";



const Navbar = () => {



    const [menu, setMenu] = useState("home");
    const [showUnread, setShowUnread] = useState(false);
    const [showUserMenu, setShowUserMenu] = useState(false);
    const isHome = location.pathname === "/";
    var navigate = useNavigate();
    const user = getUser();

    const checkForUnreadMessages = async () => {
        await getAllUnreadMessagesByEmailAndByUser(user.email, 'false').then(response => {
            console.log(response);
            console.log(response.data);
            console.log(response.data.length);
            console.log(response.data.length>0);
            setShowUnread(response.data.length>0);
            console.log(showUnread);
        });
    }

    useEffect(() => {
        checkForUnreadMessages();
    }, []);

    const onMenuClick = (itemName) => {

        setMenu(itemName);

        if(!isHome){
            if(!navigate){
                navigate = useNavigate();
                navigate("/").then(value => {
                    setTimeout(() => {
                        if (!(itemName === "home")) {
                            let element = document.getElementById(itemName);
                            element.scrollIntoView({ behavior: "smooth" });
                        }
                    }, 0);
                });

            }
        }

    }

    const handleSignAction = () => {
        if (isSignedIn()) {
            clearSession();
            navigate('/');
        } else {
            navigate('/user');
        }
    };

    const firstName = isSignedIn() ? user['firstName'] : 'Guest';
    const email = isSignedIn() ? user['email'] : 'Guest';

    return (
        <div className='navbar'>
            <Link to='./'>
                <img src={assets.logo} className='logo' alt="Logo" style={{ width: "220px", height: "75px" }} />
            </Link>
            <ul className="navbar-menu">
                <Link to='/' onClick={() => setMenu("Home")} className={menu === "Home" && isHome ? "active" : ""}>Home</Link>
                <a href="/#services" onClick={() => onMenuClick("services")} className={menu === "services" && isHome ? "active" : ""}>Services</a>
                <a href="/#resources"  onClick={() => onMenuClick("resources")} className={menu === "resources" && isHome ? "active" : ""}>Resources</a>
                {isSignedIn() && (
                    <>

                        <Link to='/help-desk' onClick={() => setMenu("help-desk")} className={menu === "help-desk" ? "active" : ""}>
                            {showUnread && <div className="navbar-unread-dot"> </div>}
                            {showUnread && (<>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</>)}
                            Help Desk
                        </Link>
                    </>
                )}
                <a href="/#contactus"  onClick={() => onMenuClick("contactus")} className={menu === "contactus" && isHome ? "active" : ""}>Contact us</a>

                <li className="user-menu">
                    <img src={assets.profile_icon} className='user' onClick={() => setShowUserMenu(!showUserMenu)} alt="User" />
                    {showUserMenu && (
                        <div className="user-dropdown">
                            <div className="user-info">
                                {isSignedIn() && (
                                    <div className="email">{email}</div>
                                )}
                                <img src={assets.driver} alt="User" className="user-photo" />
                                <div className="user-name">Hi, {firstName} !</div>
                                {isSignedIn() && (
                                    <button onClick={() => navigate('/profile')} className="manage-btn">Manage your Account</button>
                                )}

                            </div>
                            <div className="dropdown-divider"></div>
                            {!isHome && (
                                <div className="user-dropdown-item" onClick={() => navigate('/')}>🏠 Home</div>
                            )}
                            <div className="user-dropdown-item" onClick={handleSignAction}>
                                {isSignedIn() ? '🚪 Sign Out' : '🔑 Sign In'}
                            </div>
                        </div>
                    )}
                </li>
            </ul>
        </div>
    );
};

export default Navbar;
