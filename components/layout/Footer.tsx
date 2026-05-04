'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  FaWhatsapp,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
} from 'react-icons/fa'
import {
  FiPhone,
  FiMail,
  FiMapPin,
  FiArrowRight,
} from 'react-icons/fi'

const propertyTypes = [
  { label: 'Plots', href: '/properties?type=plot' },
  { label: 'Flats & Apartments', href: '/properties?type=flat' },
  { label: 'Villas', href: '/properties?type=villa' },
  { label: 'Commercial', href: '/properties?type=commercial' },
]

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
  { label: 'Admin', href: '/admin' },
]

const areas = [
  'Shankar Nagar',
  'VIP Road',
  'Telibandha',
  'Avanti Vihar',
  'New Rajendra Nagar',
  'Pachpedi Naka',
  'Fafadih',
  'Ring Road No. 1',
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative bg-navy overflow-hidden">
      {/* Subtle background accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gold/8 rounded-full blur-3xl" />
        <div className="absolute -top-20 -right-20 w-60 h-60 bg-gold/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-6">
              {/* White version of logo for dark footer */}
              <div className="flex items-center gap-3 group">
                <div className="w-10 h-10 bg-gold/15 border border-gold/30 rounded-lg flex items-center justify-center">
                  <span className="font-heading font-bold text-xl text-gold">RE</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-heading text-xl font-bold text-white leading-none">Raipur</span>
                  <span className="font-heading text-xl font-bold text-gold leading-none">Estates</span>
                </div>
              </div>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Raipur&apos;s most trusted real estate consultancy. We help you find the perfect
              property — plots, flats, villas, and commercial spaces.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {[
                { icon: FaWhatsapp, href: 'https://wa.me/919993053058', color: '#25D366' },
                { icon: FaFacebookF, href: '#', color: '#1877F2' },
                { icon: FaInstagram, href: '#', color: '#E4405F' },
                { icon: FaYoutube, href: '#', color: '#FF0000' },
                { icon: FaLinkedinIn, href: '#', color: '#0A66C2' },
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -2 }}
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-white/50 hover:text-white transition-colors"
                  style={{
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.1)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = social.color + '25'
                    e.currentTarget.style.borderColor = social.color + '60'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.06)'
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'
                  }}
                >
                  <social.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Properties */}
          <div>
            <h4 className="font-heading font-semibold text-white mb-5 text-lg">Properties</h4>
            <div className="gold-divider mb-5" />
            <ul className="space-y-3">
              {propertyTypes.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="flex items-center gap-2 text-white/55 hover:text-gold transition-colors text-sm group"
                  >
                    <FiArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -ml-2 group-hover:ml-0 transition-all duration-300" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h4 className="font-heading font-semibold text-white mb-4 mt-6 text-lg">Quick Links</h4>
            <div className="gold-divider mb-4" />
            <ul className="space-y-3">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="flex items-center gap-2 text-white/55 hover:text-gold transition-colors text-sm group"
                  >
                    <FiArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -ml-2 group-hover:ml-0 transition-all duration-300" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Areas We Serve */}
          <div>
            <h4 className="font-heading font-semibold text-white mb-5 text-lg">Areas We Serve</h4>
            <div className="gold-divider mb-5" />
            <ul className="space-y-3">
              {areas.map((area) => (
                <li key={area}>
                  <Link
                    href={`/properties?location=${encodeURIComponent(area)}`}
                    className="flex items-center gap-2 text-white/55 hover:text-gold transition-colors text-sm group"
                  >
                    <FiMapPin className="w-3.5 h-3.5 text-gold/40 group-hover:text-gold transition-colors" />
                    {area}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-white mb-5 text-lg">Get in Touch</h4>
            <div className="gold-divider mb-5" />

            <div className="space-y-4 mb-6">
              <a
                href="tel:9993053058"
                className="flex items-start gap-3 text-white/55 hover:text-gold transition-colors group"
              >
                <div className="w-8 h-8 bg-gold/10 border border-gold/20 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-gold/20 transition-colors">
                  <FiPhone className="w-4 h-4 text-gold" />
                </div>
                <div>
                  <p className="text-xs text-white/35 mb-0.5">Call Us</p>
                  <p className="text-sm font-medium">+91 9993053058</p>
                </div>
              </a>

              <a
                href="mailto:raipurestates2026@gmail.com"
                className="flex items-start gap-3 text-white/55 hover:text-gold transition-colors group"
              >
                <div className="w-8 h-8 bg-gold/10 border border-gold/20 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-gold/20 transition-colors">
                  <FiMail className="w-4 h-4 text-gold" />
                </div>
                <div>
                  <p className="text-xs text-white/35 mb-0.5">Email Us</p>
                  <p className="text-sm font-medium">raipurestates2026@gmail.com</p>
                </div>
              </a>

              <div className="flex items-start gap-3 text-white/55">
                <div className="w-8 h-8 bg-gold/10 border border-gold/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FiMapPin className="w-4 h-4 text-gold" />
                </div>
                <div>
                  <p className="text-xs text-white/35 mb-0.5">Office</p>
                  <p className="text-sm">Raipur, Chhattisgarh, India</p>
                </div>
              </div>
            </div>

            <a
              href="https://wa.me/919993053058?text=Hi, I need a free property consultation"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-semibold text-sm text-white bg-[#25D366] hover:bg-[#1FB958] transition-all duration-300 shadow-lg"
            >
              <FaWhatsapp className="w-5 h-5" />
              Free Consultation on WhatsApp
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-sm text-center md:text-left">
              &copy; {currentYear} Raipur Estates. All rights reserved. |{' '}
              <span className="text-gold">Raipur, Chhattisgarh</span>
            </p>
            <div className="flex items-center gap-6 text-sm text-white/40">
              <Link href="/privacy" className="hover:text-gold transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-gold transition-colors">
                Terms of Service
              </Link>
              <Link href="/sitemap.xml" className="hover:text-gold transition-colors">
                Sitemap
              </Link>
            </div>
          </div>
          <p className="text-center text-xs text-white/25 mt-4">
            Designed & Developed with care for Raipur&apos;s premium real estate market
          </p>
        </div>
      </div>
    </footer>
  )
}
