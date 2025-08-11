'use client'

import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { usePathname } from 'next/navigation'

export default function Navigation() {
  const pathname = usePathname()
  const isHomePage = pathname === '/'

  const scrollToSection = (id: string) => {
    if (isHomePage) {
      const element = document.getElementById(id)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    } else {
      // Navigate to home page with section anchor
      window.location.href = `/#${id}`
    }
  }

  const handleLogoClick = () => {
    if (isHomePage) {
      scrollToSection('hero')
    } else {
      window.location.href = '/'
    }
  }

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-zen-200"
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="font-mono text-lg font-medium zen-heading cursor-pointer"
            onClick={handleLogoClick}
          >
            TK
          </motion.div>
          
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('about')}
              className="zen-text hover:text-sumi-900 transition-colors duration-200"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('achievements')}
              className="zen-text hover:text-sumi-900 transition-colors duration-200"
            >
              Highlights
            </button>
            <button
              onClick={() => scrollToSection('focus')}
              className="zen-text hover:text-sumi-900 transition-colors duration-200"
            >
              Focus
            </button>
            <button
              onClick={() => scrollToSection('social')}
              className="zen-text hover:text-sumi-900 transition-colors duration-200"
            >
              Social Impact
            </button>
            <a
              href="/media"
              className="zen-text hover:text-sumi-900 transition-colors duration-200"
            >
              Media
            </a>
          </div>

          <div className="flex items-center space-x-4">
            <motion.a
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              href="https://www.linkedin.com/in/tharindra/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 zen-text hover:text-sumi-900 transition-colors duration-200"
              aria-label="LinkedIn Profile"
            >
              <ExternalLink size={20} />
            </motion.a>
          </div>
        </div>
      </div>
    </motion.nav>
  )
}
