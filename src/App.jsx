import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import DoctorSearch from './components/DoctorSearch'
import AIAssistant from './components/AIAssistant'
import Dashboard from './components/Dashboard'
import Prescriptions from './components/Prescriptions'
import Pricing from './components/Pricing'
import Footer from './components/Footer'

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const renderSection = () => {
    switch(activeSection) {
      case 'home':
        return (
          <>
            <Hero setActiveSection={setActiveSection} />
            <Features />
          </>
        )
      case 'doctors':
        return <DoctorSearch />
      case 'ai-assistant':
        return <AIAssistant />
      case 'dashboard':
        return <Dashboard />
      case 'prescriptions':
        return <Prescriptions />
      case 'pricing':
        return <Pricing />
      default:
        return (
          <>
            <Hero setActiveSection={setActiveSection} />
            <Features />
          </>
        )
    }
  }

  return (
    <div className="min-h-screen">
      <Navbar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        isLoggedIn={isLoggedIn}
        setIsLoggedIn={setIsLoggedIn}
      />
      <main>
        {renderSection()}
      </main>
      <Footer setActiveSection={setActiveSection} />
    </div>
  )
}

export default App
