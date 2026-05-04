import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import StatsSection from '@/components/home/StatsSection'
import {
  FiAward, FiTarget, FiHeart, FiShield, FiArrowRight, FiPhone,
} from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'

export const metadata: Metadata = {
  title: 'About Us | Raipur Estates — Trusted Real Estate Consultancy',
  description:
    'Learn about Raipur Estates — 10+ years of experience in Raipur real estate. Meet our team, our story, and our commitment to helping you find your dream property.',
}

const values = [
  {
    icon: FiShield,
    title: 'Transparency',
    desc: 'We believe in complete transparency — no hidden charges, no misleading information. What you see is what you get.',
  },
  {
    icon: FiHeart,
    title: 'Client First',
    desc: 'Every decision we make is centered around your best interests. Your dream is our mission.',
  },
  {
    icon: FiTarget,
    title: 'Precision',
    desc: 'We match you with properties that precisely fit your needs, budget, and lifestyle.',
  },
  {
    icon: FiAward,
    title: 'Excellence',
    desc: 'From our listings to our service, we maintain the highest standards of quality in everything we do.',
  },
]

const team = [
  {
    name: 'Arjun',
    role: 'Founder & Lead Consultant',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&q=80&fit=crop',
    bio: 'With 10+ years in Raipur real estate, Arjun has helped 500+ families find their perfect home. His deep market knowledge and client-first approach set Raipur Estates apart.',
    phone: '9993053058',
  },
]

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-dark">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 bg-dark-card relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-gold/3 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-4 py-1.5 text-xs font-semibold tracking-widest text-gold uppercase border border-gold/30 rounded-full mb-6">
                Our Story
              </span>
              <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                Raipur&apos;s Most{' '}
                <span className="text-gold-gradient">Trusted</span>
                <br />
                Real Estate Consultancy
              </h1>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                Founded in 2015 by Arjun, Raipur Estates was built on a simple promise: to make
                real estate simple, transparent, and rewarding for every client. What started as
                a one-person operation has grown into Raipur&apos;s most recommended property firm.
              </p>
              <p className="text-gray-400 leading-relaxed mb-8">
                We specialize in premium plots, luxury villas, modern flats, and high-return
                commercial spaces across Raipur. Our 500+ satisfied clients speak for our legacy
                of trust and excellence.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/properties"
                  className="group flex items-center gap-2 px-6 py-3 bg-gold hover:bg-gold-light text-dark font-semibold rounded-xl transition-all shadow-gold text-sm"
                >
                  View Properties
                  <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <a
                  href="tel:9993053058"
                  className="flex items-center gap-2 px-6 py-3 border border-gold/30 text-gold hover:bg-gold/10 rounded-xl transition-all text-sm"
                >
                  <FiPhone className="w-4 h-4" />
                  +91 9993053058
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden aspect-square max-w-md mx-auto">
                <Image
                  src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=90"
                  alt="Raipur Estates Office"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/60 to-transparent" />
              </div>

              {/* Floating card */}
              <div className="absolute -bottom-4 -left-4 sm:-left-8 p-4 bg-dark-card border border-gold/20 rounded-2xl shadow-luxury">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gold/10 border border-gold/20 rounded-xl flex items-center justify-center">
                    <span className="text-gold text-lg font-heading font-bold">10+</span>
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">Years of Trust</p>
                    <p className="text-gray-400 text-xs">Est. 2015</p>
                  </div>
                </div>
              </div>

              <div className="absolute -top-4 -right-4 sm:-right-8 p-4 bg-dark-card border border-gold/20 rounded-2xl shadow-luxury">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gold/10 border border-gold/20 rounded-xl flex items-center justify-center">
                    <span className="text-gold text-lg font-heading font-bold">500+</span>
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">Happy Clients</p>
                    <p className="text-gray-400 text-xs">And counting</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <StatsSection />

      {/* Values */}
      <section className="py-20 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 text-xs font-semibold tracking-widest text-gold uppercase border border-gold/30 rounded-full mb-4">
              What We Stand For
            </span>
            <h2 className="font-heading text-4xl font-bold text-white">
              Our Core <span className="text-gold-gradient">Values</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div
                key={v.title}
                className="p-6 rounded-2xl bg-dark-card border border-dark-border hover:border-gold/30 transition-all duration-300 text-center group"
              >
                <div className="w-12 h-12 bg-gold/10 border border-gold/20 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <v.icon className="w-6 h-6 text-gold" />
                </div>
                <h3 className="font-heading text-lg font-bold text-white mb-3">{v.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-dark-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 text-xs font-semibold tracking-widest text-gold uppercase border border-gold/30 rounded-full mb-4">
              Leadership
            </span>
            <h2 className="font-heading text-4xl font-bold text-white">
              Meet <span className="text-gold-gradient">Our Team</span>
            </h2>
          </div>
          <div className="flex justify-center">
            {team.map((member) => (
              <div
                key={member.name}
                className="max-w-sm w-full p-6 rounded-2xl bg-dark border border-dark-border hover:border-gold/30 transition-all duration-300 text-center"
              >
                <div className="relative w-32 h-32 rounded-full overflow-hidden mx-auto mb-5 ring-4 ring-gold/20">
                  <Image src={member.image} alt={member.name} fill className="object-cover" />
                </div>
                <h3 className="font-heading text-xl font-bold text-white mb-1">{member.name}</h3>
                <p className="text-gold text-sm font-medium mb-4">{member.role}</p>
                <p className="text-gray-400 text-sm leading-relaxed mb-5">{member.bio}</p>
                <div className="flex gap-3 justify-center">
                  <a
                    href={`tel:${member.phone}`}
                    className="flex items-center gap-2 px-4 py-2 border border-gold/30 text-gold hover:bg-gold/10 rounded-lg text-sm transition-all"
                  >
                    <FiPhone className="w-4 h-4" />
                    Call
                  </a>
                  <a
                    href={`https://wa.me/91${member.phone}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-[#25D366]/10 border border-[#25D366]/30 text-[#25D366] rounded-lg text-sm transition-all hover:bg-[#25D366]/20"
                  >
                    <FaWhatsapp className="w-4 h-4" />
                    WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-gradient-to-r from-dark-elevated to-dark-card border-t border-dark-border">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Work With <span className="text-gold-gradient">Raipur&apos;s Best?</span>
          </h2>
          <p className="text-gray-400 mb-8">
            Get a free property consultation today. No fees, no pressure — just expert guidance.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="px-8 py-4 bg-gold hover:bg-gold-light text-dark font-semibold rounded-xl transition-all shadow-gold"
            >
              Contact Us Today
            </Link>
            <a
              href="https://wa.me/919993053058"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-8 py-4 border border-[#25D366]/40 text-[#25D366] hover:bg-[#25D366]/10 rounded-xl transition-all font-semibold"
            >
              <FaWhatsapp className="w-5 h-5" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
