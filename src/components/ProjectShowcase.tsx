'use client'

import { useState } from 'react'
import Image from 'next/image'
import Lightbox from '@/components/Lightbox'
import { thumb, type FeaturedProject } from '@/data/projects'

/** Gallery-page block for one featured project: cover, highlights, and a lightbox with every photo. */
export default function ProjectShowcase({ project }: { project: FeaturedProject }) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null)
  const openAt = (src: string) => setLightboxIdx(Math.max(0, project.images.findIndex((i) => i.src === src)))

  return (
    <div id={project.slug} className="scroll-mt-28">
      <div className="grid lg:grid-cols-3 gap-8 lg:gap-12 items-end mb-8">
        <div className="lg:col-span-2">
          <p className="text-sm uppercase tracking-[0.2em] text-gray-500 mb-3">Featured Project</p>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{project.title}</h3>
          <p className="text-gray-600 leading-relaxed max-w-2xl">{project.summary}</p>
        </div>
        <ul className="flex flex-wrap lg:flex-col gap-2 lg:items-end">
          {project.details.map((d) => (
            <li key={d} className="text-sm text-gray-700 border border-gray-200 rounded-full px-4 py-1.5">{d}</li>
          ))}
        </ul>
      </div>

      <button
        type="button"
        onClick={() => openAt(project.cover.src)}
        className="group relative block w-full overflow-hidden rounded-2xl aspect-[16/9] mb-4"
      >
        <Image
          src={project.cover.src}
          alt={project.cover.alt}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 1280px) 100vw, 1280px"
        />
      </button>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {project.highlights.map((img) => (
          <button
            key={img.src}
            type="button"
            onClick={() => openAt(img.src)}
            className="group relative overflow-hidden rounded-xl aspect-[4/3]"
          >
            <Image
              src={thumb(img.src)}
              alt={img.alt}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
              sizes="(max-width: 768px) 50vw, 25vw"
              loading="lazy"
            />
          </button>
        ))}
      </div>

      <div className="text-center mt-8">
        <button
          type="button"
          onClick={() => setLightboxIdx(0)}
          className="inline-flex items-center px-8 py-3 bg-[#1a1a1a] text-white font-semibold rounded-full hover:bg-black transition-colors"
        >
          View all {project.images.length} photos
        </button>
      </div>

      {lightboxIdx !== null && (
        <Lightbox
          images={project.images}
          index={lightboxIdx}
          onChange={setLightboxIdx}
          onClose={() => setLightboxIdx(null)}
        />
      )}
    </div>
  )
}
