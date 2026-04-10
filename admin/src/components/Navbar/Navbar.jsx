import React, {useState} from 'react'
import './Navbar.css'
import {assets} from '../../assets/assets'
import {Link, useLocation, useNavigate} from 'react-router-dom';
import {isSignedIn, getUser, clearSession} from '../../services/SessionService.js';

const Navbar = () => {

    const [showUserMenu, setShowUserMenu] = useState(false);
    const isHome = location.pathname === "/";
    const navigate = useNavigate();
    const user = getUser();
    const firstName = isSignedIn() ? user['firstName'] : 'Guest';
    const email = isSignedIn() ? user['email'] : 'Guest';

    const handleSignAction = () => {
        if (isSignedIn()) {
            clearSession();
            navigate('/');
        } else {
            navigate('/user');
        }
    };




    return (
        <div className='header-navbar'>
            <img className="logo" src={assets.logo} alt=""/>

            <span className="user-menu">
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
            </span>

        </div>
    )
}

export default Navbar;
