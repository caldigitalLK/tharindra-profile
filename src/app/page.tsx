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
    <main className="min-h-screen" role="main">
      <Navigation />
      <article itemScope itemType="https://schema.org/Person">
        <HeroSection />
        <AboutSection />
        <AchievementsSection />
        <FocusSection />
        <SocialImpactSection />
      </article>
      <Footer />
    </main>
  )
}
