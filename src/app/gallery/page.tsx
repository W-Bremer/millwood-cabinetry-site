import type { Metadata } from 'next'
import PageHero from '@/components/PageHero'
import GalleryGrid from '@/components/GalleryGrid'
import ProjectShowcase from '@/components/ProjectShowcase'
import BreadcrumbSchema from '@/components/BreadcrumbSchema'
import { featuredProjects, remainingProjectImages, type GalleryImage } from '@/data/projects'

export const metadata: Metadata = {
  title: 'Custom Cabinetry Gallery — Kitchen & Bathroom Projects | Millwood Cabinetry',
  description:
    'Browse 180+ photos of custom cabinetry by Millwood Cabinetry in Springfield, MO — handcrafted kitchens, bathroom vanities, wet bars, closets and built-ins.',
  alternates: {
    canonical: 'https://millwood-cabinetry.com/gallery/',
  },
  openGraph: {
    title: 'Custom Cabinetry Gallery | Millwood Cabinetry',
    description:
      'Browse 180+ photos of custom cabinetry handcrafted in Springfield, MO.',
    url: 'https://millwood-cabinetry.com/gallery/',
  },
}

const existingImages: GalleryImage[] = [
  // Existing projects (minus removed images)
  { src: '/images/gallery/417 build 1.jpg', alt: 'Handcrafted cabinetry detail - 417 Build custom kitchen' },
  { src: '/images/gallery/417 build 2.jpg', alt: 'Premium cabinet finish - 417 Build Springfield MO project' },
  { src: '/images/gallery/417 build 3.jpg', alt: 'Custom cabinet hardware and joinery - 417 Build' },
  { src: '/images/gallery/417 build 4.jpg', alt: 'Luxury kitchen cabinetry installation - 417 Build' },
  { src: '/images/gallery/417 build 5.jpg', alt: 'Bespoke kitchen storage solution - 417 Build project' },
  { src: '/images/gallery/417 build 6.jpg', alt: 'Custom built kitchen island cabinets - 417 Build' },
  { src: '/images/gallery/DR HCH.jpg', alt: 'Custom luxury cabinetry - DR HCH project by Millwood Cabinetry' },
  { src: '/images/gallery/DR HCH 1.jpg', alt: 'Handcrafted cabinet details - DR HCH Springfield MO' },
  { src: '/images/gallery/DR HCH 2.jpg', alt: 'Premium wood cabinetry finish - DR HCH build' },
  { src: '/images/gallery/DR HCH 3.jpg', alt: 'Custom built-in cabinetry - DR HCH project' },
  { src: '/images/gallery/ap siler.jpg', alt: 'Custom bathroom vanity - AP Siler project by Millwood Cabinetry' },
  { src: '/images/gallery/ap siler 1.jpg', alt: 'Luxury vanity cabinetry detail - AP Siler Springfield MO' },
  { src: '/images/gallery/ap siler 2.jpg', alt: 'Handcrafted custom cabinets - AP Siler build' },
  { src: '/images/gallery/ap siler 4.jpg', alt: 'Bespoke cabinet installation - AP Siler custom build' },
  { src: '/images/gallery/hickory.jpg', alt: 'Custom hickory wood kitchen cabinets by Millwood Cabinetry Springfield MO' },
  { src: '/images/gallery/hickory 3.jpg', alt: 'Hickory wood custom kitchen installation' },
  { src: '/images/gallery/hickory 4.jpg', alt: 'Premium hickory cabinet hardware and joinery' },
  { src: '/images/gallery/veto.jpg', alt: 'Modern custom cabinetry - Veto project by Millwood Cabinetry' },
  { src: '/images/gallery/veto 1.jpg', alt: 'Contemporary kitchen cabinets - Veto build Springfield MO' },
  { src: '/images/gallery/veto 2.jpg', alt: 'Custom cabinet design detail - Veto luxury build' },
  { src: '/images/gallery/veto 3.jpg', alt: 'Handcrafted cabinetry installation - Veto project' },
  { src: '/images/gallery/veto 4.jpg', alt: 'Premium kitchen storage - Veto custom cabinets' },
  { src: '/images/gallery/veto 5.jpg', alt: 'Luxury kitchen cabinet finish - Veto Springfield MO' },
  { src: '/images/gallery/veto 6.jpg', alt: 'Bespoke cabinetry craftsmanship - Veto build' },
  { src: '/images/gallery/veto 7.jpg', alt: 'Custom cabinet hardware detail - Veto project' },
  { src: '/images/gallery/veto 8.jpg', alt: 'Millwood artisan cabinetry - Veto kitchen installation' },
  { src: '/images/gallery/veto 9.jpg', alt: 'Premium cabinet joinery - Veto custom kitchen' },
  { src: '/images/gallery/veto 10.jpg', alt: 'Luxury custom island cabinets - Veto build' },
  { src: '/images/gallery/veto 11.jpg', alt: 'Handcrafted pantry cabinetry - Veto Springfield MO project' },
  { src: '/images/gallery/veto 12.jpg', alt: 'Custom built-in storage solution - Veto project by Millwood' },
  // New MW Photos
  { src: '/images/gallery/01-DSC09470.jpg', alt: 'Custom cabinetry project by Millwood Cabinetry Springfield MO' },
  { src: '/images/gallery/02-DSC09474.jpg', alt: 'Handcrafted cabinet detail - Millwood Cabinetry' },
  { src: '/images/gallery/03-DSC09482.jpg', alt: 'Premium custom cabinetry installation Springfield MO' },
  { src: '/images/gallery/04-DSC09485.jpg', alt: 'Luxury kitchen cabinets by Millwood Cabinetry' },
  { src: '/images/gallery/05-DSC09490.jpg', alt: 'Custom woodwork and cabinetry detail' },
  { src: '/images/gallery/06-DSC09499.jpg', alt: 'Bespoke cabinetry craftsmanship - Millwood' },
  { src: '/images/gallery/07-DSC09504.jpg', alt: 'Handcrafted kitchen cabinetry Springfield MO' },
  { src: '/images/gallery/08-DSC09511.jpg', alt: 'Custom cabinet hardware and finish detail' },
  { src: '/images/gallery/09-DSC09518.jpg', alt: 'Premium wood cabinetry by Millwood Cabinetry' },
  { src: '/images/gallery/10-DSC09521.jpg', alt: 'Luxury custom kitchen installation' },
  { src: '/images/gallery/11-DSC09524.jpg', alt: 'Artisan cabinetry detail - Millwood' },
  { src: '/images/gallery/12-DSC09531.jpg', alt: 'Custom built-in cabinetry Springfield MO' },
  { src: '/images/gallery/14-DSC09544.jpg', alt: 'Premium cabinet joinery and craftsmanship' },
  { src: '/images/gallery/15-DSC09583.jpg', alt: 'Handcrafted luxury cabinets - Millwood Cabinetry' },
  { src: '/images/gallery/16-DSC09561.jpg', alt: 'Custom cabinetry design by Millwood' },
  { src: '/images/gallery/17-DSC09572.jpg', alt: 'Bespoke kitchen cabinet installation' },
  { src: '/images/gallery/18-DSC09576.jpg', alt: 'Premium custom woodwork detail' },
  { src: '/images/gallery/19-DSC09584.jpg', alt: 'Luxury cabinetry finish - Springfield MO' },
  { src: '/images/gallery/20-DSC09589.jpg', alt: 'Custom kitchen design by Millwood Cabinetry' },
  { src: '/images/gallery/21-DSC09597.jpg', alt: 'Handcrafted cabinet storage solutions' },
  { src: '/images/gallery/22-DSC09599.jpg', alt: 'Premium cabinetry installation detail' },
  { src: '/images/gallery/23-DSC09604.jpg', alt: 'Luxury custom cabinets - Millwood' },
  { src: '/images/gallery/24-DSC09614.jpg', alt: 'Artisan kitchen cabinetry Springfield MO' },
  { src: '/images/gallery/25-DSC09620.jpg', alt: 'Custom cabinet finish and hardware' },
  { src: '/images/gallery/26-DSC09634.jpg', alt: 'Bespoke cabinetry project by Millwood' },
  { src: '/images/gallery/27-DSC09639.jpg', alt: 'Premium handcrafted kitchen cabinets' },
  { src: '/images/gallery/28-DSC09644.jpg', alt: 'Custom woodwork installation - Millwood Cabinetry' },
  { src: '/images/gallery/29-DSC09649.jpg', alt: 'Luxury cabinet design detail' },
  { src: '/images/gallery/30-DSC09661.jpg', alt: 'Custom cabinetry craftsmanship Springfield MO' },
  { src: '/images/gallery/31-DSC09668.jpg', alt: 'Handcrafted storage cabinetry - Millwood' },
  { src: '/images/gallery/32-DSC09675.jpg', alt: 'Premium kitchen cabinet installation' },
  { src: '/images/gallery/33-DSC09680.jpg', alt: 'Custom luxury cabinetry detail' },
  { src: '/images/gallery/34-DSC09685.jpg', alt: 'Bespoke cabinet hardware - Millwood Cabinetry' },
  { src: '/images/gallery/35-DSC09691.jpg', alt: 'Artisan woodwork and cabinetry' },
  { src: '/images/gallery/36-DSC09695.jpg', alt: 'Custom kitchen project - Springfield MO' },
  { src: '/images/gallery/37-DSC09699.jpg', alt: 'Premium cabinetry finish by Millwood' },
  { src: '/images/gallery/38-DSC09707.jpg', alt: 'Handcrafted luxury kitchen cabinets' },
  { src: '/images/gallery/39-DSC09709.jpg', alt: 'Custom cabinet installation detail' },
  { src: '/images/gallery/41-DSC09734.jpg', alt: 'Bespoke cabinetry design - Millwood Cabinetry' },
  { src: '/images/gallery/42-DSC09752.jpg', alt: 'Premium custom kitchen installation' },
  { src: '/images/gallery/43-DSC09759.jpg', alt: 'Luxury handcrafted cabinet detail' },
  { src: '/images/gallery/44-DSC09764.jpg', alt: 'Custom cabinetry project Springfield MO' },
  { src: '/images/gallery/45-DSC09772.jpg', alt: 'Artisan kitchen cabinets - Millwood' },
  { src: '/images/gallery/46-DSC09774.jpg', alt: 'Premium cabinet craftsmanship detail' },
  { src: '/images/gallery/47-DSC09779.jpg', alt: 'Custom luxury kitchen cabinetry' },
  { src: '/images/gallery/48-DSC09746.jpg', alt: 'Handcrafted cabinetry by Millwood Cabinetry' },
  { src: '/images/gallery/49-DSC09794.jpg', alt: 'Bespoke kitchen cabinet design' },
  { src: '/images/gallery/50-DSC09799.jpg', alt: 'Premium woodwork installation - Springfield MO' },
  { src: '/images/gallery/51-DSC09810.jpg', alt: 'Custom cabinet finish detail - Millwood' },
  { src: '/images/gallery/52-DSC09816.jpg', alt: 'Luxury cabinetry installation project' },
  { src: '/images/gallery/53-DSC09829.jpg', alt: 'Handcrafted kitchen design by Millwood' },
  { src: '/images/gallery/54-DSC09834.jpg', alt: 'Custom cabinetry hardware and joinery' },
  { src: '/images/gallery/55-DSC09839.jpg', alt: 'Premium luxury cabinets Springfield MO' },
  { src: '/images/gallery/56-DSC09848.jpg', alt: 'Artisan cabinet installation - Millwood Cabinetry' },
  { src: '/images/gallery/57-DSC09854.jpg', alt: 'Custom kitchen storage solution' },
  { src: '/images/gallery/58-DSC09859.jpg', alt: 'Bespoke cabinetry finish detail' },
  { src: '/images/gallery/59-DSC09867.jpg', alt: 'Premium handcrafted cabinets - Millwood' },
  { src: '/images/gallery/60-DSC09869.jpg', alt: 'Custom luxury kitchen project' },
  { src: '/images/gallery/61-DSC09874.jpg', alt: 'Handcrafted cabinet design Springfield MO' },
  { src: '/images/gallery/62-DSC09889.jpg', alt: 'Custom woodwork detail - Millwood Cabinetry' },
  { src: '/images/gallery/63-DSC09894.jpg', alt: 'Premium cabinetry project by Millwood' },
  { src: '/images/gallery/64-DSC09899.jpg', alt: 'Luxury custom kitchen cabinets' },
  { src: '/images/gallery/65-DSC09909.jpg', alt: 'Artisan cabinetry installation detail' },
  { src: '/images/gallery/66-DSC09914.jpg', alt: 'Custom cabinet craftsmanship - Springfield MO' },
  { src: '/images/gallery/67-DSC09924.jpg', alt: 'Bespoke kitchen cabinetry by Millwood' },
  { src: '/images/gallery/68-DSC09929.jpg', alt: 'Premium cabinet hardware detail' },
  { src: '/images/gallery/69-DSC09934.jpg', alt: 'Handcrafted luxury cabinetry project' },
  { src: '/images/gallery/70-DSC09944.jpg', alt: 'Custom kitchen installation - Millwood Cabinetry' },
  { src: '/images/gallery/71-DSC09949.jpg', alt: 'Premium cabinetry design detail' },
  { src: '/images/gallery/72-DSC09954.jpg', alt: 'Luxury handcrafted kitchen cabinets Springfield MO' },
  { src: '/images/gallery/73-DSC09961.jpg', alt: 'Custom cabinetry finish - Millwood' },
  { src: '/images/gallery/74-DSC09964.jpg', alt: 'Bespoke cabinet installation project' },
  { src: '/images/gallery/75-DSC09974.jpg', alt: 'Premium custom cabinetry by Millwood Cabinetry' },
]

