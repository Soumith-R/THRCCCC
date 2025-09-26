import React from 'react'
import SiteLayout from '../components/layout/SiteLayout'

export default function WhosWho() {
  React.useEffect(() => { document.title = "Who's who - THRCCCC" }, [])
  return (
    <SiteLayout>
      <section className="page-title-section">
        <div className="container">
          <div className="page-title-container">
            <div className="page-title-bar"></div>
            <h1>Who's who</h1>
          </div>
        </div>
      </section>
      <section className="about-page-content">
        <div className="container">
          <div className="about-section">{/* Intentionally blank for future content */}</div>
        </div>
      </section>
    </SiteLayout>
  )
}
