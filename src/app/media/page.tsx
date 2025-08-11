'use client'

import { motion } from 'framer-motion'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import MediaSection from '@/components/MediaSection'

export default function MediaPage() {
  return (
    <main className="min-h-screen" role="main">
      <Navigation />
      
      {/* Hero Section for Media Page */}
      <section className="pt-28 sm:pt-32 pb-16 px-4 md:px-6 bg-zen-50">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h1 className="text-4xl md:text-6xl zen-heading tracking-tight">
              Media Coverage
            </h1>
            <div className="w-24 h-1 bg-sumi-300 mx-auto" />
            <p className="text-xl zen-text max-w-3xl mx-auto leading-relaxed">
              Featured articles and news coverage highlighting digital transformation initiatives, 
              technology leadership, and industry recognition at Capital Alliance.
            </p>
          </motion.div>
        </div>
      </section>

      <MediaSection />
      <Footer />
    </main>
  )
}
