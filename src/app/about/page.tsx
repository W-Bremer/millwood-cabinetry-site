import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import PageHero from '@/components/PageHero'
import BreadcrumbSchema from '@/components/BreadcrumbSchema'

export const metadata: Metadata = {
  title: 'About Millwood Cabinetry — Springfield MO\'s Luxury Cabinet Makers',
  description:
    'Meet the artisans behind Millwood Cabinetry. 20+ years of experience crafting luxury custom cabinets in Springfield, MO. Premium materials, white-glove service, lifetime partnership.',
  alternates: {
    canonical: 'https://millwood-cabinetry.com/about/',
  },
  openGraph: {
    title: 'About Millwood Cabinetry — Springfield MO\'s Luxury Cabinet Makers',
    description:
      'Meet the artisans behind Millwood Cabinetry. 20+ years crafting luxury custom cabinets in Springfield, MO.',
    url: 'https://millwood-cabinetry.com/about/',
  },
}

const process_steps = [
  {
    num: '01',
    title: 'Inspiration & Discovery',
    desc: 'It starts with you. We dive deep into your ideas, needs, style preferences, and budget during a one-on-one design meeting. Bring your dreams, photos, or just an open mind – we\'re here to listen and inspire.',
  },
  {
    num: '02',
    title: 'Design & Visualization',
    desc: 'Our designers translate your vision into detailed sketches and immersive 3D renderings. We refine the design together, ensuring every detail – from wood species and hardware to layout and functionality – is perfect before we craft a single piece.',
  },
  {
    num: '03',
    title: 'Masterful Fabrication',
    desc: 'With your design approved, our skilled artisans take over in our Springfield workshop. Using state-of-the-art equipment alongside traditional handcrafting techniques, we meticulously build your cabinetry with precision and pride.',
  },
  {
    num: '04',
    title: 'Finishing Excellence',
    desc: 'We apply premium finishes that enhance the natural beauty of the wood and provide lasting protection. Our finishes are not just durable; they are the final touch that brings your cabinetry to life.',
  },
  {
    num: '05',
    title: 'Professional Installation & Unveiling',
    desc: 'Our experienced installation team ensures your cabinetry fits flawlessly and functions perfectly. We treat your home with respect, leaving the space clean and ready for you to enjoy your stunning new surroundings.',
  },
]

export default function About() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: 'Home', href: '/' }, { name: 'About Us' }]} />
      <PageHero
        title="About Us"
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'About Us' },
        ]}
      />

      {/* About Intro */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-gray-500 mb-3">About Millwood Cabinetry</p>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Where Craftsmanship Meets Vision
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  At Millwood Cabinetry, our passion is creating spaces that embody refined living and exceptional design. Based in Springfield, MO, we blend the artistry of traditional woodworking with modern innovation to deliver custom cabinetry solutions that elevate homes and delight clients.
                </p>
                <p>
                  We believe luxury is defined by the details. From the first conversation to the final install, every project is guided by a commitment to <strong className="text-gray-900">excellence</strong>, <strong className="text-gray-900">integrity</strong>, and <strong className="text-gray-900">collaboration</strong>. Each piece is handcrafted by skilled artisans, using only the highest quality materials, finishes, and hardware—ensuring that your cabinetry stands the test of time in both beauty and performance.
                </p>
              </div>
              <Link
                href="/contact/"
                className="inline-flex items-center mt-8 px-8 py-3 bg-[#1a1a1a] text-white font-semibold rounded-full hover:bg-black transition-colors"
              >
                Contact Us
              </Link>
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden">
                <Image
                  src="/images/gallery/veto 2.jpg"
                  alt="Luxury living room with custom built-in cabinetry by Millwood"
                  width={800}
                  height={600}
                  className="object-cover w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 lg:py-28 bg-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-white/50 mb-3">Our Services</p>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Uncompromising Craftsmanship & Quality
              </h2>
              <p className="text-white/70 leading-relaxed mb-10">
                Our artisans, engineers, and designers average over 20 years of experience, crafting cabinetry as enduring as it is elegant. We continually upgrade our tools and techniques, invest in quality control at every stage, and commit fully to each unique commission.
              </p>
              <div className="grid sm:grid-cols-2 gap-6">
                {[
                  { title: 'Custom Kitchen Cabinets', desc: 'Fit every inch to you', href: '/service/kitchen-cabinets/' },
                  { title: 'Bathroom Vanities', desc: 'Luxurious vanities for you', href: '/service/bathroom-vanity/' },
                  { title: 'Custom Storage Solutions', desc: 'Walk-in closets, built-ins', href: '/service/custom-storage-solutions/' },
                  { title: 'Slab Countertops', desc: 'Surfaces of distinction', href: '/services/' },
                ].map((item) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors"
                  >
                    <h3 className="text-white font-semibold mb-1">{item.title}</h3>
                    <p className="text-white/60 text-sm">{item.desc}</p>
                  </Link>
                ))}
              </div>
              <Link
                href="/contact/"
                className="inline-flex items-center mt-10 px-8 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-colors"
              >
                Discuss a Project
              </Link>
            </div>
            <div className="rounded-2xl overflow-hidden">
              <Image
                src="/images/gallery/DR HCH.jpg"
                alt="Custom kitchen cabinetry by Millwood"
                width={800}
                height={900}
                className="object-cover w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Teaser */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-gray-500 mb-3">Our Gallery</p>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Living Proof of Distinction
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                Every space we transform is a testament to our craftsmanship and your unique vision. Explore a curated selection of our finest custom projects—gourmet kitchens, spa-inspired vanities, artistic built-ins, and breathtaking stone countertops—all designed to harmonize style with substance.
              </p>
              <Link
                href="/gallery/"
                className="inline-flex items-center px-8 py-3 bg-[#1a1a1a] text-white font-semibold rounded-full hover:bg-black transition-colors"
              >
                View Gallery
              </Link>
            </div>
            <div className="rounded-2xl overflow-hidden">
              <Image
                src="/images/gallery/417 build 1.jpg"
                alt="Custom kitchen beverage station cabinetry"
                width={800}
                height={600}
                className="object-cover w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 lg:py-28 bg-[#f7f7f7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.2em] text-gray-500 mb-3">Our Process</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              The Millwood Process: Your Vision, Realized Step-by-Step
            </h2>
          </div>
          <div className="space-y-8 max-w-4xl mx-auto">
            {process_steps.map((step) => (
              <div key={step.num} className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-14 h-14 bg-[#1a1a1a] rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm">{step.num}</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/contact/"
              className="inline-flex items-center px-8 py-3 bg-[#1a1a1a] text-white font-semibold rounded-full hover:bg-black transition-colors"
            >
              Let&apos;s Discuss Your Project
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 overflow-hidden">
        <Image
          src="/images/gallery/ap siler.jpg"
          alt="Rustic beam kitchen with custom Millwood cabinets"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-white/60 mb-3">Your Best Choice</p>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">
            Ready to Transform Your Space?
          </h2>
          <Link
            href="/contact/"
            className="inline-flex items-center px-10 py-4 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-colors text-lg"
          >
            Start Your Project
          </Link>
        </div>
      </section>
    </>
  )
}
