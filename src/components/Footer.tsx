import Link from 'next/link'
import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="bg-[#0d0d0d] text-white">
      {/* CTA Banner */}
      <div className="bg-[#1a1a1a] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <p className="text-gold/80 uppercase tracking-widest text-sm mb-3">You dream It, we design It</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-8">We can build you the space of your dreams</h2>
          <Link
            href="/contact/"
            className="inline-flex items-center px-8 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-colors"
          >
            GET STARTED NOW
          </Link>
        </div>
      </div>

      {/* Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/">
              <Image
                src="/images/logo.png"
                alt="Millwood Cabinetry"
                width={160}
                height={45}
                className="h-10 w-auto mb-4"
              />
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-sm">
              Experience tailored solutions crafted to perfection—let us bring your cabinetry vision to life.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-white/70 text-sm">
                <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                sales@millwood-cabinetry.com
              </div>
              <div className="flex items-center gap-3">
                <svg className="w-4 h-4 flex-shrink-0 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:+14178392438" className="text-white/70 hover:text-white text-sm transition-colors">
                  +1 (417) 839-2438
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider mb-4">Quick Links</h3>
            <ul className="space-y-2.5">
              {[
                { label: 'Home', href: '/' },
                { label: 'About Us', href: '/about/' },
                { label: 'Gallery', href: '/gallery/' },
                { label: 'Our Services', href: '/services/' },
                { label: 'Contact Us', href: '/contact/' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/60 hover:text-white text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider mb-4">Our Services</h3>
            <ul className="space-y-2.5">
              {[
                { label: 'Kitchen Cabinets', href: '/service/kitchen-cabinets/' },
                { label: 'Bathroom Vanities', href: '/service/bathroom-vanity/' },
                { label: 'Custom Storage Solutions', href: '/service/custom-storage-solutions/' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/60 hover:text-white text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours & Address */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider mb-4">Hours</h3>
            <p className="text-white/60 text-sm mb-1">Monday–Saturday: By Appointment Only</p>
            <p className="text-white/60 text-sm mb-6">Sunday: Closed</p>

            <h3 className="font-semibold text-sm uppercase tracking-wider mb-4">Address</h3>
            <p className="text-white/60 text-sm">Springfield, MO – United States</p>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-white/40 text-sm text-center">
            © Copyright {new Date().getFullYear()} Millwood Cabinetry. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
