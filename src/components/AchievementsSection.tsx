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
    <section id="achievements" className="py-20 px-6 bg-zen-50" aria-labelledby="highlights-heading">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 id="highlights-heading" className="text-4xl md:text-5xl zen-heading mb-6">Highlights</h2>
          <div className="w-24 h-1 bg-sumi-300 mx-auto mb-8" />
          <p className="text-xl zen-text max-w-3xl mx-auto leading-relaxed">
            Key innovations and digital transformations that have revolutionized 
            how clients interact with Capital Alliance.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => (
            <BentoCard 
              key={achievement.title} 
              size="small" 
              delay={index * 0.1}
              className="col-span-1"
            >
              <div className="h-full flex flex-col">
                <div className="flex items-center mb-4">
                  <div className={`p-2 rounded-xl bg-gradient-to-br ${achievement.gradient} mr-3`}>
                    <achievement.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg zen-heading">{achievement.title}</h3>
                </div>
                <p className="zen-text mb-4 flex-grow">
                  {achievement.description}
                </p>
                <div className="mt-auto pt-4 border-t border-zen-200">
                  <span className="text-sm font-mono text-sumi-500">
                    {achievement.impact}
                  </span>
                </div>
              </div>
            </BentoCard>
          ))}

          {/* Featured Achievement Card */}
          <BentoCard size="large" delay={0.6} className="md:col-span-3 md:row-span-1">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-sumi-100 rounded-2xl flex items-center justify-center">
                  <FileCheck className="w-8 h-8 text-sumi-600" />
                </div>
              </div>
              <div className="flex-grow">
                <h3 className="text-2xl zen-heading mb-3">National CIO Recognition</h3>
                <p className="zen-text text-lg mb-4">
                  Honored to be named in the National CIO List 2024 by the Computer Society of Sri Lanka — 
                  one of the youngest CIOs to be recognized for driving digital transformation in the financial sector.
                </p>
                <div className="flex flex-wrap gap-3">
                  <span className="px-3 py-1 bg-sumi-100 text-sumi-700 rounded-full text-sm font-mono">
                    National Recognition
                  </span>
                  <span className="px-3 py-1 bg-sumi-100 text-sumi-700 rounded-full text-sm font-mono">
                    Youngest CIO
                  </span>
                  <span className="px-3 py-1 bg-sumi-100 text-sumi-700 rounded-full text-sm font-mono">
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
