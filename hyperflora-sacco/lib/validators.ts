import { z } from "zod"

export const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
  honeypot: z.string().max(0, "Bot detected"), // honeypot field
})

export const membershipInquirySchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  idNumber: z.string().min(6, "Valid ID number is required"),
  phone: z.string().regex(/^(\+?254|0)[17]\d{8}$/, "Invalid Kenyan phone number"),
  email: z.string().email("Invalid email address"),
  employer: z.enum(["KARIKI_LTD", "CARZAN_LTD", "THE_FLOWER_SOURCE", "MUTIMAYU_LTD"]),
  depositAmount: z.number().min(500, "Minimum deposit is KES 500"),
  honeypot: z.string().max(0, "Bot detected"),
})

export const loanApplicationSchema = z.object({
  loanType: z.enum(["NORMAL", "SHORT_TERM", "INSTANT", "EMERGENCY", "PRODUCT", "LONG_TERM"]),
  amount: z.number().positive("Amount must be positive"),
  purpose: z.string().min(20, "Please describe the purpose in detail (minimum 20 characters)"),
  period: z.number().min(1).max(60, "Repayment period must be between 1 and 60 months"),
  termsAccepted: z.boolean().refine((val) => val === true, "You must accept the terms and conditions"),
})

export const newsletterSchema = z.object({
  email: z.string().email("Invalid email address"),
})
