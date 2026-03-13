import type { Metadata } from 'next'
import PageHero from '@/components/PageHero'
import GalleryGrid from '@/components/GalleryGrid'
import BreadcrumbSchema from '@/components/BreadcrumbSchema'

export const metadata: Metadata = {
  title: 'Custom Cabinetry Gallery — Kitchen & Bathroom Projects | Millwood Cabinetry',
  description:
    'Browse 35+ custom cabinetry projects by Millwood Cabinetry in Springfield, MO. See our handcrafted kitchen cabinets, bathroom vanities, hickory builds, and luxury storage solutions.',
  alternates: {
    canonical: 'https://millwood-cabinetry.com/gallery/',
  },
  openGraph: {
    title: 'Custom Cabinetry Gallery | Millwood Cabinetry',
    description:
      'Browse 35+ custom cabinetry projects handcrafted in Springfield, MO.',
    url: 'https://millwood-cabinetry.com/gallery/',
  },
}

const galleryImages = [
  // 417 build group
  { src: '/images/gallery/417 build.jpg', alt: 'Custom kitchen cabinets - 417 Build project by Millwood Cabinetry Springfield MO', group: '417 Build' },
  { src: '/images/gallery/417 build 1.jpg', alt: 'Handcrafted cabinetry detail - 417 Build custom kitchen', group: '417 Build' },
  { src: '/images/gallery/417 build 2.jpg', alt: 'Premium cabinet finish - 417 Build Springfield MO project', group: '417 Build' },
  { src: '/images/gallery/417 build 3.jpg', alt: 'Custom cabinet hardware and joinery - 417 Build', group: '417 Build' },
  { src: '/images/gallery/417 build 4.jpg', alt: 'Luxury kitchen cabinetry installation - 417 Build', group: '417 Build' },
  { src: '/images/gallery/417 build 5.jpg', alt: 'Bespoke kitchen storage solution - 417 Build project', group: '417 Build' },
  { src: '/images/gallery/417 build 6.jpg', alt: 'Custom built kitchen island cabinets - 417 Build', group: '417 Build' },
  // DR HCH group
  { src: '/images/gallery/DR HCH.jpg', alt: 'Custom luxury cabinetry - DR HCH project by Millwood Cabinetry', group: 'DR HCH' },
  { src: '/images/gallery/DR HCH 1.jpg', alt: 'Handcrafted cabinet details - DR HCH Springfield MO', group: 'DR HCH' },
  { src: '/images/gallery/DR HCH 2.jpg', alt: 'Premium wood cabinetry finish - DR HCH build', group: 'DR HCH' },
  { src: '/images/gallery/DR HCH 3.jpg', alt: 'Custom built-in cabinetry - DR HCH project', group: 'DR HCH' },
  // ap siler group
  { src: '/images/gallery/ap siler.jpg', alt: 'Custom bathroom vanity - AP Siler project by Millwood Cabinetry', group: 'AP Siler' },
  { src: '/images/gallery/ap siler 1.jpg', alt: 'Luxury vanity cabinetry detail - AP Siler Springfield MO', group: 'AP Siler' },
  { src: '/images/gallery/ap siler 2.jpg', alt: 'Handcrafted custom cabinets - AP Siler build', group: 'AP Siler' },
  { src: '/images/gallery/ap siler 3.jpg', alt: 'Premium cabinetry craftsmanship - AP Siler project', group: 'AP Siler' },
  { src: '/images/gallery/ap siler 4.jpg', alt: 'Bespoke cabinet installation - AP Siler custom build', group: 'AP Siler' },
  // hickory group
  { src: '/images/gallery/hickory.jpg', alt: 'Custom hickory wood kitchen cabinets by Millwood Cabinetry Springfield MO', group: 'Hickory' },
  { src: '/images/gallery/hickory 1.jpg', alt: 'Hickory cabinet grain detail - handcrafted in Springfield MO', group: 'Hickory' },
  { src: '/images/gallery/hickory 2.jpg', alt: 'Natural hickory cabinetry finish - Millwood custom build', group: 'Hickory' },
  { src: '/images/gallery/hickory 3.jpg', alt: 'Hickory wood custom kitchen installation', group: 'Hickory' },
  { src: '/images/gallery/hickory 4.jpg', alt: 'Premium hickory cabinet hardware and joinery', group: 'Hickory' },
  { src: '/images/gallery/hickory 5.jpg', alt: 'Luxury hickory cabinetry - complete kitchen project', group: 'Hickory' },
  // veto group
  { src: '/images/gallery/veto.jpg', alt: 'Modern custom cabinetry - Veto project by Millwood Cabinetry', group: 'Veto' },
  { src: '/images/gallery/veto 1.jpg', alt: 'Contemporary kitchen cabinets - Veto build Springfield MO', group: 'Veto' },
  { src: '/images/gallery/veto 2.jpg', alt: 'Custom cabinet design detail - Veto luxury build', group: 'Veto' },
  { src: '/images/gallery/veto 3.jpg', alt: 'Handcrafted cabinetry installation - Veto project', group: 'Veto' },
  { src: '/images/gallery/veto 4.jpg', alt: 'Premium kitchen storage - Veto custom cabinets', group: 'Veto' },
  { src: '/images/gallery/veto 5.jpg', alt: 'Luxury kitchen cabinet finish - Veto Springfield MO', group: 'Veto' },
  { src: '/images/gallery/veto 6.jpg', alt: 'Bespoke cabinetry craftsmanship - Veto build', group: 'Veto' },
  { src: '/images/gallery/veto 7.jpg', alt: 'Custom cabinet hardware detail - Veto project', group: 'Veto' },
  { src: '/images/gallery/veto 8.jpg', alt: 'Millwood artisan cabinetry - Veto kitchen installation', group: 'Veto' },
  { src: '/images/gallery/veto 9.jpg', alt: 'Premium cabinet joinery - Veto custom kitchen', group: 'Veto' },
  { src: '/images/gallery/veto 10.jpg', alt: 'Luxury custom island cabinets - Veto build', group: 'Veto' },
  { src: '/images/gallery/veto 11.jpg', alt: 'Handcrafted pantry cabinetry - Veto Springfield MO project', group: 'Veto' },
  { src: '/images/gallery/veto 12.jpg', alt: 'Custom built-in storage solution - Veto project by Millwood', group: 'Veto' },
]

export default function Gallery() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: 'Home', href: '/' }, { name: 'Gallery' }]} />
      <PageHero
        title="Gallery"
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Gallery' },
        ]}
      />

      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Work Speaks for Itself
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Browse through our collection of custom cabinetry projects. Each piece represents our commitment to quality, precision, and timeless design.
            </p>
          </div>
          <GalleryGrid images={galleryImages} />
        </div>
      </section>
    </>
  )
}
