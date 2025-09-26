import React from 'react'
import { Routes, Route } from 'react-router-dom'
// Removed LegacyFrame fallback; use a proper 404 page instead
// Native React pages
import Home from './pages/Home'
import About from './pages/About'
import Mission from './pages/Mission'
import Rules from './pages/Rules'
import WhosWho from './pages/WhosWho'
import Publications from './pages/Publications'
import Contact from './pages/Contact'
import HumanRights from './pages/OurWorks/HumanRights'
import WomenRights from './pages/OurWorks/WomenRights'
import ChildRights from './pages/OurWorks/ChildRights'
import ConsumerRights from './pages/OurWorks/ConsumerRights'
import RTIAct from './pages/OurWorks/RTIAct'
import DisabilityRights from './pages/OurWorks/DisabilityRights'
import RightToEducation from './pages/OurWorks/RightToEducation'
import AdvocateRights from './pages/OurWorks/AdvocateRights'
import DoctorsRights from './pages/OurWorks/DoctorsRights'
import TribalRights from './pages/OurWorks/TribalRights'
import PressRights from './pages/OurWorks/PressRights'
import CrimeControlAct from './pages/OurWorks/CrimeControlAct'
// Media pages
import Acknowledgement from './pages/Media/Acknowledgement'
import GovernmentLetter from './pages/Media/GovernmentLetter'
import OfficerInteraction from './pages/Media/OfficerInteraction'
import ActionTakenReport from './pages/Media/ActionTakenReport'
import ActionTakenLetter from './pages/Media/ActionTakenLetter'
import PrintMedia from './pages/Media/PrintMedia'
import WebMedia from './pages/Media/WebMedia'
import EventGallery from './pages/Media/EventGallery'
import VideoGallery from './pages/Media/VideoGallery'
import PressRelease from './pages/Media/PressRelease'
import NotFound from './pages/NotFound'
// Publications subpages (native)
import AnnualReport from './pages/Publications/AnnualReport'
import OfficialNotification from './pages/Publications/OfficialNotification'
import RuleBook from './pages/Publications/RuleBook'
import Prospectus from './pages/Publications/Prospectus'
import Journal from './pages/Publications/Journal'
import Books from './pages/Publications/Books'

// We import the original CSS from backend via link in index.html? Instead, inject a <link> dynamically.
// Legacy script removed; all behaviors are handled in React.

function App() {
  // Inject original stylesheet once to match exact design
  React.useEffect(() => {
    const id = 'legacy-style-link'
    if (!document.getElementById(id)) {
      const link = document.createElement('link')
      link.id = id
      link.rel = 'stylesheet'
      link.href = '/css/style.css'
      document.head.appendChild(link)
    }
  }, [])

  return (
    <Routes>
  {/* Native pages */}
  <Route path="/" element={<Home />} />
  <Route path="/about" element={<About />} />
  <Route path="/mission" element={<Mission />} />
  <Route path="/rules" element={<Rules />} />
  <Route path="/whos-who" element={<WhosWho />} />
  <Route path="/contact" element={<Contact />} />
  <Route path="/publications" element={<Publications />} />
  <Route path="/ourWorks/human-rights" element={<HumanRights />} />
  <Route path="/ourWorks/women-rights" element={<WomenRights />} />
  <Route path="/ourWorks/child-rights" element={<ChildRights />} />
  <Route path="/ourWorks/consumer-rights" element={<ConsumerRights />} />
  <Route path="/ourWorks/rti-act-2005" element={<RTIAct />} />
  <Route path="/ourWorks/disability-rights" element={<DisabilityRights />} />
  <Route path="/ourWorks/right-to-education" element={<RightToEducation />} />
  <Route path="/ourWorks/advocate-rights" element={<AdvocateRights />} />
  <Route path="/ourWorks/doctors-rights" element={<DoctorsRights />} />
  <Route path="/ourWorks/tribal-rights" element={<TribalRights />} />
  <Route path="/ourWorks/press-rights" element={<PressRights />} />
  <Route path="/ourWorks/crime-control-act" element={<CrimeControlAct />} />

  {/* Publications (native) */}
  <Route path="/publications/annual-report" element={<AnnualReport />} />
  <Route path="/publications/official-notification" element={<OfficialNotification />} />
  <Route path="/publications/rule-book" element={<RuleBook />} />
  <Route path="/publications/prospectus" element={<Prospectus />} />
  <Route path="/publications/journal" element={<Journal />} />
  <Route path="/publications/books" element={<Books />} />
  {/* Media (native) */}
  <Route path="/media/acknowledgement" element={<Acknowledgement />} />
  <Route path="/media/government-letter" element={<GovernmentLetter />} />
  <Route path="/media/officer-interaction" element={<OfficerInteraction />} />
  <Route path="/media/action-taken-report" element={<ActionTakenReport />} />
  <Route path="/media/action-taken-letter" element={<ActionTakenLetter />} />
  <Route path="/media/print-media" element={<PrintMedia />} />
  <Route path="/media/web-media" element={<WebMedia />} />
  <Route path="/media/event-gallery" element={<EventGallery />} />
  <Route path="/media/video-gallery" element={<VideoGallery />} />
  <Route path="/media/press-release" element={<PressRelease />} />

  

  {/* 404 */}
  <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default App
