import React, { useState } from "react";
import { Eye, EyeOff } from 'lucide-react';
import './User.css';
import {loginUser, registerUser} from '../../services/ApiService.js'
import {setSession} from "../../services/SessionService.js";
import Swal from "sweetalert2";
import { useNavigate } from 'react-router-dom';

const User = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [mobile, setMobile] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
  const [isSignup, setIsSignup] = useState(false);

  const togglePasswordVisibility = () => setPasswordVisible(!passwordVisible);
  const toggleConfirmPasswordVisibility = () => setConfirmPasswordVisible(!confirmPasswordVisible);
  const navigate = useNavigate();

  const login = () => {

    const loginData = { email, password };

    console.log("Login body JSON:", loginData);
    loginUser(loginData).then(response => {
      const data = response.data;
      if (response.status===200 && data['success']) {
        setSession(data);
        navigate('/');
      }else{
        Swal.fire({
          title: 'Login Failed!',
          icon: 'error',
          text: data['message']
        });
      }
    }).catch(error => {
      console.error(error);
      Swal.fire({
        title: 'Error',
        icon: 'error',
        text: `Error during login '${error.message || error}'`
      });
    });
  };

  const signup = () => {
    const signupData = { firstName, lastName, mobile, email, password };
    console.log("Signup body JSON:", signupData);
    registerUser(signupData).then(response => {
      const data = response.data;
      if (response.status===200 && data['success']) {
        Swal.fire({
          title: 'Success',
          icon: 'success',
          text: 'Signup completed successfully!\nPlease Login to Continue'
        }).then(() => {
          setIsSignup(false);
        });
      }else{
        Swal.fire({
          title: 'Signup Failed!',
          icon: 'error',
          text: data['message']
        });
      }
    })
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isSignup) {
      if (!firstName || !lastName || !mobile) {
        alert("Please fill out all the fields.");
        return;
      }
      if (password !== confirmPassword) {
        alert("Passwords do not match");
        return;
      }
      if (!/^\d{10}$/.test(mobile)) {
        alert("Mobile number should be 10 digits");
        return;
      }
      signup();
    } else {
      login();
    }
  };

  return (
      <div className="App-user">
        <div className="form-container-user">
          <div className={`form-wrapper-user ${isSignup ? "show-signup-user" : "show-login-user"}`}>

            {/* Login Form */}
            <div className="form-user login-form">
              <h2 className="title-user">Login</h2>
              <form onSubmit={handleSubmit}>
                <div className="form-group-user">
                  <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email"
                      required
                  />
                </div>
                <div className="form-group-user">
                  <input
                      type={passwordVisible ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Password"
                      required
                  />
                  <button
                      type="button"
                      className="password-toggle-user"
                      onClick={togglePasswordVisibility}
                  >
                    {passwordVisible ? <EyeOff /> : <Eye />}
                  </button>
                </div>
                <button type="submit" className="submit-btn-user">Login</button>
              </form>
              <div className="form-footer-user">
                <p>Don't have an account?</p>
                <button className="switch-form-button" onClick={() => setIsSignup(true)}>Sign Up</button>
              </div>
            </div>

            {/* Signup Form */}
            <div className="form-user signup-form">
              <h2 className="title-user">Sign Up</h2>
              <form onSubmit={handleSubmit}>
                <div className="form-group-user">
                  <input
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="First Name"
                      required
                  />
                </div>
                <div className="form-group-user">
                  <input
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Last Name"
                      required
                  />
                </div>
                <div className="form-group-user">
                  <input
                      type="tel"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="Mobile Number"
                      required
                  />
                </div>
                <div className="form-group-user">
                  <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email"
                      required
                  />
                </div>
                <div className="form-group-user">
                  <input
                      type={passwordVisible ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Password"
                      required
                  />
                  <button
                      type="button"
                      className="password-toggle-user"
                      onClick={togglePasswordVisibility}
                  >
                    {passwordVisible ? <EyeOff /> : <Eye />}
                  </button>
                </div>
                <div className="form-group-user">
                  <input
                      type={confirmPasswordVisible ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Confirm Password"
                      required
                  />
                  <button
                      type="button"
                      className="password-toggle-user"
                      onClick={toggleConfirmPasswordVisibility}
                  >
                    {confirmPasswordVisible ? <EyeOff /> : <Eye />}
                  </button>
                </div>
                <button type="submit" className="submit-btn-user">Sign Up</button>
              </form>
              <div className="form-footer-user">
                <p>Already have an account?</p>
                <button className="switch-form-button" onClick={() => setIsSignup(false)}>Login</button>
              </div>
            </div>

          </div>
        </div>
      </div>
  );
};

export default User;
