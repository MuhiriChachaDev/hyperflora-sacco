'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Shield, TrendingUp, Users, DollarSign, Building2, Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { LoanCalculator } from '@/components/sections/LoanCalculator'
import { useEffect, useState, useRef } from 'react'

export default function HomePage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <HeroSection />

      {/* Stats Bar */}
      <StatsBar />

      {/* Services Preview */}
      <ServicesPreview />

      {/* Loan Calculator */}
      <LoanCalculator />

      {/* News & Announcements */}
      <NewsSection />

      {/* Testimonials */}
      <TestimonialsSection />

      {/* CTA Banner */}
      <CTABanner />
    </div>
  )
}

// Typing Animation Component
function TypingText({ text, delay = 0 }: { text: string; delay?: number }) {
  const [displayedText, setDisplayedText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    // Wait for initial delay before starting
    const startTimeout = setTimeout(() => {
      if (currentIndex < text.length) {
        const typingTimeout = setTimeout(() => {
          setDisplayedText((prev) => prev + text[currentIndex])
          setCurrentIndex((prev) => prev + 1)
        }, 16) // Speed of typing (16ms per character - 5x faster!)

        return () => clearTimeout(typingTimeout)
      }
    }, delay)

    return () => clearTimeout(startTimeout)
  }, [currentIndex, text, delay])

  return <>{displayedText}</>
}

function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-forest overflow-hidden">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-forest via-forest-dark to-bloom-dark opacity-95" />

      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-20 w-96 h-96 bg-bloom rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-leaf rounded-full blur-3xl" />
      </div>

      {/* Living Line SVG - Botanical accent */}
      <motion.svg
        className="absolute right-8 top-20 h-96 w-24 opacity-20"
        viewBox="0 0 100 400"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.2 }}
        transition={{ duration: 1 }}
      >
        <motion.path
          d="M50 0 Q30 100 50 200 T50 400"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
          className="text-bloom"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />
        <motion.circle cx="30" cy="100" r="8" className="fill-leaf" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.5 }} />
        <motion.circle cx="70" cy="300" r="8" className="fill-leaf" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.7 }} />
      </motion.svg>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-6 leading-tight">
            <TypingText text="Rooted in the Fields." delay={100} />
            <br />
            <span className="text-bloom">
              <TypingText text="Growing Your Future." delay={100} />
            </span>
          </h1>

          <motion.p 
            className="text-lg md:text-xl text-cream-light max-w-3xl mx-auto mb-8 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            Hyperflora unites workers from Kenya's flower farms — Kariki Ltd, Carzan Ltd, The Flower Source, and Mutimayu Ltd — offering trusted financial services, savings and loans tailored for you.
          </motion.p>

          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.4 }}
          >
            <Button variant="gold" size="lg" asChild>
              <Link href="/membership">
                Become a Member <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild className="border-white text-white hover:bg-white hover:text-forest">
              <Link href="/services">
                Explore Our Services
              </Link>
            </Button>
          </motion.div>

          <motion.div 
            className="mt-12 inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur rounded-full text-sm text-cream-light"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.4 }}
          >
            <Shield className="h-4 w-4 text-bloom mr-2" />
            SASRA Regulated: {process.env.NEXT_PUBLIC_SASRA_REG || 'CS/NO 12760'}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

function StatsBar() {
  return (
    <section className="py-12 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <StatItem number="4+" label="Partner Farms" delay={0} />
          <StatItem number="6" label="Loan Products" delay={0.1} />
          <StatItem number="100%" label="SASRA Regulated" delay={0.2} />
          <StatItem number="500+" label="Min. Monthly Savings (KES)" delay={0.3} />
        </div>
      </div>
    </section>
  )
}

