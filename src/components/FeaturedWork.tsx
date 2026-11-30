import Image from 'next/image'
import Link from 'next/link'
import { featuredProjects, thumb } from '@/data/projects'
import { Reveal, Parallax } from '@/components/Motion'

/** Home-page spotlight on the newest featured projects. */
export default function FeaturedWork() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center mb-16">
          <p className="text-sm uppercase tracking-[0.2em] text-gray-500 mb-3">Our Work</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Featured Projects
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Every space we transform is a testament to our craftsmanship and your unique vision.
          </p>
        </Reveal>

        <div className="space-y-20 lg:space-y-28">
          {featuredProjects.map((project, idx) => (
            <div key={project.slug} className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-center">
              <Link
                href={`/gallery/#${project.slug}`}
                className={`group relative block overflow-hidden rounded-2xl aspect-[4/3] lg:col-span-3 ${idx % 2 ? 'lg:order-2' : ''}`}
              >
                <Parallax speed={0.12} className="absolute inset-x-0 -top-[12%] -bottom-[12%]">
                  <Image
                    src={project.cover.src}
                    alt={project.cover.alt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 60vw"
                  />
                </Parallax>
              </Link>
              <Reveal from={idx % 2 ? 'left' : 'right'} className="lg:col-span-2">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">{project.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">{project.summary}</p>
                <div className="grid grid-cols-3 gap-3 mb-8">
                  {project.highlights.slice(0, 3).map((img) => (
                    <div key={img.src} className="relative overflow-hidden rounded-lg aspect-square">
                      <Image src={thumb(img.src)} alt={img.alt} fill className="object-cover" sizes="15vw" loading="lazy" />
                    </div>
                  ))}
                </div>
                <Link
                  href={`/gallery/#${project.slug}`}
                  className="inline-flex items-center gap-2 font-semibold text-gray-900 hover:gap-3 transition-all"
                >
                  See the project
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </Reveal>
            </div>
          ))}
        </div>

        <div className="text-center mt-20">
          <Link
            href="/gallery/"
            className="inline-flex items-center px-8 py-3 bg-[#1a1a1a] text-white font-semibold rounded-full hover:bg-black transition-colors"
          >
            View Full Gallery
          </Link>
        </div>
      </div>
    </section>
  )
}
