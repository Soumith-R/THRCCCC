import React from 'react'
import { Link } from 'react-router-dom'

export default function Header() {
  const [open, setOpen] = React.useState(false)
  return (
    <header className="main-header">
      <div className="container">
        <div className="header-content">
          <div className="logo-container">
            <Link to="/">
              <img src="/images/web logo.png" alt="THRCCCC Logo" className="logo" />
            </Link>
            <div className="logo-text">
              <h1>Telangana Human Rights Anti-Corruption and Crime Control Council</h1>
              <p>(Govt. Redg. 184/2025, Incorporated under the Legislation of Govt. of India, I.T.A 1882)</p>
              <p>Regd. NITI AAYOG (Govt. of India) | An ISO 9001:2015 Certified Organization</p>
            </div>
          </div>
          <div className="header-buttons">
            <a href="#" className="btn">Complaint Us</a>
            <a href="#" className="btn">Donation</a>
            <a href="#" className="btn">Verify</a>
            <a href="#" className="btn">Join Us</a>
          </div>
          <button className={`header-menu-toggle${open ? ' active' : ''}`} aria-label="Open actions menu" aria-expanded={open} aria-controls="headerActionsMenu" onClick={() => setOpen(!open)}>
            <span className="burger" aria-hidden="true"></span>
          </button>
          <div className={`header-menu${open ? ' show' : ''}`} id="headerActionsMenu" role="menu">
            <a href="#" role="menuitem">Complaint Us</a>
            <a href="#" role="menuitem">Donation</a>
            <a href="#" role="menuitem">Verify</a>
            <a href="#" role="menuitem">Join Us</a>
          </div>
        </div>
      </div>
    </header>
  )
}
