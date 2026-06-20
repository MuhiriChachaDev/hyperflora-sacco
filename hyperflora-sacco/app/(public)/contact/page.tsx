'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { contactFormSchema } from '@/lib/validators'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Phone, Mail, MapPin, Shield } from 'lucide-react'
import { motion } from 'framer-motion'
import type { z } from 'zod'

type ContactFormData = z.infer<typeof contactFormSchema>

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  })

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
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
              Contact Us
            </h1>
            <p className="text-xl text-cream-light max-w-3xl mx-auto">
              Get in touch with Hyperflora SACCO. We're here to help you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-heading font-bold text-forest mb-6">
                Get In Touch
              </h2>
              <p className="text-muted leading-relaxed mb-8">
                Have questions about our services, membership, or loans? We'd love to hear from you. 
                Reach out to us through any of the channels below.
              </p>

              <div className="space-y-6">
                <div className="flex items-start group">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-forest/10 group-hover:bg-forest flex items-center justify-center mr-4 transition-colors duration-300">
                    <Phone className="h-6 w-6 text-forest group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div>
                    <h3 className="font-sub font-semibold text-forest mb-1">Phone</h3>
                    <a
                      href={`tel:${process.env.NEXT_PUBLIC_SACCO_PHONE || '+254757701852'}`}
                      className="text-muted hover:text-gold transition-colors"
                    >
                      {process.env.NEXT_PUBLIC_SACCO_PHONE || '+254 757 701 852'}
                    </a>
                  </div>
                </div>

                <div className="flex items-start group">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-forest/10 group-hover:bg-forest flex items-center justify-center mr-4 transition-colors duration-300">
                    <Mail className="h-6 w-6 text-forest group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div>
                    <h3 className="font-sub font-semibold text-forest mb-1">Email</h3>
                    <a
                      href="mailto:hyperflorasacco@gmail.com"
                      className="text-muted hover:text-gold transition-colors"
                    >
                      hyperflorasacco@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start group">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-forest/10 group-hover:bg-forest flex items-center justify-center mr-4 transition-colors duration-300">
                    <Shield className="h-6 w-6 text-forest group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div>
                    <h3 className="font-sub font-semibold text-forest mb-1">SASRA Registration</h3>
                    <p className="text-muted">
                      {process.env.NEXT_PUBLIC_SASRA_REG || 'CS/NO 12760'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start group">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-forest/10 group-hover:bg-forest flex items-center justify-center mr-4 transition-colors duration-300">
                    <MapPin className="h-6 w-6 text-forest group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div>
                    <h3 className="font-sub font-semibold text-forest mb-1">Office Address</h3>
                    <p className="text-muted">
                      Office Address: 1076-10400 NANYUKI<br />
                      Office Location: KARIKI FARM NANYUKI
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-cream rounded-lg p-8 shadow-lg">
                <h2 className="text-2xl font-heading font-bold text-forest mb-6">
                  Send Us a Message
                </h2>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      {...register('name')}
                      placeholder="John Doe"
                      className="mt-1"
                    />
                    {errors.name && (
                      <p className="text-danger text-sm mt-1">{errors.name.message}</p>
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
                    <Label htmlFor="phone">Phone Number</Label>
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
                    <Label htmlFor="subject">Subject *</Label>
                    <Input
                      id="subject"
                      {...register('subject')}
                      placeholder="How can we help?"
                      className="mt-1"
                    />
                    {errors.subject && (
                      <p className="text-danger text-sm mt-1">{errors.subject.message}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      {...register('message')}
                      placeholder="Tell us more about your inquiry..."
                      rows={5}
                      className="mt-1"
                    />
                    {errors.message && (
                      <p className="text-danger text-sm mt-1">{errors.message.message}</p>
                    )}
                  </div>

                  {/* Honeypot field */}
                  <input
                    type="text"
                    {...register('honeypot')}
                    style={{ display: 'none' }}
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  {submitStatus === 'success' && (
                    <div className="bg-success/10 border border-success text-success px-4 py-3 rounded-md">
                      Thank you! Your message has been sent successfully. We'll get back to you soon.
                    </div>
                  )}

                  {submitStatus === 'error' && (
                    <div className="bg-danger/10 border border-danger text-danger px-4 py-3 rounded-md">
                      Sorry, there was an error sending your message. Please try again or call us directly.
                    </div>
                  )}

                  <Button
                    type="submit"
                    className="w-full bg-bloom hover:bg-bloom-dark text-white"
                    size="lg"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </Button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-forest mb-4">
              Find Our Location
            </h2>
          </div>
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <iframe
              src="https://www.google.com/maps?q=-0.012276,37.121335&hl=en&z=14&output=embed"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Kariki Farm Nanyuki Location"
            />
          </div>
          <div className="mt-6 text-center">
            <p className="text-muted mb-4">
              <strong className="text-forest">Kariki Farm, Nanyuki</strong><br />
              GPS Coordinates: -0.012276, 37.121335
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=-0.012276,37.121335"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-forest text-white px-6 py-3 rounded-lg hover:bg-forest-light transition-colors font-medium"
              >
                <MapPin className="h-5 w-5 mr-2" />
                Get Directions
              </a>
              <a
                href="https://www.google.com/maps/place/Kariki+Farm+Nanyuki/@-0.012276,37.121335,15z"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-bloom text-white px-6 py-3 rounded-lg hover:bg-bloom-dark transition-colors font-medium"
              >
                <MapPin className="h-5 w-5 mr-2" />
                View on Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
