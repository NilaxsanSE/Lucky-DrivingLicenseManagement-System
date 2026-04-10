import React from 'react'
import './Explore.css'
import {assets, menu_list} from '../../assets/assets'
import {Link, useNavigate} from 'react-router-dom'
import {isSignedIn} from "../../services/SessionService.js";
import Swal from "sweetalert2";

const Explore = () => {

    const navigate = useNavigate();

    const onServiceClick = (servie) => {
        console.log(servie);
        if (isSignedIn()) {
            if (servie === 'medical-application' || servie === 'learning-resources') {
                navigate(servie);
            }else if (servie === 'motor-bike-driving-training' || servie === 'van-car-driving-training' || servie === 'three-wheel-driving-training') {
                navigate('enroll-driving-training-session');
            }else if (servie === 'new-license' || servie === 'renewal-license') {
                navigate('licence-application', { state: { applicationType: servie }});
            } else {
                Swal.fire({
                    title: 'Not Implemented Yet',
                    icon: 'info',
                    text: 'The service you requested is not implemented yet.'
                }).then(() => {
                    return;
                });
            }
        } else {
            Swal.fire({
                title: 'Authentication Required',
                icon: 'info',
                text: 'You must be signed in to access this resource.'
            });
        }

    }

    return (
        <div className='explore' id='explore'>
            <h1>WHY CHOOSE US</h1>
            <div className='parabox'>
                <p className='para-1'>Our driving school offers comprehensive and professional driving lessons
                    designed to equip learners with the skills and confidence needed for safe and responsible driving.
                    With certified instructors, modern vehicles, and a structured curriculum, we provide training for
                    beginners, refresher courses, and advanced driving techniques. Our services include theoretical
                    lessons, practical driving sessions, defensive driving strategies, and test preparation to
                    ensure students pass their driving exams with ease. Whether you're a first-time driver or
                    looking to improve your skills, we are committed to helping you become a confident and
                    competent driver.</p>
            </div>

            <div className="card">
                <div className="card-content1">
                    <img src={assets.price} alt=""/>
                    <h3>Flexible Scheduling</h3>
                    <p>Lucky Learners is dedicated to providing students with the flexibility they need to fit driving
                        lessons into their busy schedules. </p>
                </div>

                <div className='card-content2'>
                    <img src={assets.girl} alt=""/>
                    <h3>Female Instructors for Ladies </h3>
                    <p>Lucky Learners is the only driving school in the area with female instructors available for
                        ladies trainees, making it an attractive choice for female learners. </p>

                </div>
                <div className='card-content3'>
                    <img src={assets.shedule} alt=""/>
                    <h3>Reasonable Packages</h3>
                    <p>Lucky Learners offers competitive prices for their top-quality instruction, ensuring that
                        students receive great value for their investment in driving lessons. </p>
                </div>
            </div>

            <hr/>
            <h1 id='services'>EXPLORE OUR SERVICES</h1>

            <div className='services'>
                <div className="row">
                    <div className='column'>
                        <img src={assets.medical} alt=""/>
                        <h3 onClick={() => onServiceClick('medical-application')}>
                            Medical Application/Booking
                        </h3>
                        <p>Our Medical Booking Service allows you to conveniently schedule an appointment with a doctor
                            for obtaining a medical certificate. Whether you need a certificate for employment, driving
                            license applications, or personal health records, our streamlined booking process ensures a
                            hassle-free experience.</p>
                    </div>
                    <div className='column'>
                        <img src={assets.bike} alt=""/>
                        <h3 onClick={() => onServiceClick('motor-bike-driving-training')}>
                            MotorBike Driving Training
                        </h3>
                        <p>Learn to ride a motorbike safely and confidently with our specialized training program. Our
                            instructors will guide you through every aspect of motorbike riding, from basic controls to
                            advanced maneuvering.</p>
                    </div>
                    <div className='column'>
                        <img src={assets.wheel} alt=""/>
                        <h3 onClick={() => onServiceClick('three-wheel-driving-training')}>
                            Three-Wheel Driving Training
                        </h3>
                        <p>Get behind the wheel of a three-wheel vehicle with our comprehensive training program. Our
                            instructors will teach you the skills and techniques needed to operate a three-wheel vehicle
                            safely and confidently. If you willing to start your own three-wheel transport service, this
                            is ideal.</p>
                    </div>
                </div>
                <div className="row">
                    <div className='column'>
                        <img src={assets.car} alt=""/>
                        <h3 onClick={() => onServiceClick('van-car-driving-training')}>
                            Van/Car Driving Training
                        </h3>
                        <p>At Lucky Learners, we provide professional car and van driving training designed to help you
                            become a confident and skilled driver. Our experienced instructors offer personalized
                            lessons, covering everything from basic driving techniques to advanced road safety
                            practices.</p>
                    </div>
                    <div className='column'>
                        <img src={assets.license} alt=""/>
                        <h3 onClick={() => onServiceClick('new-license')}>
                            New License Application
                        </h3>
                        <p>Applying for your first driving license? Lucky Learners makes the process simple and
                            stress-free! Our expert guidance helps you complete your application, prepare for the
                            required tests, and gain the necessary driving skills.</p>
                    </div>
                    <div className='column'>
                        <img src={assets.renewal} alt=""/>
                        <h3 onClick={() => onServiceClick('renewal-license')}>
                            License Renewal Application
                        </h3>
                        <p>Is your driving license about to expire? Lucky Learners makes renewal quick and easy. We
                            assist you in updating your license while ensuring you meet all necessary requirements.</p>
                    </div>
                </div>
            </div>

            {/* <div className='services'>
        {menu_list.map((item,index)=>{
            return(
                <div key={index} className='explore-service'>
                    <img src={item.menu_image} alt=''/>
                    <p>{item.menu_name}</p>
                    </div>

            )
        })}

    </div> */}

            <hr/>
            <h1 id='resources'>OUR RESOURCES</h1>
            <div className="resources" id=''>
                <div className='resorce-card'>
                    <img src={assets.tutorial} alt=""/>
                    <h3>Tutorial</h3>
                    <p>Access comprehensive driving tutorials covering road rules, traffic signs, and safe driving
                        techniques. Perfect for beginners and those preparing for their driving test.
                        For further information, click "View More".</p>
                    <button onClick={() => onServiceClick('learning-resources')}>View More</button>
                </div>
                <div className='resorce-card'>
                    <img src={assets.exam} alt=""/>
                    <h3>Exam Papers</h3>
                    <p>Practice with past driving exam papers to boost your confidence and improve your chances of
                        passing the test. Get familiar with real exam questions and formats.
                        For further information, click "View More".</p>
                    <button onClick={() => onServiceClick('learning-resources')}>View More</button>
                </div>
                <div className='resorce-card'>
                    <img src={assets.packages} alt=""/>
                    <h3>Packages</h3>
                    <p>Choose from customized driving packages that suit your learning needs, whether you're a beginner
                        or need advanced training. Flexible schedules and expert guidance included.
                        For further information, click "View More".</p>
                    <button>View More</button>
                </div>
            </div>
            <div className='signs'>
                <img src={assets.sign1} alt=""/>
                <img src={assets.sign2} alt=""/>
                <img src={assets.sign3} alt=""/>
                <img src={assets.sign4} alt=""/>
                <img src={assets.sign6} alt=""/>
                <img src={assets.sign5} alt=""/>
            </div>
            <hr/>
            <h1 id='contactus'>CONTACT US</h1>
            <div className="contact" id=''>
                <div className="contactus">

                    <label>Name</label>
                    <input type="text" placeholder="Enter your name" required/>

                    <label>Phone Number</label>
                    <input type="text" placeholder="Enter your phone number" required/>

                    <label>Message</label>
                    <textarea placeholder="Type your message..."></textarea>
                    <button className="send-message">Send Message</button>
                </div>
                <div className="location">
                    <iframe
                        title="Google Map"
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.8354345093706!2d144.95373631531858!3d-37.81627977975181!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0xf5772fce7dc3eebd!2sMelbourne%20CBD%2C%20Victoria%2C%20Australia!5e0!3m2!1sen!2sus!4v1634878435911!5m2!1sen!2sus"
                        width="100%"
                        height="300"
                        style={{border: 0}}
                        allowFullScreen=""
                        loading="lazy"
                    ></iframe>

                </div>


            </div>

        </div>
    )
}

export default Explore
