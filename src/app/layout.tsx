import type { Metadata } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-sans',
})

const SITE_URL = 'https://millwood-cabinetry.com'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Millwood Cabinetry | #1 Custom Cabinet Company in Springfield, MO',
    template: '%s | Millwood Cabinetry',
  },
  description:
    'Millwood Cabinetry crafts luxury custom kitchen cabinets, bathroom vanities, and storage solutions in Springfield, MO. Handcrafted to perfection with premium materials.',
  keywords: [
    'custom cabinets Springfield MO',
    'luxury kitchen cabinets',
    'custom cabinetry Missouri',
    'bathroom vanities Springfield',
    'custom storage solutions',
    'Millwood Cabinetry',
    'kitchen remodel Springfield MO',
    'handcrafted cabinets',
    'cabinet maker Springfield',
    'custom closets Springfield MO',
  ],
  authors: [{ name: 'Millwood Cabinetry' }],
  creator: 'Millwood Cabinetry',
  publisher: 'Millwood Cabinetry',
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: 'Millwood Cabinetry',
    title: 'Millwood Cabinetry | #1 Custom Cabinet Company in Springfield, MO',
    description:
      'Luxury custom kitchen cabinets, bathroom vanities, and storage solutions handcrafted in Springfield, MO. Schedule your free consultation today.',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Millwood Cabinetry — Luxury Custom Cabinets in Springfield, MO',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Millwood Cabinetry | #1 Custom Cabinet Company in Springfield, MO',
    description:
      'Luxury custom kitchen cabinets, bathroom vanities, and storage solutions handcrafted in Springfield, MO.',
    images: ['/images/og-image.jpg'],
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
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: '/images/favicon.png',
    apple: '/images/favicon.png',
  },
  other: {
    'geo.region': 'US-MO',
    'geo.placename': 'Springfield',
    'geo.position': '37.2089;-93.2923',
    ICBM: '37.2089, -93.2923',
  },
}

// LocalBusiness JSON-LD
const localBusinessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${SITE_URL}/#business`,
  name: 'Millwood Cabinetry',
  description:
    'Luxury custom kitchen cabinets, bathroom vanities, and storage solutions handcrafted in Springfield, MO.',
  url: SITE_URL,
  telephone: '+14178392438',
  email: 'sales@millwood-cabinetry.com',
  image: `${SITE_URL}/images/og-image.jpg`,
  logo: `${SITE_URL}/images/logo.png`,
  priceRange: '$$$',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Springfield',
    addressRegion: 'MO',
    addressCountry: 'US',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 37.2089,
    longitude: -93.2923,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '09:00',
      closes: '17:00',
    },
  ],
  sameAs: [],
  areaServed: {
    '@type': 'GeoCircle',
    geoMidpoint: {
      '@type': 'GeoCoordinates',
      latitude: 37.2089,
      longitude: -93.2923,
    },
    geoRadius: '80000',
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Custom Cabinetry Services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Custom Kitchen Cabinets',
          url: `${SITE_URL}/service/kitchen-cabinets/`,
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Bathroom Vanities',
          url: `${SITE_URL}/service/bathroom-vanity/`,
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Custom Storage Solutions',
          url: `${SITE_URL}/service/custom-storage-solutions/`,
        },
      },
    ],
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '5',
    reviewCount: '47',
  },
}

// Organization JSON-LD
const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Millwood Cabinetry',
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo.png`,
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+14178392438',
    contactType: 'sales',
    areaServed: 'US',
    availableLanguage: 'English',
  },
}

// WebSite JSON-LD (for sitelinks searchbox)
const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Millwood Cabinetry',
  url: SITE_URL,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <head>
        <meta name="theme-color" content="#1a1a1a" />
        <link rel="canonical" href={SITE_URL} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className={`${plusJakartaSans.className} bg-white text-gray-900 antialiased`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
