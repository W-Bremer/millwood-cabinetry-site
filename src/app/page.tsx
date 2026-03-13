import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import HeroSlider from '@/components/HeroSlider'

export const metadata: Metadata = {
  title: 'Millwood Cabinetry | #1 Custom Cabinet Company in Springfield, MO',
  description:
    'Millwood Cabinetry is Springfield, MO\'s premier custom cabinet maker. Handcrafted kitchen cabinets, bathroom vanities & storage solutions built with premium materials. Schedule your free consultation.',
  alternates: {
    canonical: 'https://millwood-cabinetry.com/',
  },
}

const services = [
  {
    title: 'Kitchen Cabinets',
    description: 'Experience premium cabinetry handcrafted to your lifestyle—flawless fit and personalized design.',
    image: '/images/gallery/DR HCH.jpg',
    href: '/service/kitchen-cabinets/',
  },
  {
    title: 'Bathroom Vanities',
    description: 'Transform your bathroom with bespoke vanities—contemporary elegance tailored exclusively for you.',
    image: '/images/gallery/veto 9.jpg',
    href: '/service/bathroom-vanity/',
  },
  {
    title: 'Custom Storage',
    description: 'Maximize every space with custom storage—engineered for effortless, inspiring living.',
    image: '/images/gallery/veto.jpg',
    href: '/service/custom-storage-solutions/',
  },
]

const projects = [
  { image: '/images/gallery/417 build.jpg', alt: 'Custom open-concept kitchen cabinets by Millwood Cabinetry Springfield MO' },
  { image: '/images/gallery/DR HCH.jpg', alt: 'Luxury styled kitchen cabinetry by Millwood Springfield MO' },
  { image: '/images/gallery/ap siler.jpg', alt: 'Rustic beam kitchen with custom cabinets Springfield MO' },
  { image: '/images/gallery/hickory.jpg', alt: 'Modern white and oak kitchen cabinets by Millwood Cabinetry' },
  { image: '/images/gallery/veto 9.jpg', alt: 'Custom bathroom vanity with freestanding tub Springfield Missouri' },
]

const process_steps = [
  {
    num: '01',
    title: 'Inspiration & Consultation',
    desc: 'It starts with you. We dive deep into your ideas, needs, style preferences, and budget during a personalized consultation.',
  },
  {
    num: '02',
    title: 'Design & Visualization',
    desc: 'Our designers translate your vision into detailed sketches and immersive 3D renderings, refining every detail together.',
  },
  {
    num: '03',
    title: 'Masterful Fabrication',
    desc: 'Our skilled artisans take over in our Springfield workshop, using state-of-the-art equipment alongside traditional handcrafting.',
  },
  {
    num: '04',
    title: 'Finishing Excellence',
    desc: 'We apply premium finishes that enhance the natural beauty of the wood and provide lasting protection.',
  },
  {
    num: '05',
    title: 'Professional Installation',
    desc: 'Our team ensures your cabinetry fits flawlessly, leaving the space clean and ready for you to enjoy.',
  },
]

export default function Home() {
  return (
    <>
      <HeroSlider />

      {/* Services Section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.2em] text-gray-500 mb-3">What We Do</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
              Our Services
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service) => (
              <Link
                key={service.title}
                href={service.href}
                className="group relative overflow-hidden rounded-2xl aspect-[3/4] block"
              >
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-2xl font-bold text-white mb-2">{service.title}</h3>
                  <p className="text-white/80 text-sm leading-relaxed">{service.description}</p>
                  <span className="inline-flex items-center mt-4 text-white text-sm font-medium group-hover:gap-3 gap-2 transition-all">
                    Learn More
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

      {/* Why Choose Millwood */}
      <section className="py-20 lg:py-28 bg-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-white/50 mb-3">Why Choose Us</p>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Why Millwood? The Art of Exceptional Cabinetry
              </h2>
              <p className="text-white/70 leading-relaxed mb-8">
                At Millwood Cabinetry, artistry and performance converge to create more than storage—they create daily experiences of effortlessly lived-in luxury. The result is cabinetry that not only turns heads at reveal day but also stands the test of time, trends, and life&apos;s beautiful messes.
              </p>
              <div className="grid sm:grid-cols-2 gap-6 mb-10">
                {[
                  { title: 'Uncompromising Craftsmanship', icon: '✦' },
                  { title: 'White-Glove Experience', icon: '✦' },
                  { title: 'Premium Materials', icon: '✦' },
                  { title: 'Lifetime Partnership', icon: '✦' },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-3">
                    <span className="text-gold text-lg mt-0.5">{item.icon}</span>
                    <span className="text-white/90 font-medium">{item.title}</span>
                  </div>
                ))}
              </div>
              <Link
                href="/about/"
                className="inline-flex items-center px-8 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-colors"
              >
                Learn More
              </Link>
            </div>
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="rounded-2xl overflow-hidden aspect-[3/4]">
                    <Image
                      src="/images/gallery/417 build.jpg"
                      alt="Custom open-concept kitchen by Millwood Cabinetry"
                      width={400}
                      height={533}
                      className="object-cover w-full h-full"
                    />
                  </div>
                  <div className="rounded-2xl overflow-hidden aspect-square">
                    <Image
                      src="/images/gallery/hickory.jpg"
                      alt="Modern white and oak custom kitchen cabinets"
                      width={400}
                      height={400}
                      className="object-cover w-full h-full"
                    />
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="rounded-2xl overflow-hidden aspect-square">
                    <Image
                      src="/images/gallery/DR HCH.jpg"
                      alt="Styled luxury kitchen with custom cabinetry"
                      width={400}
                      height={400}
                      className="object-cover w-full h-full"
                    />
                  </div>
                  <div className="rounded-2xl overflow-hidden aspect-[3/4]">
                    <Image
                      src="/images/gallery/ap siler 2.jpg"
                      alt="Kitchen with natural light and custom cabinets"
                      width={400}
                      height={533}
                      className="object-cover w-full h-full"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.2em] text-gray-500 mb-3">Our Work</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Featured Projects
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Every space we transform is a testament to our craftsmanship and your unique vision.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {projects.map((project, idx) => (
              <Link
                key={idx}
                href="/gallery/"
                className="group relative overflow-hidden rounded-xl aspect-square"
              >
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 768px) 50vw, 20vw"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors" />
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/gallery/"
              className="inline-flex items-center px-8 py-3 bg-[#1a1a1a] text-white font-semibold rounded-full hover:bg-black transition-colors"
            >
              View Full Gallery
            </Link>
          </div>
        </div>
      </section>

      {/* Our Method */}
      <section className="py-20 lg:py-28 bg-[#f7f7f7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.2em] text-gray-500 mb-3">Our Method</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Your Vision, Realized Step-by-Step
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              At Millwood Cabinetry, luxury isn&apos;t just a promise—it&apos;s our standard. Our team turns your inspirations into functional works of art.
            </p>
          </div>
          <div className="grid md:grid-cols-5 gap-6">
            {process_steps.map((step) => (
              <div
                key={step.num}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <span className="text-3xl font-bold text-gray-200 mb-4 block">{step.num}</span>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>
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

      {/* CTA Banner */}
      <section className="relative py-24 overflow-hidden">
        <Image
          src="/images/gallery/DR HCH 1.jpg"
          alt="Luxury kitchen cabinetry by Millwood Springfield MO"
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
            GET A QUOTE
          </Link>
        </div>
      </section>
    </>
  )
}
