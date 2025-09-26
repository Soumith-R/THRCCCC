import React from 'react'
import SiteLayout from '../../components/layout/SiteLayout'

export default function Acknowledgement() {
  React.useEffect(() => {
    document.title = 'Acknowledgement - Media - THRCCCC'
  }, [])

  return (
    <SiteLayout>
      <section className="page-title-section">
        <div className="container">
          <div className="page-title-container">
            <div className="page-title-bar"></div>
            <h1>Acknowledgement</h1>
          </div>
        </div>
      </section>

      <section className="about-page-content">
        <div className="container">
          <div className="about-section">
            {/* Empty content placeholder */}
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
