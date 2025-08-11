'use client'

import { motion } from 'framer-motion'
import BentoCard from './BentoCard'
import { Smartphone, CreditCard, Clock, Cloud, Video, FileCheck, Sparkles, Zap, Star } from 'lucide-react'

export default function AchievementsSection() {
  const achievements = [
    {
      icon: Sparkles,
      title: "Digital Onboarding",
      description: "Led the rollout of digital onboarding for capital market products, introducing video KYC and e-signatures.",
      impact: "Reduced onboarding time by 80%",
      gradient: "from-gray-400 to-gray-600"
    },
    {
      icon: Star,
      title: "CAL Online Platform",
      description: "Directed the launch of the CAL Online App & Portal, giving investors 24/7 access to their portfolios.",
      impact: "24/7 portfolio access",
      gradient: "from-gray-400 to-gray-600"
    },
    {
      icon: Zap,
      title: "Payment Integration",
      description: "Integrated JustPay to simplify payments for our clients.",
      impact: "Streamlined transactions",
      gradient: "from-gray-400 to-gray-600"
    },
    {
      icon: Clock,
      title: "Instant Redemption",
      description: "Introduced instant redemption for unit trust investments, even on weekends and public holidays.",
      impact: "365-day accessibility",
      gradient: "from-gray-400 to-gray-600"
    },
    {
      icon: Cloud,
      title: "Cloud Migration",
      description: "Transitioned our core infrastructure to a secure cloud environment, improving speed, scalability, and security.",
      impact: "Enhanced performance & security",
      gradient: "from-gray-400 to-gray-600"
    }
  ]

  return (
    <section id="achievements" className="py-12 md:py-20 px-4 md:px-6 bg-zen-50" aria-labelledby="highlights-heading">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 id="highlights-heading" className="text-3xl sm:text-4xl md:text-5xl zen-heading mb-4 md:mb-6">Highlights</h2>
          <div className="w-16 sm:w-24 h-1 bg-sumi-300 mx-auto mb-6 md:mb-8" />
          <p className="text-lg sm:text-xl zen-text max-w-3xl mx-auto leading-relaxed px-4 sm:px-0">
            Key innovations and digital transformations that have revolutionized 
            how clients interact with Capital Alliance.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {achievements.map((achievement, index) => (
            <BentoCard 
              key={achievement.title} 
              size="small" 
              delay={index * 0.1}
              className=""
            >
              <div className="h-full flex flex-col">
                <div className="flex items-center mb-3 md:mb-4">
                  <div className={`p-2 rounded-xl bg-gradient-to-br ${achievement.gradient} mr-3 flex-shrink-0`}>
                    <achievement.icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <h3 className="text-base sm:text-lg zen-heading leading-tight">{achievement.title}</h3>
                </div>
                <p className="zen-text text-sm sm:text-base mb-3 md:mb-4 flex-grow leading-relaxed">
                  {achievement.description}
                </p>
                <div className="mt-auto pt-3 md:pt-4 border-t border-zen-200">
                  <span className="text-xs sm:text-sm font-mono text-sumi-500">
                    {achievement.impact}
                  </span>
                </div>
              </div>
            </BentoCard>
          ))}

          {/* Featured Achievement Card */}
          <BentoCard size="large" delay={0.6} className="sm:col-span-2 lg:col-span-3">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 md:gap-6">
              <div className="flex-shrink-0 mx-auto sm:mx-0">
                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-sumi-100 rounded-2xl flex items-center justify-center">
                  <FileCheck className="w-7 h-7 sm:w-8 sm:h-8 text-sumi-600" />
                </div>
              </div>
              <div className="flex-grow text-center sm:text-left">
                <h3 className="text-xl sm:text-2xl zen-heading mb-2 md:mb-3">National CIO Recognition</h3>
                <p className="zen-text text-base sm:text-lg mb-3 md:mb-4 leading-relaxed">
                  Honored to be named in the National CIO List 2024 by the Computer Society of Sri Lanka — 
                  one of the youngest CIOs to be recognized for driving digital transformation in the financial sector.
                </p>
                <div className="flex flex-wrap justify-center sm:justify-start gap-2 md:gap-3">
                  <span className="px-2 py-1 sm:px-3 bg-sumi-100 text-sumi-700 rounded-full text-xs sm:text-sm font-mono">
                    National Recognition
                  </span>
                  <span className="px-2 py-1 sm:px-3 bg-sumi-100 text-sumi-700 rounded-full text-xs sm:text-sm font-mono">
                    Youngest CIO
                  </span>
                  <span className="px-2 py-1 sm:px-3 bg-sumi-100 text-sumi-700 rounded-full text-xs sm:text-sm font-mono">
                    2024
                  </span>
                </div>
              </div>
            </div>
          </BentoCard>
        </div>
      </div>
    </section>
  )
}
