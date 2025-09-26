import React from 'react'
import SiteLayout from '../../components/layout/SiteLayout'

export default function RuleBook() {
  React.useEffect(() => {
    document.title = 'Rule Book - Publications - THRCCCC'
  }, [])

  return (
    <SiteLayout>
      <section className="page-title-section">
        <div className="container">
          <div className="page-title-container">
            <div className="page-title-bar"></div>
            <h1>Rule Book</h1>
          </div>
        </div>
      </section>

      <section className="publications-section">
        <div className="container">
          <ul className="report-list">
            <li className="report-item">
              <div className="report-date">23-23-2003</div>
              <p className="report-title">The right to personal security and protection from violence</p>
              <a href="#" className="report-download">Download</a>
            </li>
            <li className="report-item">
              <div className="report-date">23-23-2003</div>
              <p className="report-title">The right to personal security and protection from violence</p>
              <a href="#" className="report-download">Download</a>
            </li>
            <li className="report-item">
              <div className="report-date">23-23-2003</div>
              <p className="report-title">The right to personal security and protection from violence</p>
              <a href="#" className="report-download">Download</a>
            </li>
            <li className="report-item">
              <div className="report-date">23-23-2003</div>
              <p className="report-title">The right to personal security and protection from violence</p>
              <a href="#" className="report-download">Download</a>
            </li>
          </ul>
        </div>
      </section>
    </SiteLayout>
  )
}
