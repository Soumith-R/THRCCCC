import React from 'react'
import SiteLayout from '../components/layout/SiteLayout'

export default function Rules() {
  React.useEffect(() => { document.title = 'Rules and Regulations - THRCCCC' }, [])
  return (
    <SiteLayout>
      <section className="page-title-section">
        <div className="container">
          <div className="page-title-container">
            <div className="page-title-bar"></div>
            <h1>Rules and Regulations</h1>
          </div>
        </div>
      </section>
      <section className="about-page-content">
        <div className="container">
          <div className="about-section">
            <p><strong>Telangana Human Rights Anti-Corruption and Crime Control Council</strong> is established under the Indian Trusts Act - 1882. The Indian Trusts Act, 1882, Government of India.</p>
            <p>The organization follows the rules and regulation of Indian Trust Act-1882, Government of India.</p>
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
