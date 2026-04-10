import React from 'react'
import './Header.css'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <div className='header'>
      <div className='header-contents'>
        <h2>Steer Your Future with Us </h2>
        <p>Master the Road with Confidence!  Whether you're a beginner or looking to refine your skills,
            our expert instructors provide personalized training to help you become a safe and skilled driver. 
             From mastering parking to understanding traffic rules, we guide you every step of the way.
              Start your driving journey with us today!</p>
      <Link to='/user' > <button>Register Now</button></Link>
      </div>
    </div>
  )
}

export default Header
