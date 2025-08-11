'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface BentoCardProps {
  children: ReactNode
  className?: string
  delay?: number
  size?: 'small' | 'medium' | 'large'
  hover?: boolean
}

export default function BentoCard({ 
  children, 
  className = '', 
  delay = 0, 
  size = 'medium',
  hover = true 
}: BentoCardProps) {
  const sizeClasses = {
    small: '',
    medium: 'sm:col-span-2', 
    large: 'sm:col-span-2 lg:col-span-2'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.6, 
        delay,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
      whileHover={hover ? { 
        scale: 1.02,
        transition: { duration: 0.2 }
      } : {}}
      className={`
        bento-card zen-shadow
        ${sizeClasses[size]}
        ${className}
      `}
      viewport={{ once: true, margin: "-50px" }}
    >
      {children}
    </motion.div>
  )
}
