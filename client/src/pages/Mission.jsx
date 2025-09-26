import React from 'react'
import SiteLayout from '../components/layout/SiteLayout'

export default function Mission() {
  React.useEffect(() => { document.title = 'Mission & Purpose - THRCCCC' }, [])
  return (
    <SiteLayout>
      <section className="page-title-section">
        <div className="container">
          <div className="page-title-container">
            <div className="page-title-bar"></div>
            <h1>Mission and Purpose</h1>
          </div>
        </div>
      </section>
      <section className="about-page-content">
        <div className="container">
          <p>The <strong>Telangana Human Rights Anti-Corruption and Crime Control Council (THRCCCC)</strong> is committed to protecting human rights, ensuring justice, fighting corruption, controlling crime, and building a safe, fair, and harmonious society.</p>
          <ol>
            <li>Work according to the Human Rights Protection Act, 1993 for the promotion and protection of human rights.</li>
            <li>Follow the Universal Declaration of Human Rights (1948) adopted by the United Nations.</li>
            <li>Protect fundamental rights given by the Indian Constitution, including equality, freedom, education, culture, and constitutional remedies.</li>
            <li>Build and operate educational institutions for human rights awareness.</li>
            <li>Organize camps, seminars, workshops, and conferences to educate citizens about their rights.</li>
            <li>Cooperate with NGOs and educational institutions working for human rights.</li>
            <li>Safeguard women's rights and ensure women's safety in colleges, workplaces, and public spaces.</li>
            <li>Prevent violence, harassment, and discrimination against women.</li>
            <li>Organize awareness programs to educate women about their rights.</li>
            <li>Work with National and State Commissions for Women to provide justice to victims.</li>
            <li>Protect child rights under the Child Rights Protection Act.</li>
            <li>Prevent child marriage, child violence, child labour, and child trafficking.</li>
            <li>Promote education for all children, especially orphans.</li>
            <li>Operate Child Improvement Centres and support shelters for vulnerable children.</li>
            <li>Empower youth through leadership, skill development, and education programs.</li>
            <li>Prevent and eradicate drug and narcotics abuse (including ganja, meth, and other illegal substances).</li>
            <li>Run awareness, prevention, and rehabilitation programs for youth involved in drugs.</li>
            <li>Encourage youth participation in nation-building and community service.</li>
            <li>Work with Central, State, and local governments for crime control and human rights protection.</li>
            <li>Assist police in maintaining peace, harmony, and goodwill in communities.</li>
            <li>Provide justice to victims through NHRC, SHRC, NCW, SCPCR, courts, and other bodies.</li>
            <li>File petitions in court for human rights violation cases.</li>
            <li>Monitor and prevent cybercrime, human trafficking, bonded labour, and other crimes.</li>
            <li>Promote corruption-free governance in partnership with government agencies.</li>
            <li>Use the Right to Information (RTI) Act to expose corruption.</li>
            <li>Take legal action against those involved in corrupt practices.</li>
            <li>Educate citizens about their rights to demand transparency.</li>
            <li>Set up Old Age Homes, Health Centres, Nari Shakti Kendras, and Hospitals.</li>
            <li>Organize medical camps, blood donation camps, and eye check-up camps.</li>
            <li>Conduct awareness drives against dowry, caste discrimination, and communal hatred.</li>
            <li>Honour individuals and organizations contributing to society.</li>
            <li>Assist citizens in submitting complaints to authorities and ensure proper resolution.</li>
            <li>Work with government departments, commissions, and NGOs to implement social and legal reforms.</li>
            <li>Support awareness and publicity for government welfare schemes.</li>
            <li>Assist in public grievance redressal, crime investigation, and security services.</li>
            <li>Help the administration prevent misuse of government positions and resources.</li>
          </ol>
        </div>
      </section>
    </SiteLayout>
  )
}
