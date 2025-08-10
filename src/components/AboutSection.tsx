'use client'

import { motion } from 'framer-motion'
import BentoCard from './BentoCard'
import { Building2, Award, Users, Globe, Target, Lightbulb, Compass, Gem } from 'lucide-react'

export default function AboutSection() {
  return (
    <section id="about" className="py-20 px-6" aria-labelledby="about-heading">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 id="about-heading" className="text-4xl md:text-5xl zen-heading mb-6">About Me</h2>
          <div className="w-24 h-1 bg-sumi-300 mx-auto mb-8" />
          <p className="text-xl zen-text max-w-3xl mx-auto leading-relaxed">
            Leading digital transformation at Capital Alliance PLC, making investing more accessible 
            through innovative technology solutions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-fr">
          <BentoCard size="large" delay={0.1}>
            <div className="h-full flex flex-col">
              <div className="flex items-center mb-4">
                <div className="p-2 rounded-xl bg-gradient-to-br from-gray-400 to-gray-600 mr-3">
                  <Building2 className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl zen-heading">Leadership Role</h3>
              </div>
              <p className="zen-text flex-grow">
                As Chief Information Officer at Capital Alliance PLC (CAL), I lead our technology 
                strategy and oversee all aspects of our digital transformation. My role is to ensure 
                our systems, platforms, and innovations directly support our business goals and make 
                investing more accessible for our clients.
              </p>
            </div>
          </BentoCard>

          <BentoCard size="medium" delay={0.2}>
            <div className="flex items-center mb-4">
              <div className="p-2 rounded-xl bg-gradient-to-br from-gray-400 to-gray-600 mr-3">
                <Gem className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-lg zen-heading">Recognition</h3>
            </div>
            <p className="zen-text">
              Honored to be named in the National CIO List 2024 by the Computer Society of Sri Lanka — 
              one of the youngest CIOs to be recognized.
            </p>
          </BentoCard>

          <BentoCard size="medium" delay={0.3}>
            <div className="flex items-center mb-4">
              <div className="p-2 rounded-xl bg-gradient-to-br from-gray-400 to-gray-600 mr-3">
                <Target className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-lg zen-heading">Team Leadership</h3>
            </div>
            <p className="zen-text">
              Building and leading high-performing technology teams that deliver innovative solutions 
              for Sri Lanka's capital markets.
            </p>
          </BentoCard>

          <BentoCard size="medium" delay={0.4}>
            <div className="flex items-center mb-4">
              <div className="p-2 rounded-xl bg-gradient-to-br from-gray-400 to-gray-600 mr-3">
                <Compass className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-lg zen-heading">Vision</h3>
            </div>
            <p className="zen-text">
              Democratizing access to financial markets through technology, making investing simple, 
              secure, and accessible for everyone in Sri Lanka.
            </p>
          </BentoCard>

          <BentoCard size="medium" delay={0.5} className="md:col-span-2">
            <div className="flex items-center mb-4">
              <div className="p-2 rounded-xl bg-gradient-to-br from-gray-400 to-gray-600 mr-3">
                <Lightbulb className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-lg zen-heading">Philosophy</h3>
            </div>
            <p className="zen-text mb-4">
              I believe technology should remove barriers to investing. My goal is to create platforms 
              that are fast, secure, and easy to use, so more people in Sri Lanka can confidently 
              participate in the capital markets.
            </p>
            <p className="zen-text">
              Technology is not just about efficiency—it's about empowerment and creating opportunities 
              for everyone to build their financial future.
            </p>
          </BentoCard>
        </div>
      </div>
    </section>
  )
}
