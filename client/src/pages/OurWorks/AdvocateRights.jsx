import React from 'react'
import SiteLayout from '../../components/layout/SiteLayout'

export default function AdvocateRights() {
  React.useEffect(() => {
    document.title = 'Advocate Rights - Our Works - THRCCCC'
  }, [])

  return (
    <SiteLayout>
      <section className="page-title-section">
        <div className="container">
          <div className="page-title-container">
            <div className="page-title-bar"></div>
            <h1>Advocate Rights</h1>
          </div>
        </div>
      </section>

      <section className="about-page-content">
        <div className="container">
          <div className="about-section">
            <h3>Rights of Advocates in India</h3>
            <p>
              Advocates in India are governed by the Advocates Act, 1961 and enjoy
              certain legal rights that enable them to perform their professional
              duties effectively while upholding justice. These rights are also in
              line with the principles of the Indian Constitution, ensuring that
              advocates can work freely, independently, and without fear.
            </p>

            <h3>Key Rights of Advocates</h3>
            <ol>
              <li>
                <strong>Right to Practice (Section 30, Advocates Act, 1961)</strong>
                <ul>
                  <li>
                    Every advocate whose name is entered in the State roll is
                    entitled to practice in all courts, before any tribunal, or any
                    person legally authorized to take evidence throughout India.
                  </li>
                  <li>
                    This right is subject to the rules framed by the Bar Council of
                    India (BCI).
                  </li>
                </ul>
              </li>
              <li>
                <strong>Right to Freedom of Speech and Expression (Article 19(1)(a)
                  of the Constitution)</strong>
                <ul>
                  <li>
                    Advocates have the right to freely argue cases and express
                    legal opinions in courts, subject to professional ethics and
                    court decorum.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Right to Enter Any Court</strong>
                <ul>
                  <li>
                    An advocate has the right to enter any court in India,
                    including the Supreme Court and High Courts, for the purpose of
                    representing a client, subject to court rules.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Right to Meet Clients Freely</strong>
                <ul>
                  <li>
                    Advocates have the right to meet and consult their clients in
                    prison or any place where they are confined, to ensure proper
                    legal representation.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Right to Refuse a Case</strong>
                <ul>
                  <li>
                    An advocate has the right to refuse to accept a case if it
                    conflicts with their principles, professional ethics, or if
                    there is a reasonable cause.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Right to Protection Under Law</strong>
                <ul>
                  <li>
                    Under various state-specific Advocates Protection Acts and
                    provisions of criminal law, an advocate is protected from
                    violence, intimidation, or obstruction while performing their
                    duties.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Right to Professional Privilege</strong>
                <ul>
                  <li>
                    Communication between an advocate and their client is protected
                    under Sections 126 to 129 of the Indian Evidence Act, 1872.
                  </li>
                  <li>
                    This ensures confidentiality of client information unless
                    expressly waived by the client.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Right to Fees</strong>
                <ul>
                  <li>
                    Advocates are entitled to charge reasonable professional fees
                    for the services rendered, as agreed with the client.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Right to be Enrolled with a Bar Council</strong>
                <ul>
                  <li>
                    To practice in any court, an advocate must be enrolled with a
                    State Bar Council and be eligible to appear for the All India
                    Bar Examination (AIBE) conducted by the Bar Council of India.
                  </li>
                </ul>
              </li>
            </ol>

            <h3>Constitutional Link</h3>
            <p>
              The rights of advocates are rooted in the constitutional principles
              of justice (Preamble), right to equality (Article 14), and freedom
              of profession (Article 19(1)(g)), ensuring that the legal profession
              remains independent, dignified, and essential to the functioning of a
              democratic society.
            </p>
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
