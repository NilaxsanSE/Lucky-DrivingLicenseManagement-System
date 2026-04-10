import React from "react";
import  { useState } from 'react';

import "./Exampage.css"; // Updated to match the new file name

const Exampage = () => {
    const papers = ["A", "B", "C", "D"];

    return (
      <div className="container">
        <div className="header">
          <img src="/traffic-exam.jpg" alt="Traffic Exam" className="header-img" />
          <div className="header-content">
            <h2>Examination for the motor traffic law</h2>
            <p>
              We hope that this collection of papers will be of great help in
              gaining the understanding and knowledge required for your written
              test by facing these formative papers.
            </p>
            <div className="language-buttons">
              <button className="active">English</button>
              <button>Sinhala</button>
              <button>Tamil</button>
            </div>
          </div>
        </div>
  
        <h3 className="section-title">English Language</h3>
  
        <div className="papers-container">
          {papers.map((paper) => (
            <div key={paper} className="paper-card">
              <img src="/pdf-icon.png" alt="PDF" className="pdf-icon" />
              <p>Guess Paper ({paper})</p>
              <a href={`/papers/guess-paper-${paper}.pdf`} download>
                ⬇
              </a>
            </div>
          ))}
        </div>
  
        <footer className="footer">
          <span>Follow Us</span>
          <div className="social-icons">
            <FaFacebook />
            <FaYoutube />
            <FaInstagram />
          </div>
        </footer>
      </div>
    );
  };

export default Exampage;

