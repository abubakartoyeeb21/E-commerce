import React from 'react'
import './Footer.css'
import Logo from '../Assets/logo.png'
import Instagram_icon from '../Assets/IG.png'
import Facebook_icon from '../Assets/facebook.png'
import Whatsapp_icon from '../Assets/whatsapp.png'

const Footer = () => {
  return (
    <div className='footer'>
      <div className="footer-logo">
        <img src={Logo} alt="" />
        <p>CREAMIC APPAREL</p>
      </div>
      <ul className="footer-links">
        <li>Company</li>
        <li>Product</li>
        <li>Offices</li>
        <li>About</li>
        <li>Contact</li>
      </ul>
      <div className="footer-social-icon">
        <div className="footer-icons-container">
            <img src={Instagram_icon} alt="" />
        </div>
        <div className="footer-icons-container">
            <img src={Facebook_icon} alt="" />
        </div>
        <div className="footer-icons-container">
            <img src={Whatsapp_icon} alt="" />
        </div>
      </div>
      <div className="footer-copyright">
        <hr />
        <p>Copyright @ 2026 - ALL Right Reserved.</p>
      </div>
    </div>
  )
}

export default Footer
