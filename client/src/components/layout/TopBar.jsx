import React from 'react'

export default function TopBar() {
  return (
    <div className="top-bar">
      <div className="container">
        <div className="top-bar-content">
          <div className="contact-info">
            <span><i className="fa-solid fa-envelope"></i> info@thracccc.org</span>
            <span><i className="fa-solid fa-phone"></i> +91 123-456-7890</span>
          </div>
          <div className="social-media">
            <a href="#"><i className="fa-brands fa-facebook-f"></i></a>
            <a href="#"><i className="fa-brands fa-twitter"></i></a>
            <a href="#"><i className="fa-brands fa-instagram"></i></a>
            <a href="#"><i className="fa-brands fa-linkedin-in"></i></a>
            <a href="#"><i className="fa-brands fa-youtube"></i></a>
          </div>
        </div>
      </div>
    </div>
  )
}
