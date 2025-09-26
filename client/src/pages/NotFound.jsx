import React from 'react'
import { Link } from 'react-router-dom'
import SiteLayout from '../components/layout/SiteLayout'

export default function NotFound() {
  React.useEffect(() => {
    document.title = 'Page Not Found - THRCCCC'
  }, [])

  return (
    <SiteLayout>
      <section className="page-title-section">
        <div className="container">
          <div className="page-title-container">
            <div className="page-title-bar"></div>
            <h1>404 - Page Not Found</h1>
          </div>
        </div>
      </section>

      <section className="about-page-content">
        <div className="container">
          <div className="about-section">
            <p>Sorry, the page you’re looking for doesn’t exist or has moved.</p>
            <p><Link to="/" className="report-download">Go back to Home</Link></p>
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
