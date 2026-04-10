import React from 'react'
import './Footer.css'


const Footer = () => {
  return (
    <div className='footer' id='footer'>
        <div className='footer-content'>
            <div className="footer-content-left">
                <h2>LUCKY LEARNERS</h2>
                
                <p>Stay connected with us on social media and be
                     a part of our growing community!</p>
                <div className="social">
                    <img src={assets.facebook_icon} alt="" />
                    <img src={assets.twitter_icon} alt="" />
                    <img src={assets.linkedin_icon} alt="" />
                </div>

            </div>
            <div className="footer-content-center">
                <h2>COMPANY </h2>
                <ul>
                    <li>Privacy Policy</li>
                    <li>Terms & Conditions</li>
                    <li>Refund Policies</li>
                    <li>Payment Cancelation</li>
                </ul>

            </div>
            <div className="footer-content-right">
                <h2>JOIN WITH US</h2>
                <ul>
                    <li>0778203025</li>
                    <li>uppuveli</li>
                    <li>luckylearnerss@gmail.com</li>
                </ul>
                <div className="connect">
                <img src={assets.whats}alt="" style={{height:'40px', width:'40px'}}/>
                <img src={assets.mail} alt=""  style={{height:'40px', width: '40px'}}/>
                <img src={assets.location} alt="" style={{height:'40px',width:'40px'}}/>
</div>

            </div>
        </div>
        <hr/>
        <p className='copyright'>Copy right @ FALCON FURIES</p>
    
    </div>
  )
}
import './Footer.css'
import { assets } from '../../assets/assets'
export default Footer
