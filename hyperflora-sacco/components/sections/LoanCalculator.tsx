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
  const [amountError, setAmountError] = useState('')
  const [monthsError, setMonthsError] = useState('')

  // Validate amount whenever it changes
  const validateAmount = (value: number) => {
    if (value < 10000) {
      setAmountError('Minimum loan amount is Ksh 10,000')
    } else if (value > selectedLoanType.maxAmount) {
      setAmountError(`Maximum loan amount for ${selectedLoanType.label} is ${formatCurrency(selectedLoanType.maxAmount)}`)
    } else {
      setAmountError('')
    }
  }

  // Validate months whenever it changes
  const validateMonths = (value: number) => {
    if (value < 1) {
      setMonthsError('Minimum repayment period is 1 month')
    } else if (value > selectedLoanType.maxMonths) {
      setMonthsError(`Maximum repayment period for ${selectedLoanType.label} is ${selectedLoanType.maxMonths} months`)
    } else {
      setMonthsError('')
    }
  }

  // Ensure valid values for calculation (fallback to minimums if invalid)
  const safeAmount = amount >= 10000 ? amount : 10000
  const safeMonths = months >= 1 ? months : 1
  
  const calculation = calculateLoanPayment(safeAmount, selectedLoanType.rate, safeMonths)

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
                    // Validate with new loan type limits
                    validateAmount(amount)
                    validateMonths(months)
                    // Adjust slider if out of range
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
                <div className="flex items-center justify-between mb-2">
                  <Label htmlFor="amount" className="text-forest">
                    Loan Amount
                  </Label>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted">Ksh</span>
                    <input
                      type="number"
                      min="0"
                      step="1000"
                      value={amount}
                      onChange={(e) => {
                        const value = Number(e.target.value)
                        // Allow typing even if 0 or empty, but validate
                        setAmount(value || 0)
                        validateAmount(value || 0)
                      }}
                      onBlur={(e) => {
                        const value = Number(e.target.value)
                        // On blur, if invalid, set to minimum
                        if (value < 10000) {
                          setAmount(10000)
                          validateAmount(10000)
                        } else {
                          validateAmount(value)
                        }
                      }}
                      className={`w-32 px-3 py-1.5 text-sm font-semibold text-forest border rounded-md focus:ring-2 focus:ring-bloom transition-all ${
                        amountError 
                          ? 'border-red-400 focus:border-red-400 bg-red-50' 
                          : 'border-forest/20 focus:border-bloom'
                      }`}
                      placeholder="10,000"
                    />
                  </div>
                </div>
                {amountError && (
                  <div className="mb-2 text-xs text-red-600 font-medium flex items-center gap-1">
                    <span>⚠️</span>
                    <span>{amountError}</span>
                  </div>
                )}
                <input
                  type="range"
                  id="amount"
                  min="10000"
                  max={selectedLoanType.maxAmount}
                  step="10000"
                  value={Math.min(Math.max(amount, 10000), selectedLoanType.maxAmount)}
                  onChange={(e) => {
                    const value = Number(e.target.value)
                    setAmount(value)
                    validateAmount(value)
                  }}
                  className="mt-2 w-full h-2 bg-cream rounded-lg appearance-none cursor-pointer accent-bloom"
                />
                <div className="flex justify-between text-xs text-muted mt-1">
                  <span>Ksh 10K</span>
                  <span>{formatCurrency(selectedLoanType.maxAmount)}</span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <Label htmlFor="months" className="text-forest">
                    Repayment Period
                  </Label>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min="0"
                      step="1"
                      value={months}
                      onChange={(e) => {
                        const value = Number(e.target.value)
                        // Allow typing even if 0 or empty, but validate
                        setMonths(value || 0)
                        validateMonths(value || 0)
                      }}
                      onBlur={(e) => {
                        const value = Number(e.target.value)
                        // On blur, if invalid, set to minimum
                        if (value < 1) {
                          setMonths(1)
                          validateMonths(1)
                        } else {
                          validateMonths(value)
                        }
                      }}
                      className={`w-20 px-3 py-1.5 text-sm font-semibold text-forest border rounded-md focus:ring-2 focus:ring-bloom transition-all ${
                        monthsError 
                          ? 'border-red-400 focus:border-red-400 bg-red-50' 
                          : 'border-forest/20 focus:border-bloom'
                      }`}
                      placeholder="12"
                    />
                    <span className="text-xs text-muted">month{months !== 1 ? 's' : ''}</span>
                  </div>
                </div>
                {monthsError && (
                  <div className="mb-2 text-xs text-red-600 font-medium flex items-center gap-1">
                    <span>⚠️</span>
                    <span>{monthsError}</span>
                  </div>
                )}
                <input
                  type="range"
                  id="months"
                  min="1"
                  max={selectedLoanType.maxMonths}
                  step="1"
                  value={Math.min(Math.max(months, 1), selectedLoanType.maxMonths)}
                  onChange={(e) => {
                    const value = Number(e.target.value)
                    setMonths(value)
                    validateMonths(value)
                  }}
                  className="mt-2 w-full h-2 bg-cream rounded-lg appearance-none cursor-pointer accent-bloom"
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
                  key={`monthly-${calculation.monthlyPayment}-${amount}-${months}`}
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
                  key={`interest-${calculation.totalInterest}-${amount}-${months}`}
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
                  key={`repayable-${calculation.totalRepayable}-${amount}-${months}`}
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
