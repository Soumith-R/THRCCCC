import React from 'react'
import SiteLayout from '../../components/layout/SiteLayout'

export default function PressRights() {
  React.useEffect(() => {
    document.title = 'Press rights - Our Works - THRCCCC'
  }, [])

  return (
    <SiteLayout>
      <section className="page-title-section">
        <div className="container">
          <div className="page-title-container">
            <div className="page-title-bar"></div>
            <h1>Press rights</h1>
          </div>
        </div>
      </section>

      <section className="about-page-content">
        <div className="container">
          <div className="about-section">
            <h3>Press Rights in India</h3>
            <p>
              The freedom of the press is an essential part of a democratic society.
              In India, this freedom is derived from Article 19(1)(a) of the
              Constitution (Freedom of Speech and Expression), with reasonable
              restrictions under Article 19(2).
            </p>

            <h3>Key Constitutional Rights of the Press</h3>
            <ol>
              <li><strong>Freedom of Speech and Expression (Article 19(1)(a))</strong></li>
              <li><strong>Right to Publish and Circulate Information</strong></li>
              <li><strong>Right to Criticize the Government</strong></li>
              <li><strong>Right to Conduct Investigative Journalism</strong></li>
              <li><strong>Right to Access Information (RTI Act, 2005)</strong></li>
              <li><strong>Right to Protect Sources</strong></li>
              <li><strong>Right Against Prior Restraint</strong></li>
            </ol>

            <h3>Reasonable Restrictions under Article 19(2)</h3>
            <ul>
              <li>Sovereignty and integrity of India</li>
              <li>Security of the state</li>
              <li>Public order</li>
              <li>Decency or morality</li>
              <li>Contempt of court</li>
              <li>Defamation</li>
              <li>Incitement to an offense</li>
            </ul>

            <h3>Relevant Laws Affecting Press Rights</h3>
            <ul>
              <li>Press Council of India Act, 1978</li>
              <li>Contempt of Courts Act, 1971</li>
              <li>Official Secrets Act, 1923</li>
              <li>Cable Television Networks (Regulation) Act, 1995</li>
              <li>IT Act, 2000</li>
            </ul>
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
