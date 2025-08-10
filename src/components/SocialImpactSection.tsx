'use client'

import { motion } from 'framer-motion'
import BentoCard from './BentoCard'
import { Heart, GraduationCap, Briefcase, Users, Flower, TreePine, Waves } from 'lucide-react'

export default function SocialImpactSection() {
  return (
    <section id="social" className="py-20 px-6 bg-zen-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl zen-heading mb-6">Beyond Technology</h2>
          <div className="w-24 h-1 bg-sumi-300 mx-auto mb-8" />
          <p className="text-xl zen-text max-w-3xl mx-auto leading-relaxed">
            Social Empowerment Through the CAL Foundation
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Main social impact card */}
          <BentoCard size="large" delay={0.1} className="md:col-span-2 md:row-span-2">
            <div className="h-full flex flex-col">
              <div className="flex items-center mb-6">
                <div className="p-3 rounded-xl bg-gradient-to-br from-red-500 to-rose-600 mr-3">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl zen-heading">Social Empowerment</h3>
              </div>
              <div className="space-y-6 flex-grow">
                <p className="zen-text text-lg leading-relaxed">
                  In addition to my work in technology, I'm actively involved with the CAL Foundation, 
                  our platform for driving social impact. Through the Foundation, we support initiatives 
                  that promote education, entrepreneurship, and community development.
                </p>
                <p className="zen-text leading-relaxed">
                  I believe in using our resources and expertise to create opportunities, reduce inequality, 
                  and empower individuals to improve their own futures. Technology and business success should 
                  contribute to the wider community through sustainable and impactful social projects.
                </p>
                <div className="pt-6 border-t border-zen-200">
                  <h4 className="zen-heading text-lg mb-3">Core Belief</h4>
                  <p className="zen-text italic">
                    "Success is not just about what we achieve, but how we use our achievements 
                    to lift others and create lasting positive change in our communities."
                  </p>
                </div>
              </div>
            </div>
          </BentoCard>

          {/* Impact areas */}
          <BentoCard size="small" delay={0.2}>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Flower className="w-8 h-8 text-white" />
              </div>
              <h4 className="zen-heading text-lg mb-2">Education</h4>
              <p className="zen-text text-sm">
                Supporting educational initiatives that create opportunities for skill development and learning.
              </p>
            </div>
          </BentoCard>

          <BentoCard size="small" delay={0.3}>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <TreePine className="w-8 h-8 text-white" />
              </div>
              <h4 className="zen-heading text-lg mb-2">Entrepreneurship</h4>
              <p className="zen-text text-sm">
                Fostering entrepreneurial spirit and providing resources for business development.
              </p>
            </div>
          </BentoCard>

          <BentoCard size="medium" delay={0.4} className="md:col-span-1">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-violet-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Waves className="w-8 h-8 text-white" />
              </div>
              <h4 className="zen-heading text-lg mb-3">Community Development</h4>
              <p className="zen-text">
                Building stronger communities through collaborative projects that address local needs 
                and create sustainable improvements in quality of life.
              </p>
            </div>
          </BentoCard>
        </div>

        {/* Mission statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-12"
        >
          <BentoCard size="large" className="col-span-full">
            <div className="text-center max-w-4xl mx-auto">
              <h3 className="text-xl zen-heading mb-4">Why Social Impact Matters</h3>
              <p className="zen-text text-lg leading-relaxed">
                Equally, I'm committed to ensuring that our success as a company contributes to the wider community 
                through sustainable and impactful social projects. True leadership in technology means using innovation 
                not just for business growth, but as a force for social good and community empowerment.
              </p>
            </div>
          </BentoCard>
        </motion.div>
      </div>
    </section>
  )
}
