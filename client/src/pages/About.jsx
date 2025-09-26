import React from 'react'
import SiteLayout from '../components/layout/SiteLayout'

export default function About() {
  React.useEffect(() => { document.title = 'About Us - THRCCCC' }, [])
  return (
    <SiteLayout>
      <section className="page-title-section">
        <div className="container">
          <div className="page-title-container">
            <div className="page-title-bar"></div>
            <h1>Our True-selves</h1>
          </div>
        </div>
      </section>
      <section className="about-page-content">
        <div className="container">
          <div className="about-section">
            <h2>Organization</h2>
            <p>The Telangana Human Rights Anti-Corruption and Crime Control Council (THRCCCC) was started in August 2025 to work for the protection of human rights, to fight against corruption, and to reduce crime in society. Our aim is to make sure every person is treated with respect and fairness, to promote peace and harmony, and to create a transparent system free from corruption. We also focus on spreading awareness, giving education on rights, and encouraging friendship and cooperation between people at the state, national, and international levels.</p>
            <p>THRCCCC is a non-government, non-profit organisation registered under the Indian Trusts Act, 1882. We are connected with NITI Aayog. We work every day to protect people's rights, stop corruption, and control crime so that Telangana can be a safe, fair, and peaceful place for everyone.</p>
          </div>
          <div className="section-divider">
            <h2>Securing Human Rights under</h2>
          </div>
          <div className="human-rights-section">
            <ul>
              <li><strong>Human Rights Protection Act, 1993</strong> – We follow and promote this law to safeguard the rights of every citizen.</li>
              <li><strong>Universal Declaration of Human Rights (1948)</strong> – Adopted by the United Nations, we support and work towards its principles.</li>
              <li>Protect <strong>human rights</strong> at both individual and community levels.</li>
              <li>Safeguard <strong>women's rights</strong> with a strong focus on <strong>women's safety</strong>, equality, and protection from all forms of violence.</li>
              <li>Ensure the protection of <strong>children's rights</strong> and promote education for all.</li>
              <li>Promote <strong>environmental protection</strong> as a human right, ensuring clean air, water, and a healthy ecosystem for all.</li>
              <li><strong>Empower youth</strong> by creating opportunities for leadership, skill development, and active participation in nation-building, while addressing the challenges of <strong>drug abuse and narcotics</strong> through awareness, prevention, and rehabilitation programs.</li>
              <li>Support and develop <strong>rehabilitation centres</strong> for vulnerable groups, victims of abuse, those affected by crime or addiction, and youth involved in drugs or narcotics.</li>
              <li>Provide care, protection, and education for <strong>orphans</strong>, ensuring their rights and future security.</li>
              <li>Prevent <strong>criminal activities</strong> across the country.</li>
              <li>Assist <strong>administrative bodies</strong> in maintaining peace, harmony, and unity among communities.</li>
            </ul>
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
