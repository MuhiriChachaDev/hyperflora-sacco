'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, X, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '/', label: 'Home' },
  { 
    label: 'Who We Are',
    dropdown: [
      { href: '/about', label: 'About Us' },
      { href: '/leadership', label: 'Leadership' },
    ]
  },
  { href: '/membership', label: 'Membership' },
  { 
    label: 'Our Services',
    dropdown: [
      { href: '/savings', label: 'Savings' },
      { href: '/loans', label: 'Loans Product' },
    ]
  },
  { href: '/faqs', label: 'FAQs' },
  { href: '/news', label: 'News' },
  { href: '/contact', label: 'Contact Us' },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md'
          : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Image
              src="/logo.png"
              alt="Hyperflora SACCO"
              width={180}
              height={60}
              className="h-12 w-auto rounded-md"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link, index) => (
              link.dropdown ? (
                <div
                  key={index}
                  className="relative group"
                >
                  <button className="px-3 py-2 rounded-md text-sm font-medium text-forest hover:bg-forest/10 hover:text-forest-light transition-colors flex items-center">
                    {link.label}
                    <ChevronDown className="ml-1 h-4 w-4" />
                  </button>
                  <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    <div className="w-48 bg-white rounded-md shadow-lg py-1 border border-forest/10">
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="block px-4 py-2 text-sm text-forest hover:bg-forest/10 hover:text-forest-light transition-colors"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href!}
                  className="px-3 py-2 rounded-md text-sm font-medium text-forest hover:bg-forest/10 hover:text-forest-light transition-colors"
                >
                  {link.label}
                </Link>
              )
            ))}
          </div>

          {/* Desktop CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-3">
            <Button variant="outline" size="sm" asChild>
              <a href="https://memberportal.hyperflorasacco.com:7000/" target="_blank" rel="noopener noreferrer">
                Member Login
              </a>
            </Button>
            <Button variant="gold" size="sm" asChild>
              <Link href="/membership">Join Us</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-md text-forest hover:bg-forest/10"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-forest/10">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map((link, index) => (
              link.dropdown ? (
                <div key={index}>
                  <div className="px-3 py-2 text-base font-medium text-forest">
                    {link.label}
                  </div>
                  <div className="pl-6 space-y-1">
                    {link.dropdown.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block px-3 py-2 rounded-md text-sm text-forest hover:bg-forest/10"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href!}
                  className="block px-3 py-2 rounded-md text-base font-medium text-forest hover:bg-forest/10"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              )
            ))}
            <div className="pt-4 space-y-2">
              <Button variant="outline" className="w-full" asChild>
                <a href="https://memberportal.hyperflorasacco.com:7000/" target="_blank" rel="noopener noreferrer">
                  Member Login
                </a>
              </Button>
              <Button variant="gold" className="w-full" asChild>
                <Link href="/membership">Join Us</Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
