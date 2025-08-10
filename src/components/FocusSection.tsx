'use client'

import { motion } from 'framer-motion'
import BentoCard from './BentoCard'
import { TrendingUp, Brain, Zap, Shield } from 'lucide-react'

export default function FocusSection() {
  const focusAreas = [
    {
      icon: TrendingUp,
      title: "Digital Expansion",
      description: "Expanding digital access to CAL's full range of investment products, making sophisticated financial tools available to everyone.",
      color: "from-gray-400 to-gray-600"
    },
    {
      icon: Brain,
      title: "AI & Analytics",
      description: "Using AI and data analytics to deliver better client insights, personalized investment recommendations, and market intelligence.",
      color: "from-gray-400 to-gray-600"
    },
    {
      icon: Zap,
      title: "Automation",
      description: "Streamlining operations through intelligent automation, reducing manual processes and improving efficiency across all touchpoints.",
      color: "from-gray-400 to-gray-600"
    },
    {
      icon: Shield,
      title: "Cybersecurity",
      description: "Enhancing cybersecurity to protect client and company data with advanced threat detection and prevention systems.",
      color: "from-gray-400 to-gray-600"
    }
  ]

  return (
    <section id="focus" className="py-20 px-6" aria-labelledby="focus-heading">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 id="focus-heading" className="text-4xl md:text-5xl zen-heading mb-6">My Focus Areas</h2>
          <div className="w-24 h-1 bg-sumi-300 mx-auto mb-8" />
          <p className="text-xl zen-text max-w-3xl mx-auto leading-relaxed">
            Strategic initiatives driving the future of financial technology at Capital Alliance.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {focusAreas.map((area, index) => (
            <BentoCard 
              key={area.title} 
              size="medium" 
              delay={index * 0.15}
              className="col-span-1"
            >
              <div className="h-full flex flex-col">
                <div className="flex items-start mb-6">
                  <div className={`p-3 rounded-2xl bg-gradient-to-br ${area.color} mr-4 flex-shrink-0`}>
                    <area.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl zen-heading mb-2">{area.title}</h3>
                  </div>
                </div>
                <p className="zen-text leading-relaxed flex-grow">
                  {area.description}
                </p>
              </div>
            </BentoCard>
          ))}
        </div>

        {/* Vision Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <BentoCard size="large" className="col-span-full text-center">
            <div className="max-w-4xl mx-auto">
              <h3 className="text-2xl zen-heading mb-6">Technology Vision</h3>
              <p className="zen-text text-lg leading-relaxed mb-6">
                "Technology is the great equalizer in finance. By building intuitive, secure, and accessible platforms, 
                we can democratize investment opportunities and help every Sri Lankan participate in building their financial future."
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <span className="px-4 py-2 bg-zen-100 text-sumi-700 rounded-full text-sm font-mono">
                  Innovation
                </span>
                <span className="px-4 py-2 bg-zen-100 text-sumi-700 rounded-full text-sm font-mono">
                  Accessibility
                </span>
                <span className="px-4 py-2 bg-zen-100 text-sumi-700 rounded-full text-sm font-mono">
                  Security
                </span>
                <span className="px-4 py-2 bg-zen-100 text-sumi-700 rounded-full text-sm font-mono">
                  Democratization
                </span>
              </div>
            </div>
          </BentoCard>
        </motion.div>
      </div>
    </section>
  )
}
