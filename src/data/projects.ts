export interface GalleryImage {
  src: string
  alt: string
}

export interface FeaturedProject {
  slug: string
  title: string
  summary: string
  details: string[]
  cover: GalleryImage
  highlights: GalleryImage[]
  images: GalleryImage[]
}

/** Gallery grids load a small thumbnail; the lightbox loads the full image. */
export function thumb(src: string) {
  return src.replace('/images/gallery/', '/images/gallery/thumbs/')
}

function build(slug: string, captions: Record<number, string>): GalleryImage[] {
  return Object.entries(captions).map(([num, alt]) => ({
    src: `/images/gallery/${slug}/${String(num).padStart(2, '0')}.jpg`,
    alt,
  }))
}

function pick(images: GalleryImage[], slug: string, nums: number[]) {
  return nums.map((n) => {
    const src = `/images/gallery/${slug}/${String(n).padStart(2, '0')}.jpg`
    const img = images.find((i) => i.src === src)
    if (!img) throw new Error(`Missing image ${src}`)
    return img
  })
}

// ── Project 1: modern matte black home ─────────────────────────────────────
const mbSlug = 'modern-black-oak'
const mbImages = build(mbSlug, {
  1: 'Dark-stained bathroom vanity with matte black pulls and wall-mount faucet',
  2: 'Custom bathroom vanity with slab drawer fronts and stone top',
  3: 'Floating-style vanity with dark woodgrain doors and drawer bank',
  4: 'Vanity detail — dark woodgrain slab doors with black hardware',
  5: 'Modern matte black kitchen with fluted uppers, lit glass display cabinets and waterfall island',
  6: 'Matte black kitchen with illuminated glass cabinets and seating island',
  7: 'Fluted cabinet panel detail with integrated lighting',
  8: 'Waterfall island and matte black cabinetry with glass display towers',
  9: 'Built-in wall ovens, beverage centers and floating shelf in matte black cabinetry',
  10: 'Full kitchen view — fluted uppers, glass display cabinets, island seating',
  11: 'Lit glass display cabinets beside fluted black upper cabinets',
  12: 'Range wall with fluted uppers, stone backsplash and lit glass cabinets',
  13: 'Fluted upper cabinets over a stone slab backsplash',
  14: 'Slab drawer fronts with long pulls on a matte black island',
  15: 'Matte black island cabinetry with slab doors and stone top',
  16: 'Island detail — matte black slab cabinetry and undermount sink',
  17: 'Light oak second kitchen with black hex tile backsplash',
  18: 'Light oak cabinets with integrated range hood and hex tile',
  19: 'Light oak kitchen cabinetry at the window sink',
  20: 'Light oak drawer bank with black pulls',
  21: 'Double vanity with tall dark-stained linen towers and lit mirrors',
  22: 'Primary bath vanity with full-height linen cabinets and brass pulls',
  23: 'Dark woodgrain linen tower and double vanity detail',
  24: 'Wet bar with stone-look doors, mirrored hex backsplash and glass display towers',
  25: 'Custom wet bar with lit glass display cabinets and open shelving',
  26: 'Wet bar cabinetry with brass pulls and mirrored hex backsplash',
  27: 'Wet bar front view — glass towers, floating shelves, stone-look cabinetry',
  28: 'Glass display tower and floating shelves at the wet bar',
  29: 'Stone-look slab doors with brass pulls — wet bar detail',
  30: 'Bar island with beverage fridge and stone-look cabinetry',
  31: 'Bar island cabinetry with built-in beverage fridge',
  32: 'Walnut floating vanity with slat wall and round lit mirror',
  33: 'Walnut vanity with slab doors and drawers, brass pulls',
  34: 'Walnut floating vanity detail',
  36: 'Fluted vanity front with brass pulls and textured stone top',
})

