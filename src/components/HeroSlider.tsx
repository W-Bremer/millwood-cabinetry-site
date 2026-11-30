'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'

const slides = [
  {
    image: '/images/hero-img-1.jpg',
    title: 'Custom Cabinetry, Built in Springfield',
    subtitle: 'Handcrafted luxury cabinetry for discerning homeowners',
  },
  {
    image: '/images/hero-img-2.jpg',
    title: 'Elevate Your Home With Bespoke Cabinetry',
    subtitle: 'Custom designs that reflect your unique style',
  },
  {
    image: '/images/gallery/modern-black-oak/05.jpg',
    title: 'Designed, Built & Installed by Our Team',
    subtitle: 'Kitchens, wet bars, vanities and built-ins — start to finish',
  },
  {
    image: '/images/gallery/white-oak-arches/03.jpg',
    title: 'Made for the Way You Live',
    subtitle: 'Thoughtful storage and lasting finishes in every room',
  },
]

export default function HeroSlider() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="relative h-screen min-h-[600px] overflow-hidden">
      {slides.map((slide, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            idx === current ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            className="object-cover"
            priority={idx === 0}
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
      ))}

      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl">
            <p className="text-white/70 uppercase tracking-[0.3em] text-sm mb-4 font-medium">
              Millwood Cabinetry
            </p>
            <h1
              key={current}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight animate-slide-up"
            >
              {slides[current].title}
            </h1>
            <p
              key={`sub-${current}`}
              className="text-xl text-white/80 mb-10 animate-slide-up"
              style={{ animationDelay: '0.2s' }}
            >
              {slides[current].subtitle}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact/"
                className="inline-flex items-center px-8 py-3.5 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-colors"
              >
                Get a Quote
              </Link>
              <Link
                href="/gallery/"
                className="inline-flex items-center px-8 py-3.5 border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-black transition-colors"
              >
                View Gallery
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex gap-3">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`w-2.5 h-2.5 rounded-full transition-all ${
              idx === current ? 'bg-white w-8' : 'bg-white/40'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
