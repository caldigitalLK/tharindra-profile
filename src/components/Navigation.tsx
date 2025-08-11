'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, Menu, X } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'

export default function Navigation() {
  const pathname = usePathname()
  const isHomePage = pathname === '/'
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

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
    setIsMobileMenuOpen(false) // Close mobile menu after navigation
  }

  const handleLogoClick = () => {
    if (isHomePage) {
      scrollToSection('hero')
    } else {
      window.location.href = '/'
    }
    setIsMobileMenuOpen(false)
  }

  const handleMediaClick = () => {
    window.location.href = '/media'
    setIsMobileMenuOpen(false)
  }

  // Close mobile menu when clicking outside or on escape key
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false)
      }
    }

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element
      if (isMobileMenuOpen && !target.closest('nav') && !target.closest('[data-mobile-menu]')) {
        setIsMobileMenuOpen(false)
      }
    }

    if (isMobileMenuOpen) {
      document.addEventListener('keydown', handleEscape)
      document.addEventListener('click', handleClickOutside)
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.removeEventListener('click', handleClickOutside)
    }
  }, [isMobileMenuOpen])

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-zen-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="font-mono text-lg font-medium zen-heading cursor-pointer"
              onClick={handleLogoClick}
            >
              TK
            </motion.div>
            
            {/* Desktop Navigation */}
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

            {/* Desktop LinkedIn + Mobile Menu Button */}
            <div className="flex items-center space-x-2">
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
              
              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 zen-text hover:text-sumi-900 transition-colors duration-200"
                aria-label="Toggle mobile menu"
              >
                {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[73px] left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-b border-zen-200 md:hidden"
            data-mobile-menu
          >
            <div className="max-w-7xl mx-auto px-4 py-4">
              <div className="flex flex-col space-y-4">
                <button
                  onClick={() => scrollToSection('about')}
                  className="text-left zen-text hover:text-sumi-900 transition-colors duration-200 py-2"
                >
                  About
                </button>
                <button
                  onClick={() => scrollToSection('achievements')}
                  className="text-left zen-text hover:text-sumi-900 transition-colors duration-200 py-2"
                >
                  Highlights
                </button>
                <button
                  onClick={() => scrollToSection('focus')}
                  className="text-left zen-text hover:text-sumi-900 transition-colors duration-200 py-2"
                >
                  Focus
                </button>
                <button
                  onClick={() => scrollToSection('social')}
                  className="text-left zen-text hover:text-sumi-900 transition-colors duration-200 py-2"
                >
                  Social Impact
                </button>
                <button
                  onClick={handleMediaClick}
                  className="text-left zen-text hover:text-sumi-900 transition-colors duration-200 py-2"
                >
                  Media
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
