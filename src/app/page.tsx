'use client'

import Navigation from '@/components/Navigation'
import HeroSection from '@/components/HeroSection'
import AboutSection from '@/components/AboutSection'
import AchievementsSection from '@/components/AchievementsSection'
import FocusSection from '@/components/FocusSection'
import SocialImpactSection from '@/components/SocialImpactSection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <AchievementsSection />
      <FocusSection />
      <SocialImpactSection />
      <Footer />
    </main>
  )
}
