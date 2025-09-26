import React from 'react'
import SiteLayout from '../../components/layout/SiteLayout'

export default function RightToEducation() {
  React.useEffect(() => {
    document.title = 'Right to Education - Our Works - THRCCCC'
  }, [])

  return (
    <SiteLayout>
      <section className="page-title-section">
        <div className="container">
          <div className="page-title-container">
            <div className="page-title-bar"></div>
            <h1>Right to Education</h1>
          </div>
        </div>
      </section>

      <section className="about-page-content">
        <div className="container">
          <div className="about-section">
            <h3>Right to Education in India</h3>
            <p>
              The Right to Education (RTE) is a fundamental right guaranteed by the
              Constitution of India under Article 21A, which was added through the
              86th Constitutional Amendment Act, 2002. This right ensures that
              every child between the ages of 6 and 14 years has access to free and
              compulsory education.
            </p>
            <p>
              To implement this constitutional provision, the Right of Children to
              Free and Compulsory Education Act, 2009 – commonly known as the RTE
              Act, 2009 – came into force on 1 April 2010.
            </p>

            <h3>Key Provisions of the RTE Act, 2009</h3>
            <ol>
              <li>
                <strong>Free and Compulsory Education</strong> – No child between 6
                and 14 years shall have to pay any fees or charges to receive
                elementary education.
              </li>
              <li>
                <strong>Neighbourhood Schools</strong> – Every child must be
                provided a school within a reasonable distance from their home.
              </li>
              <li>
                <strong>Quality Standards</strong> – Schools must meet specific
                infrastructure and teacher-student ratio standards.
              </li>
              <li>
                <strong>Reservation for Disadvantaged Groups</strong> – 25%
                reservation in private unaided schools for children from
                economically weaker sections and disadvantaged groups.
              </li>
              <li>
                <strong>No Discrimination or Harassment</strong> – Children cannot
                be discriminated against based on caste, gender, religion,
                disability, or economic background.
              </li>
              <li>
                <strong>No Detention and No Expulsion</strong> – No child can be
                held back or expelled until the completion of elementary education.
              </li>
              <li>
                <strong>Special Training</strong> – Out-of-school children must be
                provided special training to bring them at par with their
                age-appropriate class.
              </li>
            </ol>

            <h3>Constitutional Importance</h3>
            <p>
              The inclusion of Article 21A reflects India’s commitment to the
              principle that education is the foundation of democracy, equality,
              and empowerment. The RTE Act not only ensures access to education
              but also focuses on equity, quality, and inclusiveness, aiming to
              bridge social and economic gaps.
            </p>
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
