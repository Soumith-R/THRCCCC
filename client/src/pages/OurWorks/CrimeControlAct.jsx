import React from 'react'
import SiteLayout from '../../components/layout/SiteLayout'

export default function CrimeControlAct() {
  React.useEffect(() => {
    document.title = 'Crime Control Act - Our Works - THRCCCC'
  }, [])

  return (
    <SiteLayout>
      <section className="page-title-section">
        <div className="container">
          <div className="page-title-container">
            <div className="page-title-bar"></div>
            <h1>Crime Control Act</h1>
          </div>
        </div>
      </section>

      <section className="about-page-content">
        <div className="container">
          <div className="about-section">
            <h3>Overview</h3>
            <p>
              This page will outline key legal frameworks and measures related to
              crime control, policing, and public safety in India. It provides a
              concise summary of relevant acts and rights impacting citizens.
            </p>
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
