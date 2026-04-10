import React from "react";
// import React, { useState } from "react";
import "./Tutorial.css"; // Import the CSS for styling



const Tutorial = () => {
    const [searchTerm, setSearchTerm] = useState(""); // Corrected useState import

    const categorizedSigns = {
      "Danger Warning Signs": [
      { label: "Left Bend Ahead", img: "/signs/2.png" },
      { label: "Right Bend Ahead", img: "/signs/3.png" },
      { label: "Double Bend to Right Ahead", img: "/signs/4.png" },
      { label: "Double Bend to Left Ahead", img: "/signs/1.png" },
      { label: "Road Narrows on the Right Side Ahead", img: "/signs/5.png" },
      { label: "'Y' Junction Ahead", img: "/signs/6.png" },
      { label: "Stop Ahead", img: "/signs/7.png" },
      { label: "Hair Pin Bend to Left Ahead", img: "/signs/8.png" },
      { label: "Hair Pin Bend to Right Ahead", img: "/signs/9.png" },
      { label: "Dual Carriage-way Starts head", img: "/signs/10.png" },
      { label: "Dual Carriage-way Ends", img: "/signs/11.png" },
      { label: "Cross Roads Ahead", img: "/signs/12.png" },
      { label: "Staggered Junction Ahead with First Side Road to Left", img: "/signs/13.png" },
      { label: "Staggered Junction Ahead with First Side Road to Right", img: "/signs/14.png" },
      { label: "“T” Junction Ahead", img: "/signs/15.png" },  
      { label: "Traffic From Left Merges Ahead", img: "/signs/16.png" },
      { label: "Traffic From Right Merges Ahead", img: "/signs/17.png" },
      { label: "Narrow Bridge or Culvert Ahead ", img: "/signs/18.png" },
      { label: "Two-way Traffic Ahead", img: "/signs/19.png" },
      { label: "Give Way Ahead", img: "/signs/21.png" },
      { label: "Roundabout Ahead", img: "/signs/22.png" },
      { label: "Light Signals Ahead", img: "/signs/23.png" },
      { label: "Dangerous Descent Ahead", img: "/signs/24.png" },
      { label: "Dangerous Ascent Ahead", img: "/signs/25.png" },
      { label: "Slippery Road Ahead", img: "/signs/26.png" },
      { label: "Loose Aggregate/ Gravel Ahead", img: "/signs/27.png" },
      { label: "Falling Rocks Ahead", img: "/signs/28.png" },
      { label: "Pedestrian Crossing Ahead", img: "/signs/29.png" },
      { label: "Children present/ crossing Ahead", img: "/signs/30.png" },
      { label: "Road Work Ahead", img: "/signs/31.png" },
      { label: "Bus Lane Ahead", img: "/signs/32.png" },
      { label: "Cycle Lane Ahead", img: "/signs/33.png" },
      { label: "Cyclist crossing Ahead", img: "/signs/34.png" },
      { label: "Road Ahead on a Quay", img: "/signs/35.png" },
      { label: "Road Hump Ahead", img: "/signs/36.png" },
      { label: "Dangerous Side Slopes Ahead", img: "/signs/37.png" },
      { label: "Level Crossing with Gates Ahead", img: "/signs/39.png" },
      ],
      "REGULATORY SIGNS | Prohibitory Signs": [
      { label: "No entry", img: "/signs/1r.png" },
      { label: "No Left Turn", img: "/signs/2r.png" },
      { label: "No Right Turn", img: "/signs/3r.png" },
      { label: "No U-turn", img: "/signs/4r.png" },
      { label: "No Overtaking", img: "/signs/5r.png" },
      { label: "No Parking", img: "/signs/6r.png" },
      { label: "Road Closed for Buses", img: "/signs/7r.png" },
      { label: "No Overtaking", img: "/signs/8r.png" },
      { label: "No Parking", img: "/signs/9r.png" },
      { label: "Road Closed for Buses", img: "/signs/10r.png" },
      { label: "No entry", img: "/signs/11r.png" },
      { label: "No Left Turn", img: "/signs/12r.png" },
      { label: "No Right Turn", img: "/signs/13r.png" },
      { label: "No U-turn", img: "/signs/14r.png" },
      { label: "No Overtaking", img: "/signs/15r.png" },
      { label: "No Parking", img: "/signs/16r.png" },
      { label: "Road Closed for Buses", img: "/signs/17r.png" },
      { label: "No Overtaking", img: "/signs/18r.png" },
      { label: "No Parking", img: "/signs/19r.png" },
      { label: "Road Closed for Buses", img: "/signs/20r.png" },
      { label: "No entry", img: "/signs/21r.png" },
      ],
      "Mandatory Signs": [
      { label: "No Parking", img: "/signs/m1.png" },
      { label: "Road Closed for Buses", img: "/signs/m2.png" },
      { label: "No entry", img: "/signs/m3.png" },
      { label: "No Left Turn", img: "/signs/m4.png" },
      { label: "No Right Turn", img: "/signs/m5.png" },
      { label: "No U-turn", img: "/signs/m6.png" },
      { label: "No Overtaking", img: "/signs/m7.png" },
      { label: "No Parking", img: "/signs/m8.png" },
      ],
      "Restrictive Signs": [
      { label: "No Parking", img: "/signs/RDS-63.png" },
      { label: "Road Closed for Buses", img: "/signs/RDS-64.png" },
      { label: "No entry", img: "/signs/RDS-79.png" },
      { label: "No Left Turn", img: "/signs/RDS-80.png" },
      { label: "No Right Turn", img: "/signs/RDS-81.png" },
      { label: "No Left Turn", img: "/signs/RDS-82.png" },
      ],
  
      "Other Signs Useful For Drivers": [
      { label: "No Parking", img: "/signs/o1.png" },
      { label: "Road Closed for Buses", img: "/signs/o2.png" },
      { label: "No entry", img: "/signs/o3.png" },
      { label: "No Left Turn", img: "/signs/o4.png" },
      { label: "No Right Turn", img: "/signs/o5.png" },
      { label: "No Left Turn", img: "/signs/o6.png" },
      { label: "No Right Turn", img: "/signs/o7.png" }, 
      { label: "No Left Turn", img: "/signs/o8.png" },
      { label: "No Right Turn", img: "/signs/o9.png" },
      { label: "No Left Turn", img: "/signs/o10.png" },
      { label: "No Right Turn", img: "/signs/o11.png" }, 
      { label: "No Left Turn", img: "/signs/o12.png" },
      { label: "No Right Turn", img: "/signs/o13.png" },
      { label: "No Left Turn", img: "/signs/o14.png" },
      { label: "No Right Turn", img: "/signs/o15.png" }, 
      ],
      "Road Markings": [
      { label: "No Parking", img: "/signs/r1.jpg" },
      { label: "Road Closed for Buses", img: "/signs/r2.jpg" },
      { label: "No entry", img: "/signs/r3.jpg" },
      { label: "No Left Turn", img: "/signs/r4.jpg" },
      { label: "No Right Turn", img: "/signs/r5.jpg" },
      { label: "No Left Turn", img: "/signs/r6.jpg" },
      { label: "No Right Turn", img: "/signs/r7.jpg" }, 
      { label: "No entry", img: "/signs/r8.jpg" },
      { label: "No Left Turn", img: "/signs/r9.jpg" },
      { label: "No Right Turn", img: "/signs/r10.jpg" },
      { label: "No Left Turn", img: "/signs/r11.jpg" },
      { label: "No Right Turn", img: "/signs/r12.jpg" }, 
      { label: "No Right Turn", img: "/signs/r13.jpg" },
      { label: "No Left Turn", img: "/signs/r14.jpg" },
      { label: "No Right Turn", img: "/signs/r15.jpg" }, 
      { label: "No Right Turn", img: "/signs/r16.jpg" }, 
    ],
  };
  
  const filteredCategories = Object.keys(categorizedSigns).reduce((acc, category) => {
      const filteredSigns = categorizedSigns[category].filter(sign =>
        sign.label.toLowerCase().includes(searchTerm.toLowerCase())
      );
      if (filteredSigns.length > 0) {
        acc[category] = filteredSigns;
      }
      return acc;
    }, {});
return (
 <div className="resources-container">
<header className="resources-header">
  <img src="/signs/driver-license.jpg" alt="Driver License" className="logo" />
  <div className="header-content">
    <h1>Tutorial for Beginners to Drive</h1>

    {/* Search Bar */}
    <div className="search-container">
      <input
        type="text"
        placeholder="Search for signs..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />
      <i className="fas fa-search search-icon"></i>
    </div>

    <p>Follow Us</p>
    {/* <div className="social-icons">
      <i className="fab fa-facebook"></i>
      <i className="fab fa-youtube"></i>
      <i className="fab fa-instagram"></i>
    </div> */}
  </div>
</header>

{/* Display Filtered Results */}
 <section>
  {Object.keys(filteredCategories).length > 0 ? (
    Object.entries(filteredCategories).map(([category, signs]) => (
      <div key={category} className="category-section">
        <h2>{category}</h2>
        <div className="signs-grid">
          {signs.map((sign, index) => (
            <div className="sign-card" key={index}>
              <img src={sign.img} alt={sign.label} />
              <p>{sign.label}</p>
            </div>
          ))}
        </div>
      </div>
    ))
  ) : (

     
          <p className="no-matching-signs">No matching signs found.</p>
        
        
  )}
</section>
</div>
);

};

export default Tutorial;
