'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Shield, Heart, Eye, Target, Users, TrendingUp, CheckCircle, Award } from 'lucide-react'
import Image from 'next/image'

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero Section with Background */}
      <section 
        className="py-16 bg-gradient-to-br from-forest to-forest-light text-white"
      >
        {/* Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-4"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 text-white">
              About Hyperflora SACCO
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-4xl mx-auto leading-relaxed">
              Empowering flower farm workers across Kenya through accessible, affordable, and sustainable financial solutions
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center mb-4">
                <Target className="h-8 w-8 text-bloom mr-3" />
                <h2 className="text-3xl font-heading font-bold text-forest">Our Mission</h2>
              </div>
              <p className="text-lg text-muted leading-relaxed mb-6">
                To empower our members financially through accessible, affordable, and sustainable financial solutions that promote savings and provide credit to improve their quality of life.
              </p>
              
              <div className="flex items-center mb-4 mt-8">
                <Eye className="h-8 w-8 text-bloom mr-3" />
                <h2 className="text-3xl font-heading font-bold text-forest">Our Vision</h2>
              </div>
              <p className="text-lg text-muted leading-relaxed">
                To be the leading SACCO for flower farm workers in Kenya, recognized for financial excellence, member empowerment, and community development.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative flex items-center justify-center"
            >
              {/* About Us Image - Taller and Narrower */}
              <div className="rounded-lg overflow-hidden shadow-xl max-w-md mx-auto">
                <img 
                  src="/images/about-us-bg.png" 
                  alt="About Us"
                  className="w-full object-cover"
                  style={{ 
                    height: '500px',
                    objectFit: 'cover',
                    objectPosition: 'center'
                  }}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-forest mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ValueCard
              icon={Shield}
              title="Integrity"
              description="We operate with honesty, transparency, and ethical standards in all our dealings."
              delay={0}
            />
            <ValueCard
              icon={CheckCircle}
              title="Transparency"
              description="Open communication and clear reporting to build trust with our members."
              delay={0.1}
            />
            <ValueCard
              icon={Users}
              title="Member Empowerment"
              description="Putting our members first and enabling their financial independence and growth."
              delay={0.2}
            />
            <ValueCard
              icon={Award}
              title="Accountability"
              description="Taking responsibility for our actions and delivering on our commitments."
              delay={0.3}
            />
          </div>
        </div>
      </section>

      {/* SACCO History */}
      <section className="py-16 bg-white" style={{ display: 'none' }}>
        {/* Section removed as requested */}
      </section>

      {/* Statistical Dashboard */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4 text-ink">
              Our Impact
            </h2>
            <p className="text-muted text-lg">
              Building financial futures together
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6">
            <StatsCard key="members" number="10000" suffix="+" label="Members" delay={0} />
            <StatsCard key="deposits" number="228" suffix="m+" label="Member Deposits" delay={0.1} />
            <StatsCard key="assets" number="275" suffix="m+" label="Assets" delay={0.2} />
            <StatsCard key="loan-recovery" number="100" suffix="%" label="Loan Recovery Rate" delay={0.3} />
            <StatsCard key="retention" number="95" suffix="%" label="Member Retention Rate" delay={0.4} />
            <StatsCard key="years" number="10" suffix="+" label="Years of Service" delay={0.5} />
          </div>
        </div>
      </section>

      {/* SASRA Regulation Badge */}
      <section className="py-16 bg-forest text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex flex-col items-center"
          >
            <Shield className="h-16 w-16 text-bloom mb-4" />
            <h3 className="text-2xl font-sub font-semibold mb-2">SASRA Regulated</h3>
            <p className="text-cream-light mb-2">
              Hyperflora Regulated NWDT Society Ltd
            </p>
            <p className="text-3xl font-mono font-bold text-bloom">
              {process.env.NEXT_PUBLIC_SASRA_REG || 'CS/NO 12760'}
            </p>
            <p className="text-sm text-cream-light mt-4 max-w-2xl">
              Regulated by the Sacco Societies Regulatory Authority (SASRA) in accordance with the SACCO Societies Act, 2008. 
              Your deposits are safe, and our operations are transparent and compliant with Kenyan financial regulations.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

function ValueCard({ 
  icon: Icon, 
  title, 
  description, 
  delay 
}: { 
  icon: any
  title: string
  description: string
  delay: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="bg-white rounded-lg p-6 shadow-md hover:shadow-xl transition-all duration-200 hover:-translate-y-1"
    >
      <div className="flex items-center justify-center w-12 h-12 rounded-full bg-forest/10 mb-4">
        <Icon className="h-6 w-6 text-forest" />
      </div>
      <h3 className="text-xl font-sub font-semibold text-forest mb-2">{title}</h3>
      <p className="text-muted leading-relaxed">{description}</p>
    </motion.div>
  )
}

function TimelineItem({ 
  year, 
  title, 
  description, 
  delay 
}: { 
  year: string
  title: string
  description: string
  delay: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="flex gap-6"
    >
      <div className="flex-shrink-0">
        <div className="w-16 h-16 rounded-full bg-bloom flex items-center justify-center">
          <div className="w-3 h-3 rounded-full bg-forest" />
        </div>
      </div>
      <div className="flex-1 pb-8 border-l-2 border-forest/10 pl-6 -ml-8">
        <span className="inline-block px-3 py-1 bg-gold/20 text-gold text-xs font-semibold rounded-full mb-2">
          {year}
        </span>
        <h3 className="text-xl font-sub font-semibold text-forest mb-2">{title}</h3>
        <p className="text-muted leading-relaxed">{description}</p>
      </div>
    </motion.div>
  )
}

function StatsCard({ 
  number, 
  label, 
  delay,
  prefix = '',
  suffix = ''
}: { 
  number: string | number
  label: string
  delay: number
  prefix?: string
  suffix?: string
}) {
  const [count, setCount] = React.useState(0)
  const [isInView, setIsInView] = React.useState(false)
  const ref = React.useRef<HTMLDivElement>(null)

  // Convert number to numeric value
  const numericValue = typeof number === 'string' ? parseInt(number.replace(/\D/g, '')) : number

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
        }
      },
      { threshold: 0.5 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [])

  React.useEffect(() => {
    if (isInView) {
      const duration = 2000 // 2 seconds
      const steps = 60
      const increment = numericValue / steps
      let currentStep = 0

      const timer = setInterval(() => {
        currentStep++
        if (currentStep <= steps) {
          setCount(Math.min(Math.floor(increment * currentStep), numericValue))
        } else {
          setCount(numericValue)
          clearInterval(timer)
        }
      }, duration / steps)

      return () => clearInterval(timer)
    }
  }, [isInView, numericValue])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="text-center flex flex-col items-center justify-start"
    >
      <div className="text-3xl md:text-4xl font-mono font-bold text-ink mb-2 h-12 flex items-center justify-center">
        {isInView ? `${prefix}${count.toLocaleString()}${suffix}` : `${prefix}0${suffix}`}
      </div>
      <div className="text-sm text-muted h-10 flex items-start justify-center">{label}</div>
    </motion.div>
  )
}
