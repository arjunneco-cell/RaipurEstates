import type { Metadata } from 'next'
import './globals.css'
import Analytics from '@/components/analytics/Analytics'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://raipurestates.com'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Raipur Estates | Premium Real Estate in Raipur, Chhattisgarh',
    template: '%s | Raipur Estates',
  },
  description:
    'Raipur Estates is a leading real estate consultancy in Raipur offering premium plots, flats, villas, and commercial properties. Find your dream property in Raipur, Chhattisgarh.',
  keywords: [
    'real estate in raipur',
    'property in raipur',
    'plots in raipur',
    'flats in raipur',
    'villas in raipur',
    'commercial property raipur',
    'raipur real estate consultancy',
    'property dealer raipur',
    'buy property raipur chhattisgarh',
    'new projects raipur',
    'raipur estates',
    'luxury homes raipur',
  ],
  authors: [{ name: 'Arjun', url: siteUrl }],
  creator: 'Raipur Estates',
  publisher: 'Raipur Estates',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: 'Raipur Estates',
    title: 'Raipur Estates | Premium Real Estate in Raipur',
    description:
      'Find your dream property in Raipur. Premium plots, flats, villas, and commercial spaces with Raipur Estates.',
    images: [
      {
        url: `${siteUrl}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: 'Raipur Estates - Premium Real Estate',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Raipur Estates | Premium Real Estate in Raipur',
    description: 'Find your dream property in Raipur with Raipur Estates.',
    images: [`${siteUrl}/og-image.jpg`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
  alternates: {
    canonical: siteUrl,
  },
}

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'RealEstateAgent',
  name: 'Raipur Estates',
  url: siteUrl,
  logo: `${siteUrl}/logo.png`,
  description:
    'Premium real estate consultancy in Raipur offering plots, flats, villas, and commercial properties.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Raipur',
    addressLocality: 'Raipur',
    addressRegion: 'Chhattisgarh',
    postalCode: '492001',
    addressCountry: 'IN',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+91-9993053058',
    contactType: 'sales',
    areaServed: 'IN',
    availableLanguage: ['English', 'Hindi'],
  },
  sameAs: [
    'https://wa.me/919993053058',
  ],
  openingHours: 'Mo-Sa 09:00-19:00',
  priceRange: '₹₹₹',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#FAF8F4" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="bg-cream text-navy antialiased">
        <Analytics />
        {children}
        <ToastContainer
          position="bottom-right"
          autoClose={4000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          theme="light"
          toastStyle={{
            background: '#FFFFFF',
            border: '1px solid rgba(229,221,208,0.9)',
            color: '#1B2B4B',
            boxShadow: '0 4px 20px rgba(27,43,75,0.1)',
          }}
        />
      </body>
    </html>
  )
}
