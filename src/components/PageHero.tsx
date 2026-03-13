import Link from 'next/link'

interface PageHeroProps {
  title: string
  breadcrumb: { label: string; href?: string }[]
}

export default function PageHero({ title, breadcrumb }: PageHeroProps) {
  return (
    <section className="bg-[#1a1a1a] pt-32 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center gap-2 text-sm text-white/50 mb-4">
          {breadcrumb.map((item, idx) => (
            <span key={idx} className="flex items-center gap-2">
              {idx > 0 && <span>/</span>}
              {item.href ? (
                <Link href={item.href} className="hover:text-white transition-colors">
                  {item.label}
                </Link>
              ) : (
                <span className="text-white/80">{item.label}</span>
              )}
            </span>
          ))}
        </nav>
        <h1 className="text-4xl md:text-5xl font-bold text-white">{title}</h1>
      </div>
    </section>
  )
}
