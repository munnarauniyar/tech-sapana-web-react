import { useEffect } from 'react'
import { HomeHeader } from '../components/Header'
import { HomeFooter } from '../components/Footer'
import IntroOverlay from '../components/IntroOverlay'
import HeroSection from '../components/HeroSection'
import AboutIntroSection from '../components/AboutIntroSection'
import RecentWorkSection from '../components/RecentWorkSection'
import ServicesSection from '../components/ServicesSection'
import GlobalDeliverySection from '../components/GlobalDeliverySection'
import FaqSection from '../components/FaqSection'
import ScopingSection from '../components/ScopingSection'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function HomePage() {
  useScrollReveal()

  useEffect(() => {
    document.title = 'TechSapana — Turning Dreams Into Digital Reality'
  }, [])

  return (
    <div className="home-page">
      <IntroOverlay />

      <div className="min-h-screen flex flex-col relative overflow-x-clip">
        <HomeHeader />

        <main className="flex-1">
          <HeroSection />

          {/* BELOW-HERO CURTAIN: Slides up over the sticky hero when scrolled */}
          <div id="below-hero-content" className="relative z-20 bg-surface shadow-2xl">
            <AboutIntroSection />
            <RecentWorkSection />
            <ServicesSection />
            <GlobalDeliverySection />
            <FaqSection />
            <ScopingSection />
          </div>
        </main>

        <HomeFooter />
      </div>
    </div>
  )
}
