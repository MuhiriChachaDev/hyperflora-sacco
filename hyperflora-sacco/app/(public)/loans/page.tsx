'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { DollarSign, TrendingUp, Clock, Calendar, Coins, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { formatCurrency } from '@/lib/utils'

const loanProducts = [
  {
    id: 'normal',
    name: 'Normal Loan',
    icon: DollarSign,
    maxAmount: 5000000,
    period: '48 months',
    rate: '1% p.m.',
    issuance: 'Monthly',
    color: 'forest',
    description: 'Our flagship loan product with competitive rates and flexible repayment terms.',
  },
  {
    id: 'short-term',
    name: 'Short-Term Loan',
    icon: Clock,
    maxAmount: 60000,
    period: '6 months',
    rate: '2.5% p.m.',
    issuance: 'Weekly',
    color: 'gold',
    description: 'Quick access to funds for immediate short-term needs with weekly repayments.',
  },
  {
    id: 'instant',
    name: 'Instant Loan',
    icon: TrendingUp,
    maxAmount: 5000000,
    period: '24 months',
    rate: '2.5% p.m.',
    issuance: 'Daily',
    color: 'bloom',
    description: 'Fast loan processing and disbursement for urgent financial requirements.',
  },
  {
    id: 'emergency',
    name: 'Emergency Loan',
    icon: Coins,
    maxAmount: 50000,
    period: '12 months',
    rate: '1% p.m.',
    issuance: 'Daily',
    color: 'danger',
    description: 'Quick financial support during medical or family emergencies.',
  },
  {
    id: 'product',
    name: 'Product Loan',
    icon: CheckCircle,
    maxAmount: 1000000,
    period: '12 months',
    rate: '1% p.m.',
    issuance: 'Monthly',
    color: 'leaf',
    description: 'Financing for purchasing specific products, assets, or equipment.',
  },
  {
    id: 'long-term',
    name: 'Long-Term Loan',
    icon: Calendar,
    maxAmount: 5000000,
    period: '60 months',
    rate: '1% p.m.',
    issuance: 'Monthly',
    color: 'forest-light',
    description: 'Extended repayment period for major investments and development projects.',
  },
]

export default function LoansPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-16 bg-gradient-to-br from-forest to-forest-light text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <DollarSign className="h-16 w-16 mx-auto mb-4 text-bloom" />
            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">
              Loan Products
            </h1>
            <p className="text-xl text-cream-light max-w-3xl mx-auto">
              Six loan products tailored to meet your diverse financial needs
            </p>
          </motion.div>
        </div>
      </section>

      {/* Loan Products Tabs */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue="normal" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 h-auto bg-transparent p-0 mb-8">
              {loanProducts.map((loan) => (
                <TabsTrigger 
                  key={loan.id} 
                  value={loan.id}
                  className="data-[state=active]:bg-forest data-[state=active]:text-white hover:bg-forest/10 transition-colors"
                >
                  {loan.name}
                </TabsTrigger>
              ))}
            </TabsList>

            {loanProducts.map((loan) => (
              <TabsContent key={loan.id} value={loan.id} className="mt-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-cream rounded-lg p-8"
                >
                  <div className="grid md:grid-cols-2 gap-8">
                    {/* Loan Details */}
                    <div>
                      <div className="flex items-center mb-4">
                        <div className="w-16 h-16 rounded-full bg-forest/10 flex items-center justify-center mr-4">
                          <loan.icon className="h-8 w-8 text-forest" />
                        </div>
                        <div>
                          <h3 className="text-2xl font-heading font-bold text-forest">
                            {loan.name}
                          </h3>
                          <p className="text-bloom font-semibold">{loan.rate} reducing balance</p>
                        </div>
                      </div>
                      <p className="text-muted leading-relaxed mb-6">{loan.description}</p>

                      <div className="space-y-3">
                        <div className="flex justify-between items-center py-2 border-b border-forest/10">
                          <span className="text-muted">Maximum Amount:</span>
                          <span className="font-mono font-bold text-forest">
                            {formatCurrency(loan.maxAmount)}
                          </span>
                        </div>
                        <div className="flex justify-between items-center py-2 border-b border-forest/10">
                          <span className="text-muted">Repayment Period:</span>
                          <span className="font-semibold text-forest">{loan.period}</span>
                        </div>
                        <div className="flex justify-between items-center py-2 border-b border-forest/10">
                          <span className="text-muted">Interest Rate:</span>
                          <span className="font-semibold text-forest">{loan.rate}</span>
                        </div>
                        <div className="flex justify-between items-center py-2">
                          <span className="text-muted">Disbursement:</span>
                          <span className="font-semibold text-forest">{loan.issuance}</span>
                        </div>
                      </div>
                    </div>

                    {/* Eligibility Requirements */}
                    <div className="bg-white rounded-lg p-6 shadow-md">
                      <h4 className="text-lg font-sub font-semibold text-forest mb-4">
                        Eligibility Requirements
                      </h4>
                      <ul className="space-y-3">
                        <li className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-leaf mr-2 flex-shrink-0 mt-0.5" />
                          <span className="text-muted">6 months active membership</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-leaf mr-2 flex-shrink-0 mt-0.5" />
                          <span className="text-muted">2/3 of salary rule applies</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-leaf mr-2 flex-shrink-0 mt-0.5" />
                          <span className="text-muted">100% guarantee required</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-leaf mr-2 flex-shrink-0 mt-0.5" />
                          <span className="text-muted">Valid National ID or Passport</span>
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-leaf mr-2 flex-shrink-0 mt-0.5" />
                          <span className="text-muted">Guarantor details & signatures</span>
                        </li>
                      </ul>

                      <Button variant="gold" className="w-full mt-6" asChild>
                        <Link href="/membership">Apply for Loan</Link>
                      </Button>
                    </div>
                  </div>
                </motion.div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Loan Application Process */}
      <section className="py-16 bg-cream">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-forest mb-4">
              Loan Application Process
            </h2>
            <p className="text-lg text-muted">
              Simple 8-step process to get your loan approved
            </p>
          </div>

          <div className="space-y-4">
            {[
              { step: 1, title: 'Visit SACCO Office', desc: 'Come to our office or contact us' },
              { step: 2, title: 'Fill Application Form', desc: 'Complete the loan application form' },
              { step: 3, title: 'Submit Documents', desc: 'Provide ID, payslips, and guarantor details' },
              { step: 4, title: 'Guarantor Approval', desc: 'Your guarantor signs the guarantee form' },
              { step: 5, title: 'Credit Committee Review', desc: 'Application reviewed by credit committee' },
              { step: 6, title: 'Loan Approval', desc: 'Receive approval notification' },
              { step: 7, title: 'Sign Loan Agreement', desc: 'Sign the loan disbursement agreement' },
              { step: 8, title: 'Disbursement', desc: 'Funds deposited to your account' },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-bloom text-white font-bold text-lg flex items-center justify-center mr-4">
                  {item.step}
                </div>
                <div>
                  <h4 className="font-sub font-semibold text-forest">{item.title}</h4>
                  <p className="text-sm text-muted">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-bloom">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Ready to Apply for a Loan?
          </h2>
          <p className="text-lg text-cream-light mb-8">
            Join hundreds of flower farm workers accessing affordable credit with Hyperflora SACCO
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="default" size="lg" asChild>
              <Link href="/membership">Become a Member</Link>
            </Button>
            <Button variant="outline" size="lg" asChild className="border-white text-white hover:bg-white hover:text-bloom">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
