import React from 'react'
import SiteLayout from '../components/layout/SiteLayout'

export default function Home() {
  React.useEffect(() => { document.title = 'THRCCCC - Telangana Human Rights Anti-Corruption and Crime Control Council' }, [])
  return (
    <SiteLayout>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-slider">
          <div className="slide active" style={{ backgroundImage: "url('/images/home 1.png')" }} />
        </div>
        <div className="hero-caption">
          <p>Title of the image in a single Line</p>
        </div>
        <div className="slider-dots" />
      </section>

      {/* About + Latest Update */}
      <section className="about-section">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2 className="section-title">About THRCCCC</h2>
              <p>The Telangana Human Rights Anti-Corruption and Crime Control Council (THRCCCC) is a legally registered non-profit organization formed under the provisions of the Indian Trusts Act, 1882. The organization is recognized and certified by NITI Aayog, MSME (Udyam Registration), DARPAN (NGO Partnership System, NITI Aayog), and is also an ISO 9001:2015 certified body, ensuring quality standards in governance and operations.</p>
              <p>The Council actively engages in awareness programs, advocacy, and legal support to empower youth, women, and marginalized communities, while working in collaboration with government authorities, law enforcement, and civil society. With a foundation rooted in legality, recognition through national certifications, and commitment to constitutional values, THRCCCC stands as a credible and transparent institution dedicated to building a corruption-free, just, and rights-protected Telangana.</p>
            </div>
            <div className="latest-update">
              <h2 className="section-title">Latest Update</h2>
              <div className="update-box" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <i className="fas fa-bullhorn"></i>
              <p>5000+</p>
              <span>Awareness Confer.</span>
            </div>
            <div className="stat-item">
              <i className="fas fa-hands-helping"></i>
              <p>5000+</p>
              <span>Volunteers</span>
            </div>
            <div className="stat-item">
              <i className="fas fa-users"></i>
              <p>5000+</p>
              <span>Officers</span>
            </div>
            <div className="stat-item">
              <i className="fas fa-user-plus"></i>
              <p>5000+</p>
              <span>Members</span>
            </div>
            <div className="stat-item">
              <i className="fas fa-gavel"></i>
              <p>5000+</p>
              <span>Cases Solved</span>
            </div>
          </div>
        </div>
      </section>

      {/* Media */}
      <section className="media-section">
        <div className="container">
          <div className="media-grid">
            <div className="media-item"><h3 className="media-title">Acknowledgement</h3><div className="media-box" /></div>
            <div className="media-item"><h3 className="media-title">Letters</h3><div className="media-box" /></div>
            <div className="media-item"><h3 className="media-title">Monthly Report</h3><div className="media-box" /></div>
          </div>
        </div>
      </section>

      {/* News & Events */}
      <section className="news-events-section">
        <div className="container">
          <h2 className="section-title">News and Events</h2>
          <div className="media-grid">
            <div className="media-item"><h3 className="media-title">Photo gallery</h3><div className="media-box" /></div>
            <div className="media-item"><h3 className="media-title">video gallery</h3><div className="media-box" /></div>
            <div className="media-item"><h3 className="media-title">news reports</h3><div className="media-box" /></div>
          </div>
        </div>
      </section>

      {/* Affiliations */}
      <section className="affiliations-section">
        <div className="container">
          <h2 className="section-title">Our Recognizations & Affiliations</h2>
          <div className="logos-container">
            <img src="/images/niti aayog 1.png" alt="NITI Aayog" />
            <img src="/images/iso 1.png" alt="ISO Certified" />
            <img src="/images/msme 1.png" alt="MSME" />
            <img src="/images/government-of-india 1.png" alt="Government of India" />
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="partners-section">
        <div className="container">
          <h2 className="section-title">Our Proud Partners</h2>
          <div className="logos-container">
            <img src="/images/mck 1.png" alt="MCK Foundation" />
            <img src="/images/ihrcdpo.png" alt="International Human Rights Commission" />
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
