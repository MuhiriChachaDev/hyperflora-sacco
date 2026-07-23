'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { TrendingUp, CheckCircle, DollarSign, Gift } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function SavingsPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-16 bg-gradient-to-br from-forest to-forest-light text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <TrendingUp className="h-16 w-16 mx-auto mb-4 text-bloom" />
            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">
              Savings Accounts
            </h1>
            <p className="text-xl text-cream-light max-w-3xl mx-auto">
              Build your financial future with our competitive savings products
            </p>
          </motion.div>
        </div>
      </section>

      {/* Savings Products */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-forest mb-4">
              Our Savings Products
            </h2>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              Choose the savings plan that works best for you
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Share Capital */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-forest to-forest-light text-white rounded-lg p-8 shadow-xl hover:shadow-2xl transition-shadow"
            >
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-bloom/20 mb-4">
                <DollarSign className="h-8 w-8 text-bloom" />
              </div>
              <h3 className="text-2xl font-heading font-bold mb-2">Share Capital</h3>
              <p className="text-4xl font-mono font-bold text-bloom mb-4">
                Min. KES 10,000
              </p>
              <p className="text-cream-light mb-6 leading-relaxed">
                Your ownership stake in the SACCO. Share Capital represents your equity and voting rights in the organization.
              </p>
              
              <div className="border-t border-white/20 pt-6 mb-6">
                <h4 className="font-sub font-semibold mb-4">Benefits</h4>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-bloom mr-2 flex-shrink-0 mt-0.5" />
                    <span>Earn annual dividends based on SACCO performance</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-bloom mr-2 flex-shrink-0 mt-0.5" />
                    <span>Full voting rights in AGM and decision-making processes</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-bloom mr-2 flex-shrink-0 mt-0.5" />
                    <span>Transferable to another member upon exit</span>
                  </li>
                </ul>
              </div>

              <div className="border-t border-white/20 pt-6">
                <h4 className="font-sub font-semibold mb-3">Requirements</h4>
                <ul className="space-y-2 text-sm text-cream-light">
                  <li>• One-time minimum contribution of KES 10,000</li>
                  <li>• Valid member registration</li>
                  <li>• National ID or Passport copy</li>
                </ul>
              </div>
            </motion.div>

            {/* Member Deposit */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-gradient-to-br from-leaf to-leaf-dark text-white rounded-lg p-8 shadow-xl hover:shadow-2xl transition-shadow"
            >
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-bloom/20 mb-4">
                <Gift className="h-8 w-8 text-bloom" />
              </div>
              <h3 className="text-2xl font-heading font-bold mb-2">Member Deposit</h3>
              <p className="text-4xl font-mono font-bold text-bloom mb-4">
                Min. KES 500/month
              </p>
              <p className="text-cream-light mb-6 leading-relaxed">
                Monthly savings that grow your loan eligibility and earn competitive interest rates.
              </p>
              
              <div className="border-t border-white/20 pt-6 mb-6">
                <h4 className="font-sub font-semibold mb-4">Benefits</h4>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-bloom mr-2 flex-shrink-0 mt-0.5" />
                    <span>Earn competitive interest rates on your deposits</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-bloom mr-2 flex-shrink-0 mt-0.5" />
                    <span>Builds your borrowing capacity (up to 3× your deposits)</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-bloom mr-2 flex-shrink-0 mt-0.5" />
                    <span>Flexible contribution amounts (minimum KES 500)</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-bloom mr-2 flex-shrink-0 mt-0.5" />
                    <span>Withdrawable with 60 days advance notice</span>
                  </li>
                </ul>
              </div>

              <div className="border-t border-white/20 pt-6">
                <h4 className="font-sub font-semibold mb-3">Requirements</h4>
                <ul className="space-y-2 text-sm text-cream-light">
                  <li>• Monthly contribution of at least KES 500</li>
                  <li>• Active SACCO membership</li>
                  <li>• Completed registration form</li>
                </ul>
              </div>
            </motion.div>
          </div>

          <div className="text-center mt-12">
            <Button variant="gold" size="lg" asChild>
              <Link href="/membership">Start Saving Today</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Save With Us */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-forest mb-4">
              Why Save With Hyperflora SACCO?
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: CheckCircle,
                title: 'SASRA Regulated',
                description: 'Fully licensed and regulated by SASRA for your financial security and peace of mind.',
              },
              {
                icon: TrendingUp,
                title: 'Competitive Returns',
                description: 'Earn attractive dividends and interest rates on your savings and share capital.',
              },
              {
                icon: DollarSign,
                title: 'Access to Loans',
                description: 'Build your savings to qualify for loans up to 3× your member deposit balance.',
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-lg p-6 shadow-md hover:shadow-xl transition-shadow"
              >
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-forest/10 mb-4">
                  <item.icon className="h-6 w-6 text-bloom" />
                </div>
                <h3 className="text-xl font-sub font-semibold text-forest mb-3">
                  {item.title}
                </h3>
                <p className="text-muted leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-bloom">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Ready to Start Your Savings Journey?
          </h2>
          <p className="text-lg text-cream-light mb-8">
            Join hundreds of flower farm workers building their financial future with Hyperflora SACCO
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
