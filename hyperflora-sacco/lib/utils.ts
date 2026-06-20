import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-KE', {
    style: 'currency',
    currency: 'KES',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

export function calculateLoanPayment(
  principal: number,
  monthlyRate: number,
  months: number
): {
  monthlyPayment: number
  totalInterest: number
  totalRepayable: number
} {
  // PMT = P × r × (1+r)^n / ((1+r)^n - 1)
  const r = monthlyRate
  const n = months
  const monthlyPayment = (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
  const totalRepayable = monthlyPayment * n
  const totalInterest = totalRepayable - principal

  return {
    monthlyPayment: Math.round(monthlyPayment),
    totalInterest: Math.round(totalInterest),
    totalRepayable: Math.round(totalRepayable),
  }
}
