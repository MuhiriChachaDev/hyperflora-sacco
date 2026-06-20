'use client'

import { Star } from 'lucide-react'
import { motion } from 'framer-motion'

const testimonials = [
  {
    id: 1,
    name: 'Jane Mwangi',
    farm: 'Kariki Ltd',
    rating: 5,
    content: 'Hyperflora SACCO has transformed my financial life. The savings and loan products are tailored perfectly for us farm workers. I was able to build my home with their affordable loan.'
  },
  {
    id: 2,
    name: 'John Kamau',
    farm: 'Carzan Ltd',
    rating: 5,
    content: 'The staff are professional and always ready to help. I appreciate the low interest rates and the flexibility in repayment. This SACCO truly understands our needs as flower farm workers.'
  },
  {
    id: 3,
    name: 'Mary Wanjiru',
    farm: 'The Flower Source',
    rating: 5,
    content: 'I have been a member for 3 years now. The dividends I receive on my shares motivate me to save more. The emergency loan also helped me during a family crisis. Highly recommended!'
  }
]

export default function TestimonialsPage() {
  return (
    <div className="pt-20">
      <section className="py-16 bg-gradient-to-br from-bloom to-bloom-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Member Testimonials
          </h1>
          <p className="text-xl text-cream-light max-w-3xl mx-auto">
            Hear from our satisfied members about their experiences with Hyperflora SACCO
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.article
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-cream rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-full bg-forest text-gold font-bold text-lg flex items-center justify-center mr-3">
                    {testimonial.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                  </div>
                  <div>
                    <h3 className="font-sub font-semibold text-forest">
                      {testimonial.name}
                    </h3>
                    <p className="text-sm text-muted">{testimonial.farm}</p>
                  </div>
                </div>

                <div className="flex gap-1 mb-3">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                  ))}
                </div>

                <p className="text-muted italic leading-relaxed">
                  "{testimonial.content}"
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
