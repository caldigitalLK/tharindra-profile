'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Mail, Linkedin } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-16 px-6 bg-sumi-900 text-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12"
        >
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-mono font-medium">Tharindra Kulasinghe</h3>
            <p className="text-gray-300 leading-relaxed">
              Chief Information Officer at Capital Alliance PLC, driving digital transformation 
              in Sri Lanka's financial sector.
            </p>
            <div className="flex space-x-4">
              <motion.a
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                href="https://www.linkedin.com/in/tharindra-kulasinghe"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors duration-200"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={20} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                href="mailto:contact@tharindra.dev"
                className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors duration-200"
                aria-label="Email Contact"
              >
                <Mail size={20} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                href="https://cal.lk"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors duration-200"
                aria-label="Capital Alliance Website"
              >
                <ExternalLink size={20} />
              </motion.a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-medium">Quick Links</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <button
                  onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-white transition-colors duration-200"
                >
                  About Me
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('achievements')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-white transition-colors duration-200"
                >
                  Achievements
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('focus')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-white transition-colors duration-200"
                >
                  Focus Areas
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('social')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-white transition-colors duration-200"
                >
                  Social Impact
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-lg font-medium">Connect</h4>
            <div className="space-y-3 text-gray-300">
              <div>
                <p className="text-sm">Professional</p>
                <a 
                  href="https://www.linkedin.com/in/tharindra-kulasinghe"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors duration-200"
                >
                  LinkedIn Profile
                </a>
              </div>
              <div>
                <p className="text-sm">Organization</p>
                <a 
                  href="https://cal.lk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors duration-200"
                >
                  Capital Alliance
                </a>
              </div>
              <div>
                <p className="text-sm">Email</p>
                <a 
                  href="mailto:contact@tharindra.dev"
                  className="hover:text-white transition-colors duration-200"
                >
                  contact@tharindra.dev
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="pt-8 border-t border-gray-700 flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm"
        >
          <p>© {currentYear} Tharindra Kulasinghe. All rights reserved.</p>
          <p className="mt-2 md:mt-0">
            Built with Next.js & deployed on Cloudflare Workers
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
