import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'

/**
 * Global application Layout component
 * Wraps page contents between the sticky Navbar and Footer
 */
const Layout = ({ children }) => {
  return (
    <div className="paper-grain min-h-screen flex flex-col bg-paper text-ink font-sans selection:bg-accent/20 selection:text-ink">
      <Navbar />
      <main className="flex-1 w-full">
        {children}
      </main>
      <Footer />
    </div>
  )
}

export default Layout
