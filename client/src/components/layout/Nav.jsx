import React from 'react'
import { Link } from 'react-router-dom'

export default function Nav() {
  // Simple hover/click behavior matches CSS hover; minimal JS needed
  return (
    <div className="main-nav-container">
      <nav>
        <button className="mobile-menu-toggle" aria-label="Toggle menu" aria-expanded="false" aria-controls="mainNav">
          <span className="burger" aria-hidden="true"></span>
          Menu
        </button>
        <ul className="main-nav" id="mainNav">
          <li className="dropdown">
            <Link to="/about">About us+</Link>
            <ul className="dropdown-menu">
              <li><Link to="/about">Our True-selves</Link></li>
              <li><Link to="/mission">Mission and Purpose</Link></li>
              <li><Link to="/rules">Rules and Regulation</Link></li>
              <li><Link to="/whos-who">Who's who</Link></li>
            </ul>
          </li>
          <li className="dropdown">
            <a href="#">Our Works+</a>
            <ul className="dropdown-menu">
              <li><Link to="/ourWorks/human-rights">Human rights</Link></li>
              <li><Link to="/ourWorks/women-rights">Women rights</Link></li>
              <li><Link to="/ourWorks/child-rights">Child rights</Link></li>
              <li><Link to="/ourWorks/consumer-rights">Consumer Rights</Link></li>
              <li><Link to="/ourWorks/rti-act-2005">Right to Information Act 2005</Link></li>
              <li><Link to="/ourWorks/disability-rights">Disability Rights</Link></li>
              <li><Link to="/ourWorks/right-to-education">Right to Education</Link></li>
              <li><Link to="/ourWorks/advocate-rights">Advocate Rights</Link></li>
              <li><Link to="/ourWorks/doctors-rights">Doctors rights</Link></li>
              <li><Link to="/ourWorks/tribal-rights">Tribal rights</Link></li>
              <li><Link to="/ourWorks/press-rights">Press rights</Link></li>
              <li><Link to="/ourWorks/crime-control-act">Crime Control Act</Link></li>
            </ul>
          </li>
          <li className="dropdown">
            <Link to="/publications">Publications+</Link>
            <ul className="dropdown-menu">
              <li><Link to="/publications">Monthly report</Link></li>
              <li><Link to="/publications/annual-report">Annual report</Link></li>
              <li><Link to="/publications/official-notification">Official notification</Link></li>
              <li><Link to="/publications/rule-book">Rule book</Link></li>
              <li><Link to="/publications/prospectus">Prospectus</Link></li>
              <li><Link to="/publications/journal">Journal</Link></li>
              <li><Link to="/publications/books">Books</Link></li>
            </ul>
          </li>
          <li className="dropdown">
            <a href="#">Media+</a>
            <ul className="dropdown-menu">
              <li><Link to="/media/acknowledgement">Acknowledgement</Link></li>
              <li><Link to="/media/government-letter">Government letter</Link></li>
              <li><Link to="/media/officer-interaction">Officer Interaction</Link></li>
              <li><Link to="/media/action-taken-report">Action Taken report</Link></li>
              <li><Link to="/media/action-taken-letter">Action taken letter</Link></li>
              <li><Link to="/media/print-media">Print media</Link></li>
              <li><Link to="/media/web-media">Web media</Link></li>
              <li><Link to="/media/event-gallery">Event gallery</Link></li>
              <li><Link to="/media/video-gallery">Video gallery</Link></li>
              <li><Link to="/media/press-release">Press release</Link></li>
            </ul>
          </li>
          <li><a href="#">Activities+</a></li>
          <li><a href="#">Awardee</a></li>
          <li><a href="#">Our Cell/Unit</a></li>
          <li><a href="#">Teams</a></li>
          <li><a href="#">Training & Research</a></li>
          <li><a href="#">Registration+</a></li>
          <li><a href="#">Join Us</a></li>
          <li><a href="#">Donation</a></li>
          <li><a href="#">Verification</a></li>
          <li><Link to="/contact">Contact Us</Link></li>
        </ul>
      </nav>
    </div>
  )
}
