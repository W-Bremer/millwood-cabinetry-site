'use client'

import { useState, useCallback, useEffect } from 'react'
import Image from 'next/image'

interface GalleryImage {
  src: string
  alt: string
  group: string
}

interface GalleryGridProps {
  images: GalleryImage[]
}

export default function GalleryGrid({ images }: GalleryGridProps) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null)
  const [filter, setFilter] = useState<string>('All')

  const groups = ['All', ...Array.from(new Set(images.map((i) => i.group)))]
  const filtered = filter === 'All' ? images : images.filter((i) => i.group === filter)

  const closeLightbox = useCallback(() => setLightboxIdx(null), [])
  const prev = useCallback(() => {
    if (lightboxIdx !== null) {
      setLightboxIdx((lightboxIdx - 1 + filtered.length) % filtered.length)
    }
  }, [lightboxIdx, filtered.length])
  const next = useCallback(() => {
    if (lightboxIdx !== null) {
      setLightboxIdx((lightboxIdx + 1) % filtered.length)
    }
  }, [lightboxIdx, filtered.length])

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (lightboxIdx === null) return
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [lightboxIdx, closeLightbox, prev, next])

  // Prevent body scroll when lightbox is open
  useEffect(() => {
    if (lightboxIdx !== null) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [lightboxIdx])

  return (
    <>
      {/* Filter Buttons */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {groups.map((group) => (
          <button
            key={group}
            onClick={() => { setFilter(group); setLightboxIdx(null) }}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
              filter === group
                ? 'bg-[#1a1a1a] text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {group}
          </button>
        ))}
      </div>

      {/* Masonry Grid */}
      <div className="gallery-grid">
        {filtered.map((image, idx) => (
          <div
            key={image.src}
            className="cursor-pointer group"
            onClick={() => setLightboxIdx(idx)}
          >
            <div className="relative overflow-hidden rounded-xl">
              <Image
                src={image.src}
                alt={image.alt}
                width={600}
                height={400}
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {lightboxIdx !== null && (
        <div className="lightbox-overlay" onClick={closeLightbox}>
          <button
            className="absolute top-4 right-4 text-white/80 hover:text-white z-10 p-2"
            onClick={closeLightbox}
            aria-label="Close lightbox"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white z-10 p-2"
            onClick={(e) => { e.stopPropagation(); prev() }}
            aria-label="Previous image"
          >
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white z-10 p-2"
            onClick={(e) => { e.stopPropagation(); next() }}
            aria-label="Next image"
          >
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <div className="max-w-5xl max-h-[90vh] mx-4" onClick={(e) => e.stopPropagation()}>
            <Image
              src={filtered[lightboxIdx].src}
              alt={filtered[lightboxIdx].alt}
              width={1200}
              height={800}
              className="max-h-[85vh] w-auto h-auto object-contain rounded-lg"
              priority
            />
            <p className="text-white/70 text-center mt-3 text-sm">
              {filtered[lightboxIdx].alt} · {lightboxIdx + 1} / {filtered.length}
            </p>
          </div>
        </div>
      )}
    </>
  )
}
