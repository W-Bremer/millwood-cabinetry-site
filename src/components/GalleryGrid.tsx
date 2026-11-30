'use client'

import { useState } from 'react'
import Image from 'next/image'
import Lightbox from '@/components/Lightbox'
import { thumb, type GalleryImage } from '@/data/projects'

interface GalleryGridProps {
  images: GalleryImage[]
}

export default function GalleryGrid({ images }: GalleryGridProps) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null)

  return (
    <>
      {/* Masonry Grid */}
      <div className="gallery-grid">
        {images.map((image, idx) => (
          <div
            key={image.src}
            className="cursor-pointer group"
            onClick={() => setLightboxIdx(idx)}
          >
            <div className="relative overflow-hidden rounded-xl">
              <Image
                src={thumb(image.src)}
                alt={image.alt}
                width={600}
                height={400}
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                loading="lazy"
              />
            </div>
          </div>
        ))}
      </div>

      {lightboxIdx !== null && (
        <Lightbox
          images={images}
          index={lightboxIdx}
          onChange={setLightboxIdx}
          onClose={() => setLightboxIdx(null)}
        />
      )}
    </>
  )
}
