import React from 'react'
import SiteLayout from '../../components/layout/SiteLayout'

export default function DoctorsRights() {
  React.useEffect(() => {
    document.title = 'Doctors rights - Our Works - THRCCCC'
  }, [])

  return (
    <SiteLayout>
      <section className="page-title-section">
        <div className="container">
          <div className="page-title-container">
            <div className="page-title-bar"></div>
            <h1>Doctors rights</h1>
          </div>
        </div>
      </section>

      <section className="about-page-content">
        <div className="container">
          <div className="about-section">
            <h3>Rights of Doctors in India</h3>
            <p>
              Doctors in India play a vital role in protecting public health and
              saving lives. To ensure they can perform their duties without fear or
              interference, they are granted certain legal and constitutional
              rights. These rights are derived from fundamental freedoms under the
              Indian Constitution, as well as from various laws, medical ethics
              codes, and professional regulations.
            </p>

            <h3>Key Rights of Doctors</h3>
            <ol>
              <li>
                <strong>Right to Practice Profession (Article 19(1)(g) of the
                  Constitution)</strong>
                <br />
                Every doctor has the constitutional right to practice their
                profession anywhere in India, subject to compliance with the Indian
                Medical Council Act, 1956 (now replaced by the National Medical
                Commission Act, 2019) and the rules of the National Medical
                Commission (NMC).
              </li>
              <li>
                <strong>Right to Life and Safety (Article 21 of the
                  Constitution)</strong>
                <br />
                Doctors have the right to work in a safe environment free from
                violence, threats, or harassment. Many states have enacted Medical
                Protection Acts to protect doctors and healthcare institutions from
                attacks by patients or their relatives.
              </li>
              <li>
                <strong>Right to Professional Autonomy</strong>
                <br />
                Doctors have the right to make independent medical decisions based
                on their knowledge, ethics, and the patient’s best interests,
                without undue interference.
              </li>
              <li>
                <strong>Right to Fees for Services</strong>
                <br />
                Doctors have the right to charge reasonable fees for their
                professional services, as agreed upon with the patient, while
                following ethical guidelines.
              </li>
              <li>
                <strong>Right to Refuse Treatment (in Certain Situations)</strong>
                <br />
                Except in emergencies, a doctor has the right to refuse treatment
                if:
                <ul>
                  <li>The patient does not follow medical advice.</li>
                  <li>The doctor’s safety is at risk.</li>
                  <li>The treatment goes against medical ethics.</li>
                </ul>
              </li>
              <li>
                <strong>Right to Protection of Reputation (Article 21)</strong>
                <br />
                Doctors have the right to protect their professional reputation
                from false accusations, defamation, or malicious complaints.
              </li>
              <li>
                <strong>Right to Confidentiality</strong>
                <br />
                As per medical ethics and Section 23 of the Indian Evidence Act,
                1872, doctors have the right (and duty) to maintain the
                confidentiality of patient information, unless disclosure is
                required by law.
              </li>
              <li>
                <strong>Right to Legal Protection</strong>
                <br />
                Doctors are protected under various provisions of the Indian Penal
                Code (IPC) and state laws from frivolous criminal prosecution for
                acts done in good faith during the course of treatment.
              </li>
              <li>
                <strong>Right to Work Without Discrimination</strong>
                <br />
                Under Article 14 and Article 15 of the Constitution, doctors have
                the right to equal treatment and non-discrimination in employment,
                promotions, and professional opportunities.
              </li>
            </ol>

            <h3>Constitutional and Legal Support</h3>
            <p>The rights of doctors are backed by:</p>
            <ul>
              <li>Article 19(1)(g) – Freedom to practice any profession.</li>
              <li>
                Article 21 – Right to life and personal liberty, ensuring safety
                and dignity.
              </li>
              <li>
                National Medical Commission Act, 2019 – Regulates medical
                education, ethics, and registration.
              </li>
              <li>
                Medical Protection Acts in various states – Provide legal
                safeguards against violence in healthcare.
              </li>
              <li>
                Indian Penal Code – Provides remedies for assault, criminal
                intimidation, and defamation.
              </li>
            </ul>
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
