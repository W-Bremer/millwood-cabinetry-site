import Image from 'next/image'
import Link from 'next/link'
import FAQSchema from './FAQSchema'
import BreadcrumbSchema from './BreadcrumbSchema'

interface FAQ {
  question: string
  answer: string
}

interface Testimonial {
  text: string
  name: string
  role: string
}

interface ServicePageProps {
  title: string
  subtitle: string
  heroDescription: string
  detailTitle: string
  detailParagraphs: string[]
  heroImage: string
  sidebarImage: string
  faqs: FAQ[]
  testimonials: Testimonial[]
  ctaTitle: string
}

const process_steps = [
  {
    num: '01',
    title: 'Inspiration & Discovery',
    desc: 'It starts with you. We dive deep into your ideas, needs, style preferences, and budget during a one-on-one design meeting.',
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
    title: 'Professional Installation & Unveiling',
    desc: 'Our team ensures your cabinetry fits flawlessly, leaving the space clean and ready to enjoy.',
  },
]

const otherServices = [
  { title: 'Kitchen Cabinets', href: '/service/kitchen-cabinets/' },
  { title: 'Bathroom Vanities', href: '/service/bathroom-vanity/' },
  { title: 'Custom Storage Solutions', href: '/service/custom-storage-solutions/' },
]

export default function ServicePage({
  title,
  subtitle,
  heroDescription,
  detailTitle,
  detailParagraphs,
  heroImage,
  sidebarImage,
  faqs,
  testimonials,
  ctaTitle,
}: ServicePageProps) {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <BreadcrumbSchema
        items={[
          { name: 'Home', href: '/' },
          { name: 'Services', href: '/services/' },
          { name: title },
        ]}
      />

      {/* Hero */}
      <section className="relative pt-20">
        <div className="bg-[#1a1a1a] py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                {title}
              </h1>
              <p className="text-white/70 text-lg leading-relaxed mb-8">
                {heroDescription}
              </p>
              <Link
                href="/contact/"
                className="inline-flex items-center px-8 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-colors"
              >
                Discuss a Project
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Detail Section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-gray-500 mb-3">{subtitle}</p>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                {detailTitle}
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                {detailParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
              <Link
                href="/contact/"
                className="inline-flex items-center mt-8 px-8 py-3 bg-[#1a1a1a] text-white font-semibold rounded-full hover:bg-black transition-colors"
              >
                Contact Us
              </Link>
            </div>
            <div className="rounded-2xl overflow-hidden">
              <Image
                src={heroImage}
                alt={title}
                width={800}
                height={600}
                className="object-cover w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 lg:py-28 bg-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Our Services</h2>
            <p className="text-white/60">Uncompromising Craftsmanship & Quality</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherServices.map((svc) => (
              <Link
                key={svc.href}
                href={svc.href}
                className="bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-colors text-center"
              >
                <h3 className="text-white font-semibold text-lg">{svc.title}</h3>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/contact/"
              className="inline-flex items-center px-8 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-colors"
            >
              Discuss a Project
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="relative py-24 overflow-hidden">
        <Image
          src="/images/gallery/hickory 1.jpg"
          alt="Luxury kitchen and living space by Millwood Cabinetry"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-white/60 mb-3">Your Best Choice</p>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">{ctaTitle}</h2>
          <Link
            href="/contact/"
            className="inline-flex items-center px-10 py-4 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-colors text-lg"
          >
            Start Your Project
          </Link>
        </div>
      </section>

      {/* Transformation Section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="rounded-2xl overflow-hidden">
              <Image
                src={sidebarImage}
                alt={`${title} by Millwood`}
                width={800}
                height={600}
                className="object-cover w-full"
              />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-gray-500 mb-3">Our Method</p>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                A Modern Approach to Design
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                Your home is a reflection of you. It deserves cabinetry crafted with passion, precision, and a deep understanding of how you live. Don&apos;t settle for ordinary—experience Millwood&apos;s art of exceptional cabinetry.
              </p>
              <Link
                href="/gallery/"
                className="inline-flex items-center px-8 py-3 bg-[#1a1a1a] text-white font-semibold rounded-full hover:bg-black transition-colors"
              >
                View Our Gallery
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-20 lg:py-28 bg-[#f7f7f7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm uppercase tracking-[0.2em] text-gray-500 mb-3">Our Process</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Your Vision, Realized Step-by-Step
            </h2>
          </div>
          <div className="grid md:grid-cols-5 gap-6">
            {process_steps.map((step) => (
              <div key={step.num} className="bg-white rounded-2xl p-6 shadow-sm">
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

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="py-20 lg:py-28 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <p className="text-sm uppercase tracking-[0.2em] text-gray-500 mb-3">Our Clients</p>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Here&apos;s what our satisfied clients are saying...
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {testimonials.map((t, idx) => (
                <div key={idx} className="bg-[#f7f7f7] rounded-2xl p-8">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-gray-600 leading-relaxed mb-4 italic">&ldquo;{t.text}&rdquo;</p>
                  <div>
                    <p className="font-semibold text-gray-900">{t.name}</p>
                    <p className="text-gray-500 text-sm">{t.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQs */}
      {faqs.length > 0 && (
        <section className="py-20 lg:py-28 bg-[#f7f7f7]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
              Popular Questions
            </h2>
            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <details key={idx} className="bg-white rounded-xl shadow-sm group">
                  <summary className="flex items-center justify-between cursor-pointer p-6 font-semibold text-gray-900">
                    {faq.question}
                    <svg className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform flex-shrink-0 ml-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <div className="px-6 pb-6 text-gray-600 leading-relaxed">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
