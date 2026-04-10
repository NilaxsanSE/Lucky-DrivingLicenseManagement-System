import React, {useEffect} from 'react'
import './Home.css'
import {isSignedIn} from "../../services/SessionService.js";
import {useNavigate} from "react-router-dom";

const Home = () => {

    const navigate = useNavigate();

    useEffect(() => {
        setTimeout(() => {
            if(!isSignedIn()){
                navigate('/user');
            }
        }, 500);
    }, []);

    return (
        <div>
            <span></span>
        </div>
    )
}


export default Home;