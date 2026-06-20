import Link from 'next/link'
import Image from 'next/image'
import { Phone, Mail } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-forest text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo & Tagline */}
          <div className="space-y-4">
            <Image
              src="/logo.png"
              alt="Hyperflora SACCO"
              width={180}
              height={60}
              className="h-12 w-auto brightness-0 invert"
            />
            <p className="text-cream-light text-sm leading-relaxed">
              Rooted in the Fields. Growing Your Future.
            </p>
            <p className="text-bloom text-sm font-medium">
              SASRA Regulated: {process.env.NEXT_PUBLIC_SASRA_REG || 'CS/NO 12760'}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-bloom font-sub font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-cream-light hover:text-bloom transition-colors text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/membership" className="text-cream-light hover:text-bloom transition-colors text-sm">
                  Become a Member
                </Link>
              </li>
              <li>
                <Link href="/leadership" className="text-cream-light hover:text-bloom transition-colors text-sm">
                  Leadership
                </Link>
              </li>
              <li>
                <Link href="/news" className="text-cream-light hover:text-bloom transition-colors text-sm">
                  News & Updates
                </Link>
              </li>
              <li>
                <Link href="/careers" className="text-cream-light hover:text-bloom transition-colors text-sm">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-bloom font-sub font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/services#savings" className="text-cream-light hover:text-bloom transition-colors text-sm">
                  Savings Accounts
                </Link>
              </li>
              <li>
                <Link href="/services#loans" className="text-cream-light hover:text-bloom transition-colors text-sm">
                  Loan Products
                </Link>
              </li>
              <li>
                <Link href="/faqs" className="text-cream-light hover:text-bloom transition-colors text-sm">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/testimonials" className="text-cream-light hover:text-bloom transition-colors text-sm">
                  Testimonials
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-cream-light hover:text-bloom transition-colors text-sm">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-bloom font-sub font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-bloom" />
                <a
                  href={`tel:${process.env.NEXT_PUBLIC_SACCO_PHONE || '+254757701852'}`}
                  className="text-cream-light hover:text-bloom transition-colors text-sm">
                  {process.env.NEXT_PUBLIC_SACCO_PHONE || '+254 757 701 852'}
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-bloom" />
                <a
                  href="mailto:hyperflorasacco@gmail.com"
                  className="text-cream-light hover:text-bloom transition-colors text-sm">
                  hyperflorasacco@gmail.com
                </a>
              </li>
            </ul>

            <div className="mt-4 flex space-x-3">
              <a
                href="#"
                aria-label="Facebook"
                className="p-2 rounded-full bg-bloom/20 hover:bg-bloom transition-colors">
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="p-2 rounded-full bg-bloom/20 hover:bg-bloom transition-colors">
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-bloom/20 text-center">
          <p className="text-cream-light text-sm">
            © {currentYear} Hyperflora Regulated NWDT Society Ltd. All rights reserved.{' '}
            <a 
              href="https://auinnovation.co.ke/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-bloom hover:text-bloom-light transition-colors"
            >
              Powered by AU Innovation
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