// ── Project 2: oak kitchen with arches ────────────────────────────────────
const woSlug = 'white-oak-arches'
const woImages = build(woSlug, {
  1: 'Arched oak built-ins flanking the fireplace',
  3: 'Oak kitchen with plaster hood, panel-ready refrigerator and marble island',
  4: 'Full kitchen view — oak cabinetry, marble backsplash and island seating',
  5: 'Arched marble niche with floating oak shelves beside a tall pantry',
  6: 'Oak range wall with full-height cabinets and plaster hood',
  7: 'Oak cabinetry with integrated refrigerator panels and range wall',
  8: 'Range wall with oak drawer stacks and marble backsplash',
  9: 'Island with brass faucet and oak cabinetry',
  10: 'Scullery kitchen with full-height oak cabinetry and marble backsplash',
  11: 'Sage green laundry room cabinetry with countertop folding space',
  12: 'Painted closet system with lit glass cabinets and drawers',
  13: 'Floating oak vanity in the primary bath',
  14: 'Oak vanity with marble top and brass fixtures',
  15: 'Arched oak built-in with open shelving',
  16: 'Arched built-in bookcase with lower cabinets',
  19: 'Oak cabinetry and arched marble niche',
  20: 'Arched niche detail with floating shelf and lighting',
  21: 'Island sink and arched niche with oak cabinetry',
  22: 'Tall oak cabinets beside the range wall',
  23: 'Oak pantry tower and range hood',
  24: 'Oak island with waterfall marble end',
  25: 'Scullery with built-in ovens and oak cabinetry',
  26: 'Scullery coffee station with floating shelf and marble backsplash',
  27: 'Pantry hallway lined with full-height oak cabinets',
  28: 'Sage green laundry cabinets above washer and dryer',
  29: 'Walk-in closet with painted shelving and drawer stack',
  30: 'Closet drawer stack with brass knobs and shoe shelves',
  31: 'Closet with full-height painted cabinets',
  32: 'Oak double vanity with brass mirrors and marble backsplash',
  33: 'Oak vanity drawer bank with brass knobs',
  34: 'Oak makeup vanity with gold-framed mirror',
  35: 'Makeup desk with oak drawers',
  36: 'Sage green laundry sink cabinet',
  37: 'Sage green upper cabinets in the laundry room',
  38: 'Scullery with oak cabinetry and beverage fridge',
  39: 'Oak island cabinetry with brass faucet',
  41: 'Oak cabinetry with arched marble niche and island',
  42: 'Fireplace wall with arched oak built-ins',
  43: 'Arched oak built-in beside the fireplace',
  44: 'Kitchen view with oak cabinetry and plaster hood',
  45: 'Oak vanity with marble top and brass faucet',
})

/** Lead each project's slideshow with its cover and highlights. */
function project(p: Omit<FeaturedProject, 'images'>, all: GalleryImage[]): FeaturedProject {
  const lead = [p.cover, ...p.highlights]
  const leadSrcs = new Set(lead.map((i) => i.src))
  return { ...p, images: [...lead, ...all.filter((i) => !leadSrcs.has(i.src))] }
}

export const featuredProjects: FeaturedProject[] = [
  project({
    slug: mbSlug,
    title: 'Modern Matte Black Home',
    summary:
      'A whole-home package built around a matte black kitchen — fluted uppers, lit glass display cabinets and a waterfall island — carried through a light oak second kitchen, a stone-look wet bar, and custom vanities in every bath.',
    details: ['Kitchen & second kitchen', 'Wet bar', 'Primary & guest vanities'],
    cover: pick(mbImages, mbSlug, [5])[0],
    highlights: pick(mbImages, mbSlug, [6, 11, 21, 26, 33, 17, 2, 14]),
  }, mbImages),
  project({
    slug: woSlug,
    title: 'Oak & Arches Residence',
    summary:
      'Warm oak cabinetry with an arched marble niche, panel-ready appliances and a full scullery — plus a sage green laundry, painted closet system, vanities and arched fireplace built-ins.',
    details: ['Kitchen & scullery', 'Laundry & closet', 'Vanities & built-ins'],
    cover: pick(woImages, woSlug, [3])[0],
    highlights: pick(woImages, woSlug, [5, 9, 20, 10, 11, 32, 15, 29]),
  }, woImages),
]

/** Featured-project photos not shown as highlights; these get mixed into the main gallery. */
export function remainingProjectImages(p: FeaturedProject) {
  const shown = new Set([p.cover.src, ...p.highlights.map((h) => h.src)])
  return p.images.filter((i) => !shown.has(i.src))
}
