import React from 'react'
import SiteLayout from '../../components/layout/SiteLayout'

export default function ConsumerRights() {
  React.useEffect(() => { document.title = 'Consumer Rights - Our Works - THRCCCC' }, [])
  return (
    <SiteLayout>
      <section className="page-title-section"><div className="container"><div className="page-title-container"><div className="page-title-bar"></div><h1>Consumer Rights</h1></div></div></section>
      <section className="about-page-content"><div className="container"><div className="about-section">
        <h3>Consumer Rights</h3>
        <ol>
          <li><strong>Right to Safety</strong><br/>Consumers have the right to be protected from goods and services that may be harmful to life or property. Products and services should be safe for long-term use. Check for quality and certifications like ISI or AGMARK.</li>
          <li><strong>Right to be Informed</strong><br/>Consumers must receive complete and accurate information about quality, quantity, purity, price, and standards to make responsible decisions.</li>
          <li><strong>Right to Choose</strong><br/>Consumers can select from a range of goods and services at competitive prices and are entitled to satisfactory quality and fair pricing.</li>
          <li><strong>Right to be Heard</strong><br/>Consumers' interests must be represented in relevant forums; forming independent consumer groups strengthens this right.</li>
          <li><strong>Right to Seek Redressal</strong><br/>Consumers have the right to fair compensation and settlement against unfair trade practices; organizations can help pursue grievances.</li>
          <li><strong>Right to Consumer Education</strong><br/>Consumers should be aware of their rights and responsibilities, especially in areas prone to exploitation.</li>
        </ol>
      </div></div></section>
    </SiteLayout>
  )
}
