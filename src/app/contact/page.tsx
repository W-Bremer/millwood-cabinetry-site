import type { Metadata } from 'next'
import Link from 'next/link'
import PageHero from '@/components/PageHero'

export const metadata: Metadata = {
  title: 'Start Your Project — Millwood Cabinetry, Springfield MO',
  description:
    'Start your custom cabinetry project with Millwood Cabinetry in Springfield, MO. Call or text (417) 200-5300 for kitchens, bathroom vanities, and storage solutions.',
  alternates: {
    canonical: 'https://millwood-cabinetry.com/contact/',
  },
  openGraph: {
    title: 'Start Your Project — Millwood Cabinetry, Springfield MO',
    description: 'Start your project. Call or text (417) 200-5300 for custom cabinetry.',
    url: 'https://millwood-cabinetry.com/contact/',
  },
}

const contactInfo = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    title: 'Phone Number',
    value: '+1 (417) 200-5300',
    href: 'tel:+14172005300',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Email Us',
    value: 'sales@millwood-cabinetry.com',
    href: 'mailto:sales@millwood-cabinetry.com',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Monday–Saturday',
    value: 'By Appointment',
    href: null,
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: 'Headquarters',
    value: 'Springfield, MO - United States',
    href: null,
  },
]

export default function Contact() {
  return (
    <>
      <PageHero
        title="Contact Us"
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Contact Us' },
        ]}
      />

      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Project inquiry */}
            <div id="start" className="scroll-mt-28">
              <p className="text-sm uppercase tracking-[0.2em] text-gray-500 mb-2">Start Your Project</p>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Let&apos;s talk about your space.
              </h2>
              <p className="text-gray-600 mb-8">
                Tell us a little about your project and we&apos;ll reach out to set a time that works for you.
              </p>

              {/* One-tap options */}
              <div className="grid grid-cols-2 gap-3 mb-8">
                <a
                  href="tel:+14172005300"
                  className="flex items-center justify-center gap-2 px-4 py-3.5 bg-[#1a1a1a] text-white font-semibold rounded-full hover:bg-black transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  Call Us
                </a>
                <a
                  href="sms:+14172005300"
                  className="flex items-center justify-center gap-2 px-4 py-3.5 border-2 border-[#1a1a1a] text-[#1a1a1a] font-semibold rounded-full hover:bg-[#1a1a1a] hover:text-white transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.86 9.86 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                  Text Us
                </a>
              </div>
              <div className="flex items-center gap-4 mb-8 text-sm text-gray-400">
                <span className="h-px flex-1 bg-gray-200" />
                or send a request
                <span className="h-px flex-1 bg-gray-200" />
              </div>

              <form
                action="https://formsubmit.co/sales@millwood-cabinetry.com"
                method="POST"
                className="space-y-6"
              >
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_template" value="table" />
                <input type="hidden" name="_next" value="https://millwood-cabinetry.com/contact" />
                <input type="hidden" name="_subject" value="New Project Inquiry — Millwood Cabinetry" />
                {/* Spam trap: hidden from people, bots fill it in */}
                <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

                <fieldset>
                  <legend className="block text-sm font-medium text-gray-700 mb-3">What are you planning?</legend>
                  <div className="flex flex-wrap gap-2">
                    {['Kitchen', 'Bathroom', 'Whole Home', 'Wet Bar', 'Closet / Built-ins', 'Something Else'].map((option) => (
                      <label key={option} className="cursor-pointer">
                        <input type="checkbox" name="project" value={option} className="peer sr-only" />
                        <span className="inline-block px-4 py-2 rounded-full border border-gray-300 text-sm text-gray-700 transition-colors peer-checked:bg-[#1a1a1a] peer-checked:text-white peer-checked:border-[#1a1a1a] peer-focus-visible:ring-2 peer-focus-visible:ring-gray-900 hover:border-gray-900">
                          {option}
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                    <input type="text" id="name" name="name" required autoComplete="name" className="w-full px-4 py-3.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-shadow text-gray-900" placeholder="Your name" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                    <input type="tel" id="phone" name="phone" required autoComplete="tel" className="w-full px-4 py-3.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-shadow text-gray-900" placeholder="(417) 555-0000" />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email <span className="text-gray-400 font-normal">(optional)</span>
                  </label>
                  <input type="email" id="email" name="email" autoComplete="email" className="w-full px-4 py-3.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-shadow text-gray-900" placeholder="your@email.com" />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Anything we should know? <span className="text-gray-400 font-normal">(optional)</span>
                  </label>
                  <textarea id="message" name="message" rows={3} className="w-full px-4 py-3.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-shadow text-gray-900 resize-none" placeholder="Timeline, builder or designer, inspiration…" />
                </div>
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-10 py-4 bg-[#1a1a1a] text-white font-semibold rounded-full hover:bg-black transition-colors"
                >
                  Send
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-gray-500 mb-2">Contact Us</p>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Get in touch with us
              </h2>
              <p className="text-gray-600 leading-relaxed mb-10">
                Whether you&apos;re ready to start a project, looking for design inspiration, or simply have a question, the team at Millwood Cabinetry is here to help.
              </p>
              <div className="grid sm:grid-cols-2 gap-6">
                {contactInfo.map((item) => (
                  <div key={item.title} className="bg-[#f7f7f7] rounded-xl p-6">
                    <div className="w-12 h-12 bg-[#1a1a1a] rounded-full flex items-center justify-center text-white mb-4">
                      {item.icon}
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                    {item.href ? (
                      <a href={item.href} className="text-gray-600 text-sm hover:text-gray-900 transition-colors">
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-gray-600 text-sm">{item.value}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
