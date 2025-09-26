import React from 'react'
import SiteLayout from '../../components/layout/SiteLayout'

export default function RTIAct() {
  React.useEffect(() => { document.title = 'Right to Information Act 2005 - Our Works - THRCCCC' }, [])
  return (
    <SiteLayout>
      <section className="page-title-section"><div className="container"><div className="page-title-container"><div className="page-title-bar"></div><h1>Right to Information Act 2005</h1></div></div></section>
      <section className="about-page-content"><div className="container"><div className="about-section">
        <h3>About the Right to Information (RTI)</h3>
        <p>
          The Right to Information Act, 2005 guarantees citizens the legal right to request and receive information from government bodies in a timely manner. It promotes transparency, accountability, and good governance in India.
        </p>
        <p>
          The Act, introduced by the Department of Personnel and Training, established the RTI Portal Gateway to:
        </p>
        <ul>
          <li>Search details of Public Information Officers (PIOs) and First Appellate Authorities.</li>
          <li>Access RTI-related information and disclosures from public authorities at central and state levels.</li>
        </ul>

        <h3>Our Work in the Field of RTI</h3>
        <p>The Telangana Human Rights Anti-Corruption and Crime Control Council (THRCCCC) is committed to:</p>
        <ol>
          <li>Promoting awareness of the RTI Act among the public.</li>
          <li>Bringing RTI activists together to work in a united and coordinated manner.</li>
          <li>Acting as a central body for supporting RTI activists and initiatives.</li>
          <li>Training and guiding RTI activists to use the law effectively.</li>
          <li>Ensuring the security and protection of RTI activists.</li>
          <li>Monitoring the implementation and usage of the RTI Act.</li>
          <li>Advocating for improvements in RTI legal provisions to make them more effective.</li>
          <li>Making RTI a mass movement by encouraging citizens to demand transparency.</li>
          <li>Organizing seminars, workshops, public meetings, and campaigns related to RTI.</li>
          <li>Publishing awareness materials on RTI rights and usage.</li>
          <li>Recognizing and awarding outstanding RTI activists for their contributions.</li>
        </ol>

        <h3>Summary of the RTI Act, 2005</h3>
        <p>The RTI Act provides a framework for citizens to access information under the control of public authorities. It aims to:</p>
        <ul>
          <li>Promote transparency and accountability in public authorities.</li>
          <li>Establish Central and State Information Commissions.</li>
          <li>Ensure an informed citizenry to strengthen democracy.</li>
          <li>Act as a tool to fight corruption and hold governments accountable.</li>
          <li>Balance transparency with the need to protect sensitive information and efficient governance.</li>
        </ul>
        <p>
          In short, the RTI Act empowers citizens to seek information, question decisions, and demand accountability, making it a key tool for a transparent and corruption-free democracy.
        </p>
      </div></div></section>
    </SiteLayout>
  )
}
