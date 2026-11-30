'use client'

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useScrollFrame } from '@/components/Motion'

const shots = [
  { src: '/images/gallery/modern-black-oak/12.jpg', label: 'Fluted uppers & lit glass' },
  { src: '/images/gallery/white-oak-arches/06.jpg', label: 'Full-height oak & plaster hood' },
  { src: '/images/gallery/modern-black-oak/24.jpg', label: 'Stone-look wet bar' },
  { src: '/images/gallery/white-oak-arches/10.jpg', label: 'Scullery kitchen' },
  { src: '/images/gallery/modern-black-oak/32.jpg', label: 'Walnut floating vanity' },
  { src: '/images/gallery/42-DSC09752.jpg', label: 'Open shelving & tile' },
  { src: '/images/gallery/white-oak-arches/11.jpg', label: 'Sage green laundry' },
  { src: '/images/gallery/modern-black-oak/18.jpg', label: 'Light oak second kitchen' },
  { src: '/images/gallery/white-oak-arches/14.jpg', label: 'Oak & marble vanity' },
]

/**
 * Pinned section: while you scroll down through it, the photo strip slides
 * sideways. Height of the outer wrapper sets how long the ride lasts.
 */
export default function ScrollGallery() {
  const outer = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const bar = useRef<HTMLDivElement>(null)

  useScrollFrame(() => {
    const o = outer.current
    const t = track.current
    if (!o || !t) return
    const rect = o.getBoundingClientRect()
    const scrollable = o.offsetHeight - window.innerHeight
    const p = Math.min(1, Math.max(0, -rect.top / scrollable))
    const distance = t.scrollWidth - window.innerWidth
    t.style.transform = `translate3d(${(-p * distance).toFixed(1)}px, 0, 0)`
    if (bar.current) bar.current.style.transform = `scaleX(${p})`
  })

  return (
    <section ref={outer} className="relative bg-[#0d0d0d] h-[320vh] motion-reduce:h-auto">
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center motion-reduce:static motion-reduce:h-auto motion-reduce:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mb-10 pt-16">
          <p className="text-sm uppercase tracking-[0.2em] text-white/50 mb-3">Room by Room</p>
          <h2 className="text-3xl md:text-5xl font-bold text-white max-w-2xl">
            Every space, built to the same standard.
          </h2>
        </div>

        <div
          ref={track}
          className="flex gap-6 pl-4 sm:pl-6 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] pr-[10vw] will-change-transform motion-reduce:overflow-x-auto"
        >
          {shots.map((s) => (
            <figure key={s.src} className="relative shrink-0 w-[78vw] sm:w-[55vw] lg:w-[38vw] aspect-[4/3] rounded-2xl overflow-hidden group">
              <Image
                src={s.src}
                alt={s.label}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 640px) 78vw, (max-width: 1024px) 55vw, 38vw"
                loading="lazy"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/70 to-transparent text-white font-medium">
                {s.label}
              </figcaption>
            </figure>
          ))}
          <Link
            href="/gallery/"
            className="shrink-0 w-[60vw] sm:w-[30vw] lg:w-[22vw] aspect-[4/3] rounded-2xl border border-white/20 flex flex-col items-center justify-center text-white hover:bg-white hover:text-black transition-colors"
          >
            <span className="text-2xl font-bold mb-2">See all 180+ photos</span>
            <span className="text-sm opacity-70">View the gallery →</span>
          </Link>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-10">
          <div className="h-px bg-white/15 overflow-hidden">
            <div ref={bar} className="h-full bg-gold origin-left" style={{ transform: 'scaleX(0)' }} />
          </div>
        </div>
      </div>
    </section>
  )
}
