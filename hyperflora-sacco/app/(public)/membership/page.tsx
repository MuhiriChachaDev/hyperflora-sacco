'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { Shield, TrendingUp, Users, Award, Heart, Coins, CheckCircle, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

const membershipFormSchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  idNumber: z.string().min(6, 'Valid ID number is required'),
  phone: z.string().regex(/^(\+?254|0)[17]\d{8}$/, 'Invalid Kenyan phone number'),
  email: z.string().email('Invalid email address'),
  employer: z.enum(['KARIKI_LTD', 'CARZAN_LTD', 'THE_FLOWER_SOURCE', 'MUTIMAYU_LTD']),
  depositAmount: z.string().min(1, 'Deposit amount is required'),
  honeypot: z.string().max(0),
})

type MembershipFormData = z.infer<typeof membershipFormSchema>

export default function MembershipPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<MembershipFormData>({
    resolver: zodResolver(membershipFormSchema),
  })

  const onSubmit = async (data: MembershipFormData) => {
    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      const response = await fetch('/api/membership-inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          depositAmount: Number(data.depositAmount),
        }),
      })

      if (response.ok) {
        setSubmitStatus('success')
        reset()
      } else {
        setSubmitStatus('error')
      }
    } catch (error) {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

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

      {/* How to Join */}
      <section className="py-16 bg-cream">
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
              <div className="w-16 h-16 rounded-full bg-gold text-ink font-bold text-2xl flex items-center justify-center mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-sub font-semibold text-forest mb-2">
                Fill the Form
              </h3>
              <p className="text-muted">
                Complete our membership inquiry form below with your details
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 rounded-full bg-gold text-ink font-bold text-2xl flex items-center justify-center mx-auto mb-4">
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
              <div className="w-16 h-16 rounded-full bg-gold text-ink font-bold text-2xl flex items-center justify-center mx-auto mb-4">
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
        </div>
      </section>

      {/* Membership Form */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-heading font-bold text-forest mb-2">
              Membership Inquiry Form
            </h2>
            <p className="text-muted">
              Fill in your details and we'll get back to you within 24 hours
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-cream rounded-lg p-8 shadow-lg"
          >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <Label htmlFor="fullName">Full Name *</Label>
                <Input
                  id="fullName"
                  {...register('fullName')}
                  placeholder="John Kamau Doe"
                  className="mt-1"
                />
                {errors.fullName && (
                  <p className="text-danger text-sm mt-1">{errors.fullName.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="idNumber">National ID Number *</Label>
                <Input
                  id="idNumber"
                  {...register('idNumber')}
                  placeholder="12345678"
                  className="mt-1"
                />
                {errors.idNumber && (
                  <p className="text-danger text-sm mt-1">{errors.idNumber.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  {...register('phone')}
                  placeholder="+254 700 000 000"
                  className="mt-1"
                />
                {errors.phone && (
                  <p className="text-danger text-sm mt-1">{errors.phone.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  {...register('email')}
                  placeholder="john@example.com"
                  className="mt-1"
                />
                {errors.email && (
                  <p className="text-danger text-sm mt-1">{errors.email.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="employer">Employer *</Label>
                <select
                  id="employer"
                  {...register('employer')}
                  className="mt-1 block w-full rounded-md border border-forest/20 bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-gold focus:border-gold"
                >
                  <option value="">Select your employer</option>
                  <option value="KARIKI_LTD">Kariki Ltd</option>
                  <option value="CARZAN_LTD">Carzan Ltd</option>
                  <option value="THE_FLOWER_SOURCE">The Flower Source</option>
                  <option value="MUTIMAYU_LTD">Mutimayu Ltd</option>
                </select>
                {errors.employer && (
                  <p className="text-danger text-sm mt-1">{errors.employer.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="depositAmount">Initial Deposit Amount (KES) *</Label>
                <Input
                  id="depositAmount"
                  type="number"
                  {...register('depositAmount')}
                  placeholder="10000"
                  min="500"
                  className="mt-1"
                />
                <p className="text-xs text-muted mt-1">
                  Minimum: KES 500. Recommended: KES 10,000 (Share Capital)
                </p>
                {errors.depositAmount && (
                  <p className="text-danger text-sm mt-1">{errors.depositAmount.message}</p>
                )}
              </div>

              {/* Honeypot */}
              <input
                type="text"
                {...register('honeypot')}
                style={{ display: 'none' }}
                tabIndex={-1}
                autoComplete="off"
              />

              {submitStatus === 'success' && (
                <div className="bg-success/10 border border-success text-success px-4 py-3 rounded-md">
                  Thank you for your interest! Your membership inquiry has been received. 
                  We'll contact you within 24 hours.
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="bg-danger/10 border border-danger text-danger px-4 py-3 rounded-md">
                  Sorry, there was an error submitting your form. Please try again or call us directly.
                </div>
              )}

              <Button
                type="submit"
                variant="gold"
                size="lg"
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Inquiry'}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Requirements */}
      <section className="py-16 bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg p-8 shadow-md">
            <h3 className="text-2xl font-heading font-bold text-forest mb-6">
              Membership Requirements
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-leaf mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-muted">
                  Must be employed at Kariki Ltd, Carzan Ltd, The Flower Source, or Mutimayu Ltd
                </span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-leaf mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-muted">Valid National ID or Passport</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-leaf mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-muted">Registration fee: KES 500 (one-time)</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-leaf mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-muted">Minimum Share Capital: KES 10,000</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-leaf mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-muted">Minimum Monthly Deposit: KES 500</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-leaf mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-muted">
                  Commitment to regular contributions and adherence to SACCO by-laws
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}

// Import missing icon
import { DollarSign } from 'lucide-react'
