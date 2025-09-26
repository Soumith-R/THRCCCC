import React from 'react'
import SiteLayout from '../../components/layout/SiteLayout'

export default function TribalRights() {
  React.useEffect(() => {
    document.title = 'Tribal rights - Our Works - THRCCCC'
  }, [])

  return (
    <SiteLayout>
      <section className="page-title-section">
        <div className="container">
          <div className="page-title-container">
            <div className="page-title-bar"></div>
            <h1>Tribal rights</h1>
          </div>
        </div>
      </section>

      <section className="about-page-content">
        <div className="container">
          <div className="about-section">
            <h3>Tribal Rights in India</h3>
            <p>
              Indian law provides special safeguards to protect the rights, culture,
              and development of tribal communities, officially known as Scheduled
              Tribes (STs). These rights aim to ensure equality, dignity, social
              justice, and protection from exploitation, while also promoting their
              social, economic, and cultural advancement.
            </p>

            <h3>Key Constitutional Provisions for Tribal Rights</h3>
            <ol>
              <li>
                <strong>Right to Equality (Articles 14, 15, 16)</strong>
                <ul>
                  <li>Equality before the law and equal protection of laws.</li>
                  <li>
                    Prohibition of discrimination on grounds of religion, race,
                    caste, sex, or place of birth.
                  </li>
                  <li>
                    Provision for reservation in education and government jobs for
                    Scheduled Tribes.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Special Provisions (Article 15(4) and 16(4))</strong>
                <ul>
                  <li>
                    Allows the State to make special provisions for the advancement
                    of Scheduled Tribes in education and other fields.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Safeguards for Scheduled Tribes (Article 330, 332, 243D)</strong>
                <ul>
                  <li>
                    Reservation of seats for Scheduled Tribes in the Lok Sabha
                    (Parliament) and State Legislative Assemblies.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Educational and Economic Interests (Article 46)</strong>
                <ul>
                  <li>
                    Directs the State to promote the educational and economic
                    interests of Scheduled Tribes and protect them from social
                    injustice and exploitation.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Fifth and Sixth Schedules</strong>
                <ul>
                  <li>
                    Provides special governance arrangements for Scheduled Areas,
                    including:
                    <ul>
                      <li>Tribal Advisory Councils.</li>
                      <li>Protection of tribal land and resources.</li>
                      <li>Restriction of transfer of tribal land to non-tribals.</li>
                    </ul>
                  </li>
                </ul>
              </li>
              <li>
                <strong>Autonomy for Tribal Areas (Article 244)</strong>
                <ul>
                  <li>
                    Create autonomy to tribal areas in Assam, Meghalaya, Tripura,
                    and Mizoram through Autonomous District Councils to preserve
                    tribal culture, laws, and governance.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Administration of Tribal Areas (Article 244A)</strong>
                <ul>
                  <li>
                    Deals with the administration of Scheduled Areas and Tribal
                    Areas under the Fifth and Sixth Schedules.
                  </li>
                </ul>
              </li>
              <li>
                <strong>National Commission for Scheduled Tribes (Article 338A)</strong>
                <ul>
                  <li>
                    Established to safeguard the rights of STs, investigate
                    violations, and recommend measures for their welfare and
                    development.
                  </li>
                </ul>
              </li>
            </ol>

            <h3>Important Tribal Rights under Laws</h3>
            <ul>
              <li>
                <strong>The Scheduled Tribes and Other Traditional Forest Dwellers
                  (Recognition of Forest Rights) Act, 2006</strong> – Recognizes the rights of STs over forest land for habitation, cultivation, and livelihood.
              </li>
              <li>
                <strong>The Panchayats (Extension to Scheduled Areas) Act, 1996
                  (PESA)</strong> – Empowers Gram Sabhas in Scheduled Areas to manage natural resources and approve development plans.
              </li>
              <li>
                <strong>The SC and ST (Prevention of Atrocities) Act, 1989</strong> – Provides penalties for atrocities and discrimination against STs.
              </li>
            </ul>

            <h3>Significance</h3>
            <p>The framework ensures:</p>
            <ul>
              <li>Access to education, healthcare, and livelihood opportunities.</li>
              <li>Preservation of cultural identity and heritage.</li>
              <li>Representation in governance and decision-making bodies.</li>
            </ul>
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
