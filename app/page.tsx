import type { Metadata } from 'next'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import HeroSection from '@/components/home/HeroSection'
import UrgencyBanner from '@/components/home/UrgencyBanner'
import StatsSection from '@/components/home/StatsSection'
import FeaturedProperties from '@/components/home/FeaturedProperties'
import WhyChooseUs from '@/components/home/WhyChooseUs'
import TestimonialsSection from '@/components/home/TestimonialsSection'
import CTASection from '@/components/home/CTASection'
import BlogPreview from '@/components/home/BlogPreview'

export const metadata: Metadata = {
  title: 'Raipur Estates | Premium Real Estate in Raipur, Chhattisgarh',
  description:
    'Find premium plots, flats, villas, and commercial properties in Raipur. Trusted real estate consultancy with 10+ years experience. Call: +91 9993053058',
  keywords: [
    'real estate raipur',
    'property in raipur',
    'plots raipur',
    'flats raipur',
    'villas raipur',
    'buy property raipur chhattisgarh',
  ],
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-cream">
      <Navbar />
      <HeroSection />
      <UrgencyBanner />
      <StatsSection />
      <FeaturedProperties />
      <WhyChooseUs />
      <TestimonialsSection />
      <CTASection />
      <BlogPreview />
      <Footer />
    </main>
  )
}
