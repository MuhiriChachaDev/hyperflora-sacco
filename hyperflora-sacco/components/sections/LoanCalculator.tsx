'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calculator } from 'lucide-react'
import { Label } from '@/components/ui/label'
import { calculateLoanPayment, formatCurrency } from '@/lib/utils'

const loanTypes = [
  { value: 'NORMAL', label: 'Normal Loan', rate: 0.01, maxAmount: 5000000, maxMonths: 48 },
  { value: 'SHORT_TERM', label: 'Short-Term Loan', rate: 0.025, maxAmount: 60000, maxMonths: 6 },
  { value: 'INSTANT', label: 'Instant Loan', rate: 0.025, maxAmount: 5000000, maxMonths: 24 },
  { value: 'EMERGENCY', label: 'Emergency Loan', rate: 0.01, maxAmount: 50000, maxMonths: 12 },
  { value: 'PRODUCT', label: 'Product Loan', rate: 0.01, maxAmount: 1000000, maxMonths: 12 },
  { value: 'LONG_TERM', label: 'Long-Term Loan', rate: 0.01, maxAmount: 5000000, maxMonths: 60 },
]

export function LoanCalculator() {
  const [selectedLoanType, setSelectedLoanType] = useState(loanTypes[0])
  const [amount, setAmount] = useState(100000)
  const [months, setMonths] = useState(12)

  const calculation = calculateLoanPayment(amount, selectedLoanType.rate, months)

  return (
    <section className="py-16 bg-forest">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-bloom/20 mb-4">
            <Calculator className="h-8 w-8 text-bloom" />
          </div>
          <h2 className="text-3xl font-heading font-bold text-white mb-2">
            Loan Calculator
          </h2>
          <p className="text-cream-light">
            Calculate your monthly loan repayment
          </p>
        </div>

        <div className="bg-white rounded-lg p-6 md:p-8 shadow-xl">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Inputs */}
            <div className="space-y-6">
              <div>
                <Label htmlFor="loanType" className="text-forest">
                  Loan Type
                </Label>
                <select
                  id="loanType"
                  value={selectedLoanType.value}
                  onChange={(e) => {
                    const loanType = loanTypes.find((lt) => lt.value === e.target.value)!
                    setSelectedLoanType(loanType)
                    // Reset amount and months if they exceed the new limits
                    if (amount > loanType.maxAmount) setAmount(loanType.maxAmount)
                    if (months > loanType.maxMonths) setMonths(loanType.maxMonths)
                  }}
                  className="mt-1 block w-full rounded-md border border-forest/20 bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-bloom focus:border-bloom"
                >
                  {loanTypes.map((lt) => (
                    <option key={lt.value} value={lt.value}>
                      {lt.label} ({(lt.rate * 100).toFixed(1)}% p.m.)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <Label htmlFor="amount" className="text-forest">
                  Loan Amount: {formatCurrency(amount)}
                </Label>
                <input
                  type="range"
                  id="amount"
                  min="10000"
                  max={selectedLoanType.maxAmount}
                  step="10000"
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="mt-2 w-full h-2 bg-cream rounded-lg appearance-none cursor-pointer accent-gold"
                />
                <div className="flex justify-between text-xs text-muted mt-1">
                  <span>10K</span>
                  <span>{formatCurrency(selectedLoanType.maxAmount)}</span>
                </div>
              </div>

              <div>
                <Label htmlFor="months" className="text-forest">
                  Repayment Period: {months} month{months !== 1 ? 's' : ''}
                </Label>
                <input
                  type="range"
                  id="months"
                  min="1"
                  max={selectedLoanType.maxMonths}
                  step="1"
                  value={months}
                  onChange={(e) => setMonths(Number(e.target.value))}
                  className="mt-2 w-full h-2 bg-cream rounded-lg appearance-none cursor-pointer accent-gold"
                />
                <div className="flex justify-between text-xs text-muted mt-1">
                  <span>1 month</span>
                  <span>{selectedLoanType.maxMonths} months</span>
                </div>
              </div>
            </div>

            {/* Results */}
            <div className="bg-gradient-to-br from-forest to-forest-light rounded-lg p-6 text-white">
              <h3 className="text-lg font-sub font-semibold mb-4 text-bloom">
                Repayment Summary
              </h3>
              <div className="space-y-4">
                <motion.div
                  key={calculation.monthlyPayment}
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="bg-white/10 rounded-md p-4"
                >
                  <div className="text-cream-light text-sm mb-1">Monthly Installment</div>
                  <div className="text-2xl font-mono font-bold text-bloom">
                    {formatCurrency(calculation.monthlyPayment)}
                  </div>
                </motion.div>

                <motion.div
                  key={calculation.totalInterest}
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.05 }}
                  className="bg-white/10 rounded-md p-4"
                >
                  <div className="text-cream-light text-sm mb-1">Total Interest</div>
                  <div className="text-xl font-mono font-semibold">
                    {formatCurrency(calculation.totalInterest)}
                  </div>
                </motion.div>

                <motion.div
                  key={calculation.totalRepayable}
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className="bg-white/10 rounded-md p-4"
                >
                  <div className="text-cream-light text-sm mb-1">Total Repayable</div>
                  <div className="text-xl font-mono font-semibold">
                    {formatCurrency(calculation.totalRepayable)}
                  </div>
                </motion.div>
              </div>

              <p className="text-xs text-cream-light mt-4 opacity-80">
                * Reducing balance method. Actual terms subject to approval.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
