'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Shield, TrendingUp, Users, Award, Heart, Coins, CheckCircle, DollarSign } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function MembershipPage() {
  const benefits = [
    {
      icon: DollarSign,
      title: 'Access to Affordable Loans',
      description: 'Borrow up to 3× your deposits at competitive interest rates starting from 1% p.m.',
    },
    {
      icon: TrendingUp,
      title: 'Strong Saving Culture',
      description: 'Build financial discipline through regular savings and watch your wealth grow over time.',
    },
    {
      icon: Coins,
      title: 'Dividends & Interest Earnings',
      description: 'Earn dividends on your Share Capital and interest on Member Deposits annually.',
    },
    {
      icon: Users,
      title: 'Ownership & Decision-Making',
      description: 'As a member-owner, you have voting rights and influence on SACCO policies and direction.',
    },
    {
      icon: Shield,
      title: 'Financial Security & Emergency Support',
      description: 'Access emergency loans quickly when unexpected situations arise. Your safety net is ready.',
    },
    {
      icon: Award,
      title: 'Opportunity to Build Wealth',
      description: 'Collective financial strength means better returns, services, and long-term wealth building.',
    },
  ]

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-16 bg-gradient-to-br from-forest to-forest-light text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">
              Become a Member
            </h1>
            <p className="text-xl text-cream-light max-w-3xl mx-auto">
              Join hundreds of flower farm workers building their financial future
            </p>
          </motion.div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-forest mb-4">
              Membership Benefits
            </h2>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              Why join Hyperflora SACCO?
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-cream rounded-lg p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-forest/10 mb-4">
                  <benefit.icon className="h-6 w-6 text-forest" />
                </div>
                <h3 className="text-xl font-sub font-semibold text-forest mb-2">
                  {benefit.title}
                </h3>
                <p className="text-muted leading-relaxed">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="py-16 bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-forest mb-4">
              Membership Requirements
            </h2>
            <p className="text-lg text-muted">
              What you need to become a member
            </p>
          </div>

          <div className="bg-white rounded-lg p-8 shadow-md">
            <ul className="space-y-4">
              <li className="flex items-start">
                <CheckCircle className="h-6 w-6 text-leaf mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-muted text-lg">
                  Must be employed at Kariki Ltd, Carzan Ltd, The Flower Source, or Mutimayu Ltd
                </span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-6 w-6 text-leaf mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-muted text-lg">Valid National ID or Passport</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-6 w-6 text-leaf mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-muted text-lg">Registration fee: KES 500 (one-time)</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-6 w-6 text-leaf mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-muted text-lg">Minimum Share Capital: KES 10,000</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-6 w-6 text-leaf mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-muted text-lg">Minimum Monthly Deposit: KES 500</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-6 w-6 text-leaf mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-muted text-lg">
                  Commitment to regular contributions and adherence to SACCO by-laws
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* How to Join */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-forest mb-4">
              How to Join
            </h2>
            <p className="text-lg text-muted">
              Simple 3-step process to become a member
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-16 h-16 rounded-full bg-bloom text-white font-bold text-2xl flex items-center justify-center mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-sub font-semibold text-forest mb-2">
                Visit Our Office
              </h3>
              <p className="text-muted">
                Come to our office at Kariki Farm, Nanyuki and meet our friendly staff
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 rounded-full bg-bloom text-white font-bold text-2xl flex items-center justify-center mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-sub font-semibold text-forest mb-2">
                Pay Registration Fee
              </h3>
              <p className="text-muted">
                One-time registration fee of KES 500 to activate your membership
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center"
            >
              <div className="w-16 h-16 rounded-full bg-bloom text-white font-bold text-2xl flex items-center justify-center mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-sub font-semibold text-forest mb-2">
                Start Contributing
              </h3>
              <p className="text-muted">
                Begin your Share Capital (KES 10,000) and Monthly Deposits (min. KES 500)
              </p>
            </motion.div>
          </div>

          <div className="text-center mt-12">
            <Button variant="gold" size="lg" asChild>
              <Link href="/contact">
                <Heart className="mr-2 h-5 w-5" />
                Contact Us to Get Started
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
