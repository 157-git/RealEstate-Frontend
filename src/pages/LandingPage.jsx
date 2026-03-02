import Navbar from '../components/layout/Navbar.jsx'
import Footer from '../components/layout/Footer.jsx'
import Hero from '../components/landing/Hero.jsx'
import HowItWorks from '../components/landing/HowItWorks.jsx'
import Localities from '../components/landing/Localities.jsx'
import AgentCTA from '../components/landing/AgentCTA.jsx'

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <Localities />
        <AgentCTA />
      </main>
      <Footer />
    </>
  )
}
