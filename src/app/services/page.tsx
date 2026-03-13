import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import PageHero from '@/components/PageHero'

export const metadata: Metadata = {
  title: 'Custom Cabinetry Services — Kitchen Cabinets, Vanities & Storage | Millwood',
  description:
    'Explore Millwood Cabinetry\'s custom services: kitchen cabinets, bathroom vanities, and built-in storage solutions. Handcrafted with premium materials in Springfield, MO. Free consultations available.',
  alternates: {
    canonical: 'https://millwood-cabinetry.com/services/',
  },
  openGraph: {
    title: 'Custom Cabinetry Services | Millwood Cabinetry Springfield MO',
    description: 'Kitchen cabinets, bathroom vanities, and custom storage solutions handcrafted in Springfield, MO.',
    url: 'https://millwood-cabinetry.com/services/',
  },
}

const services = [
  {
    title: 'Kitchen Cabinets',
    description: 'Experience premium cabinetry handcrafted to your lifestyle—flawless fit and personalized design for gourmet kitchens that inspire.',
    image: '/images/gallery/DR HCH.jpg',
    href: '/service/kitchen-cabinets/',
  },
  {
    title: 'Bathroom Vanity',
    description: 'Transform your bathroom with bespoke vanities—contemporary elegance tailored exclusively for you, from powder rooms to master baths.',
    image: '/images/gallery/veto 9.jpg',
    href: '/service/bathroom-vanity/',
  },
  {
    title: 'Custom Storage Solutions',
    description: 'Maximize every space with custom storage—walk-in closets, built-ins, and organizational systems engineered for effortless living.',
    image: '/images/gallery/veto.jpg',
    href: '/service/custom-storage-solutions/',
  },
]

const steps = [
  {
    num: '01',
    title: 'We Visit You at Home',
    desc: 'Schedule a complimentary in-home consultation where we measure, brainstorm, and translate your lifestyle into custom cabinetry goals together.',
  },
  {
    num: '02',
    title: 'We Design & Quote',
    desc: 'We will use the measurements we took of your space to put together preliminary designs...until perfection feels inevitable for you.',
  },
  {
    num: '03',
    title: 'We Craft & Install with Care',
    desc: 'Our artisans craft, finish, and white-glove install your cabinetry, then conduct a walkthrough ensuring satisfaction guaranteed.',
  },
]

export default function Services() {
  return (
    <>
      <PageHero
        title="Our Services"
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Our Services' },
        ]}
      />

      {/* Services Grid */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.2em] text-gray-500 mb-3">Our Services</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
              We provide more than just quality services
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service) => (
              <Link
                key={service.title}
                href={service.href}
                className="group bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">{service.description}</p>
                  <span className="inline-flex items-center text-[#1a1a1a] text-sm font-semibold group-hover:gap-3 gap-2 transition-all">
                    Read more
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="py-20 lg:py-28 bg-[#f7f7f7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.2em] text-gray-500 mb-3">How We Work</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              3 Easy Steps to Get Bespoke Cabinets
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step) => (
              <div key={step.num} className="bg-white rounded-2xl p-8 shadow-sm text-center">
                <div className="w-16 h-16 bg-[#1a1a1a] rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-white font-bold text-lg">{step.num}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 lg:py-28 bg-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-sm uppercase tracking-[0.2em] text-white/50 mb-3">Why Choose Us</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Why Millwood? The Art of Exceptional Cabinetry
            </h2>
            <p className="text-white/70 leading-relaxed mb-10">
              At Millwood Cabinetry, artistry and performance converge to create more than storage—they create daily experiences of effortlessly lived-in luxury. The result is cabinetry that not only turns heads at reveal day but also stands the test of time, trends, and life&apos;s beautiful messes—backed by a lifetime partnership that grows with your home.
            </p>
            <div className="grid sm:grid-cols-2 gap-6 max-w-lg mx-auto">
              <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                <h3 className="text-white font-semibold">Uncompromising Craftsmanship</h3>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                <h3 className="text-white font-semibold">White-Glove Experience</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 overflow-hidden">
        <Image
          src="/images/gallery/hickory 1.jpg"
          alt="Kitchen with stone fireplace by Millwood Cabinetry"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-white/60 mb-3">Your Best Choice</p>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">
            Ready to Transform Your Space?
          </h2>
          <Link
            href="/contact/"
            className="inline-flex items-center px-10 py-4 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-colors text-lg"
          >
            GET A QUOTE
          </Link>
        </div>
      </section>
    </>
  )
}