function StatItem({ number, label, delay }: { number: string; label: string; delay: number }) {
  const [count, setCount] = useState(0)
  const [isInView, setIsInView] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  // Extract the numeric value and suffix from the number string
  const numericValue = parseInt(number.replace(/\D/g, ''))
  const suffix = number.replace(/\d/g, '')

  useEffect(() => {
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

  useEffect(() => {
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
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="text-center"
    >
      <div className="text-4xl md:text-5xl font-mono font-bold text-forest mb-2">
        {isInView ? `${count}${suffix}` : `0${suffix}`}
      </div>
      <div className="text-sm md:text-base text-muted font-body">{label}</div>
    </motion.div>
  )
}

function ServicesPreview() {
  const services = [
    {
      icon: TrendingUp,
      title: 'Savings Accounts',
      description: 'Build your financial future with our Share Capital (min. KES 10,000) and Member Deposit accounts (min. KES 500/month). Earn dividends and interest on your savings.',
      href: '/services#savings',
    },
    {
      icon: DollarSign,
      title: 'Loan Products',
      description: 'Access up to 6 different loan products designed for your needs - from instant loans to long-term financing. Competitive rates starting at 1% p.m.',
      href: '/services#loans',
    },
    {
      icon: Heart,
      title: 'Member Benefits',
      description: 'Enjoy ownership, decision-making power, dividends on shares, and a strong community of flower farm workers building wealth together.',
      href: '/membership',
    },
  ]

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-forest mb-4">
            Our Services
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Comprehensive financial solutions designed for flower farm workers
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                href={service.href}
                className="block h-full bg-white border-l-4 border-forest p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-200 hover:-translate-y-1 group"
              >
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-forest/10 mb-4 group-hover:bg-bloom/20 transition-colors">
                  <service.icon className="h-6 w-6 text-forest group-hover:text-bloom transition-colors" />
                </div>
                <h3 className="text-xl font-sub font-semibold text-forest mb-3">
                  {service.title}
                </h3>
                <p className="text-muted leading-relaxed mb-4">{service.description}</p>
                <div className="text-bloom font-medium flex items-center group-hover:gap-2 transition-all">
                  Learn More <ArrowRight className="h-4 w-4 ml-1" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function NewsSection() {
  const news = [
    {
      title: 'Annual General Meeting 2026 - Notice to All Members',
      category: 'Announcements',
      excerpt: 'The Hyperflora SACCO Annual General Meeting will be held on Saturday, July 19, 2026.',
      date: '2026-06-15',
      slug: 'agm-2026-notice',
    },
    {
      title: 'Dividend Updates & Member Benefits for 2025',
      category: 'Financial',
      excerpt: 'We are pleased to announce competitive dividend rates for our members based on 2025 performance.',
      date: '2026-05-20',
      slug: 'dividend-updates-2025',
    },
  ]

  return (
    <section className="py-16 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-heading font-bold text-forest">News & Announcements</h2>
          <Button variant="ghost" asChild>
            <Link href="/news">View All</Link>
          </Button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {news.map((item) => (
            <motion.div
              key={item.slug}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="px-3 py-1 bg-bloom/20 text-bloom text-xs font-semibold rounded-full">
                  {item.category}
                </span>
                <span className="text-xs text-muted">
                  {new Date(item.date).toLocaleDateString('en-KE', { year: 'numeric', month: 'long', day: 'numeric' })}
                </span>
              </div>
              <h3 className="text-xl font-sub font-semibold text-forest mb-2">{item.title}</h3>
              <p className="text-muted mb-4">{item.excerpt}</p>
              <Link href={`/news/${item.slug}`} className="text-bloom font-medium hover:underline">
                Read More →
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Mary Jeptoo',
      farm: 'Kariki Molo',
      content: 'Hyperflora SACCO has transformed my financial life. The loan process is straightforward and the rates are fair.',
      initials: 'MJ',
    },
    {
      name: 'Peter Mutua',
      farm: 'Carzan MR',
      content: 'As a flower farm worker, having access to affordable credit has been a game changer.',
      initials: 'PM',
    },
    {
      name: 'Zilper Otieno',
      farm: 'The Flower Source',
      content: 'The Emergency Loan saved me during a medical crisis. Proud to be a member!',
      initials: 'ZO',
    },
  ]

  return (
    <section className="py-16 bg-gradient-to-br from-bloom to-bloom-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Member Testimonials
          </h2>
          <p className="text-cream-light">Hear from our satisfied members</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-lg p-6 shadow-lg"
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full bg-forest text-bloom flex items-center justify-center font-bold text-lg">
                  {testimonial.initials}
                </div>
                <div className="ml-3">
                  <div className="font-semibold text-forest">{testimonial.name}</div>
                  <div className="text-sm text-muted">{testimonial.farm}</div>
                </div>
              </div>
              <p className="text-muted italic leading-relaxed">"{testimonial.content}"</p>
              <div className="flex gap-1 mt-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-bloom">★</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-8">
          <Button variant="outline" asChild className="border-white text-white hover:bg-white hover:text-bloom">
            <Link href="/testimonials">Read More Testimonials</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

function CTABanner() {
  return (
    <section className="py-16 bg-bloom">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
          Ready to Start Saving?
        </h2>
        <p className="text-lg text-cream-light mb-8">
          Join hundreds of flower farm workers building their financial future with Hyperflora SACCO
        </p>
        <Button variant="default" size="lg" asChild>
          <Link href="/membership">
            <Users className="mr-2 h-5 w-5" />
            Join Now
          </Link>
        </Button>
      </div>
    </section>
  )
}
