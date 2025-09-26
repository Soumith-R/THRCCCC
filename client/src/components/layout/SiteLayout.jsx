import React from 'react'
import TopBar from './TopBar'
import Header from './Header'
import Nav from './Nav'
import Footer from './Footer'
import SubFooter from './SubFooter'

export default function SiteLayout({ children }) {
  return (
    <>
      <TopBar />
      <Header />
      <Nav />
      {children}
      <Footer />
      <SubFooter />
    </>
  )
}
