'use client'

import { useCallback, useEffect } from 'react'
import Image from 'next/image'
import type { GalleryImage } from '@/data/projects'

interface LightboxProps {
  images: GalleryImage[]
  index: number
  onChange: (idx: number) => void
  onClose: () => void
}

export default function Lightbox({ images, index, onChange, onClose }: LightboxProps) {
  const prev = useCallback(() => onChange((index - 1 + images.length) % images.length), [index, images.length, onChange])
  const next = useCallback(() => onChange((index + 1) % images.length), [index, images.length, onChange])

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [onClose, prev, next])

  const image = images[index]

  return (
    <div className="lightbox-overlay" onClick={onClose}>
      <button
        className="absolute top-4 right-4 text-white/80 hover:text-white z-10 p-2"
        onClick={onClose}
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
          key={image.src}
          src={image.src}
          alt={image.alt}
          width={1200}
          height={800}
          className="max-h-[85vh] w-auto h-auto object-contain rounded-lg"
          priority
        />
        <p className="text-white/70 text-center mt-3 text-sm">
          {image.alt} · {index + 1} / {images.length}
        </p>
      </div>
    </div>
  )
}
