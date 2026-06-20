import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { prisma } from '@/lib/db'

export const dynamic = 'force-dynamic'

async function getFAQs() {
  try {
    const faqs = await prisma.fAQ.findMany({
      orderBy: { order: 'asc' },
    })
    return faqs
  } catch (error) {
    console.error('Failed to fetch FAQs:', error)
    return []
  }
}

export default async function FAQsPage() {
  const faqs = await getFAQs()

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-16 bg-gradient-to-br from-forest to-forest-light text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-cream-light max-w-3xl mx-auto">
            Find answers to common questions about Hyperflora SACCO
          </p>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {faqs.length > 0 ? (
            <Accordion type="single" collapsible className="w-full space-y-4">
              {faqs.map((faq) => (
                <AccordionItem 
                  key={faq.id} 
                  value={faq.id}
                  className="bg-cream rounded-lg px-6 border-0"
                >
                  <AccordionTrigger className="text-left text-lg font-sub font-semibold text-forest hover:text-forest-light">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted text-lg">No FAQs available at the moment.</p>
            </div>
          )}
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-16 bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-heading font-bold text-forest mb-4">
            Still Have Questions?
          </h2>
          <p className="text-lg text-muted mb-8">
            Our team is here to help you. Get in touch with us.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`tel:${process.env.NEXT_PUBLIC_SACCO_PHONE || '+254757701852'}`}
              className="inline-flex items-center justify-center px-6 py-3 bg-forest text-white rounded-md font-medium hover:bg-forest-light transition-colors"
            >
              Call Us: {process.env.NEXT_PUBLIC_SACCO_PHONE || '+254 757 701 852'}
            </a>
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 bg-bloom text-white rounded-md font-medium hover:bg-bloom-dark transition-colors"
            >
              Contact Form
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
