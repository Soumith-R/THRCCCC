import React from 'react'
import SiteLayout from '../components/layout/SiteLayout'

export default function Contact() {
  React.useEffect(() => { document.title = 'Contact Us - THRCCCC' }, [])
  return (
    <SiteLayout>
      <section className="page-title-section">
        <div className="container">
          <div className="page-title-container">
            <div className="page-title-bar"></div>
            <h1>Contact Us</h1>
          </div>
        </div>
      </section>
      <section className="contact-page-content">
        <div className="container">
          <div className="head-office-section">
            <h2>Head Office</h2>
            <p>NATIONAL HUMAN RIGHTS AND CRIME CONTROL BUREAU Plot.No- 218, Second Floor, Malik Plaza,Block -A ,Pocket -2 ,Sector ,17 ,Dwarka ,New Delhi -110078</p>
            <p>nhrccb@gmail.com, headoffice@nhrccb.org</p>
          </div>
          <div className="info-paragraph">
            <p>THRCCCC is a non-government, non-profit organisation registered under the Indian Trusts Act, 1882. We are connected with NITI Aayog. We work every day to protect people's rights, stop corruption, and control crime so that Telangana can be a safe, fair, and peaceful place for everyone.</p>
          </div>
          <div className="section-divider"><h2>Securing Human Rights under</h2></div>
          <div className="data-table-section">
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr><th>#</th><th>Name</th><th>Province</th><th>Country</th><th></th></tr>
                </thead>
                <tbody>
                  {[
                    ['1','Aceh Besar','Aceh','ID'],
                    ['2','Central Jakarta','Jakarta Capitol','ID'],
                    ['3','Aceh Besar','Aceh','ID'],
                    ['4','Central Jakarta','Jakarta Capitol','ID'],
                    ['5','Aceh Besar','Aceh','ID'],
                    ['6','Central Jakarta','Jakarta Capitol','ID'],
                    ['7','Aceh Besar','Aceh','ID'],
                    ['8','Central Jakarta','Jakarta Capitol','ID'],
                    ['9','Aceh Besar','Aceh','ID'],
                    ['10','Central Jakarta','Jakarta Capitol','ID'],
                  ].map((r) => (
                    <tr key={r[0]}>
                      <td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td>
                      <td>
                        <button className="action-btn view-btn"><i className="fa-solid fa-eye"></i></button>
                        <button className="action-btn edit-btn"><i className="fa-solid fa-pencil"></i></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
