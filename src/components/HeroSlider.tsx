'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useScrollFrame } from '@/components/Motion'

const slides = [
  {
    image: '/images/hero-img-1.jpg',
    title: '#1 Cabinet Company in Missouri',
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
  const media = useRef<HTMLDivElement>(null)
  const content = useRef<HTMLDivElement>(null)

  // As you scroll past the hero: photo drifts down and zooms, text lifts and fades.
  useScrollFrame(() => {
    const y = window.scrollY
    const vh = window.innerHeight
    if (y > vh * 1.2) return
    if (media.current) media.current.style.transform = `translate3d(0, ${(y * 0.4).toFixed(1)}px, 0) scale(${(1 + (y / vh) * 0.15).toFixed(4)})`
    if (content.current) {
      content.current.style.transform = `translate3d(0, ${(-y * 0.25).toFixed(1)}px, 0)`
      content.current.style.opacity = String(Math.max(0, 1 - y / (vh * 0.65)))
    }
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="relative h-screen min-h-[600px] overflow-hidden bg-black">
      <div ref={media} className="absolute inset-0 will-change-transform">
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
      </div>

      <div ref={content} className="relative z-10 h-full flex items-center will-change-transform">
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
                Start Your Project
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

      {/* Scroll cue */}
      <div className="absolute bottom-8 right-8 z-10 hidden md:flex flex-col items-center gap-3 text-white/70 text-xs uppercase tracking-[0.3em]">
        <span className="[writing-mode:vertical-rl]">Scroll</span>
        <span className="block w-px h-14 bg-white/70 scroll-cue" />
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
