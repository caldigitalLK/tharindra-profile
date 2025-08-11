'use client'

import { motion } from 'framer-motion'
import { ChevronDown, Circle } from 'lucide-react'

export default function HeroSection() {
  const scrollToNext = () => {
    const element = document.getElementById('about')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20 sm:pt-24" itemScope itemType="https://schema.org/Person">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-zen-100 rounded-full blur-3xl opacity-30 floating" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-zen-200 rounded-full blur-3xl opacity-20 floating" style={{ animationDelay: '2s' }} />
      </div>

      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="space-y-8"
        >
          {/* Japanese-inspired greeting */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="flex items-center justify-center space-x-3 text-sm font-mono zen-text tracking-wide"
          >
            <Circle className="w-2 h-2 fill-sumi-400 text-sumi-400" />
            <span>こんにちは / Hello</span>
            <Circle className="w-2 h-2 fill-sumi-400 text-sumi-400" />
          </motion.div>

          {/* Main heading */}
          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-5xl md:text-7xl font-light zen-heading tracking-tight"
              itemProp="name"
            >
              Tharindra
              <br />
              <span className="font-mono text-3xl md:text-5xl text-sumi-600">
                Kulasinghe
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="space-y-2"
            >
              <p className="text-xl md:text-2xl zen-text font-light" itemProp="jobTitle">
                Chief Information Officer
              </p>
              <p className="text-lg zen-text opacity-80" itemProp="worksFor" itemScope itemType="https://schema.org/Organization">
                <span itemProp="name">Capital Alliance PLC</span>
              </p>
            </motion.div>
          </div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="text-lg zen-text max-w-2xl mx-auto leading-relaxed"
            itemProp="description"
          >
            Driving digital transformation and technology innovation in Sri Lanka's financial sector. 
            Recognized in the National CIO List 2024.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={scrollToNext}
              className="px-8 py-3 border border-sumi-300 zen-text rounded-full hover:border-sumi-500 transition-colors duration-200"
            >
              Learn More
            </motion.button>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="/media"
              className="px-8 py-3 bg-sumi-900 text-white rounded-full hover:bg-sumi-800 transition-colors duration-200"
            >
              Media Coverage
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.button
            onClick={scrollToNext}
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="zen-text hover:text-sumi-900 transition-colors duration-200"
            aria-label="Scroll to next section"
          >
            <ChevronDown size={24} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