// Strongest existing shots lead the wall; the rest follow in their original order.
const existingBestSrcs = [
  'DR HCH.jpg', '01-DSC09470.jpg', '417 build 4.jpg', '42-DSC09752.jpg', 'veto 3.jpg',
  '04-DSC09485.jpg', 'ap siler.jpg', 'hickory 3.jpg', 'DR HCH 3.jpg', '417 build 6.jpg',
  '43-DSC09759.jpg', 'veto 9.jpg', '03-DSC09482.jpg', 'veto 8.jpg', '34-DSC09685.jpg',
  'DR HCH 1.jpg', 'hickory.jpg', '64-DSC09899.jpg', '417 build 2.jpg', 'ap siler 1.jpg',
].map((f) => `/images/gallery/${f}`)
const existingBest = existingBestSrcs.map((src) => existingImages.find((i) => i.src === src)!).filter(Boolean)
const existingRest = existingImages.filter((i) => !existingBestSrcs.includes(i.src))

// Mix featured-project photos through the whole wall: A, B, existing, A, B, existing…
function weave(...queues: GalleryImage[][]) {
  const qs = queues.map((q) => [...q])
  const out: GalleryImage[] = []
  while (qs.some((q) => q.length)) for (const q of qs) if (q.length) out.push(q.shift()!)
  return out
}
const [projectA, projectB] = featuredProjects.map(remainingProjectImages)
const galleryImages = weave(projectA, projectB, [...existingBest, ...existingRest])

export default function Gallery() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: 'Home', href: '/' }, { name: 'Gallery' }]} />
      <PageHero
        title="Gallery"
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Gallery' },
        ]}
      />

      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 lg:space-y-32">
          {featuredProjects.map((project) => (
            <ProjectShowcase key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-[#f7f7f7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Work Speaks for Itself
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Browse through our collection of custom cabinetry projects. Each piece represents our commitment to quality, precision, and timeless design.
            </p>
          </div>
          <GalleryGrid images={galleryImages} />
        </div>
      </section>
    </>
  )
}
