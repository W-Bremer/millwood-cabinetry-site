import type { Metadata } from 'next'
import ServicePage from '@/components/ServicePage'

export const metadata: Metadata = {
  title: 'Custom Kitchen Cabinets Springfield MO — Handcrafted Luxury | Millwood',
  description:
    'Premium custom kitchen cabinets handcrafted in Springfield, MO. From modern to farmhouse styles, Millwood Cabinetry delivers flawless fit, premium materials & expert installation. Free consultation.',
  alternates: {
    canonical: 'https://millwood-cabinetry.com/service/kitchen-cabinets/',
  },
  openGraph: {
    title: 'Custom Kitchen Cabinets Springfield MO | Millwood Cabinetry',
    description: 'Premium custom kitchen cabinets handcrafted in Springfield, MO. Free consultation available.',
    url: 'https://millwood-cabinetry.com/service/kitchen-cabinets/',
  },
}

export default function KitchenCabinets() {
  return (
    <ServicePage
      title="Custom Kitchen Cabinets in Springfield, MO"
      subtitle="Kitchens"
      heroDescription="At Millwood Cabinetry, we understand that kitchen cabinets are the cornerstone of both style and functionality. Serving Springfield, MO, we specialize in crafting custom kitchen cabinets while optimizing your kitchen's layout for everyday ease and luxury."
      detailTitle="Elevate Your Culinary Space with Bespoke Cabinetry"
      detailParagraphs={[
        "At Millwood Cabinetry, we understand that kitchen cabinets are the cornerstone of both style and functionality. Serving Springfield, MO, we specialize in crafting custom kitchen cabinets that perfectly reflect your personal taste while optimizing your kitchen's layout for everyday ease and luxury.",
        "Whether you envision sleek modern lines, timeless traditional styles, or a unique blend of both, our expert artisans create cabinetry tailored to your home's architecture and your lifestyle needs. Each cabinet is meticulously designed, handcrafted, and finished using only premium materials to ensure durability and elegance.",
        "Whether you dream of a sleek chef's gallery or a warm farmhouse hub, Millwood Cabinetry designs and hand-crafts kitchen cabinets that fuse refined aesthetics with everyday resilience. Proudly headquartered in Springfield, MO, we transform kitchens into environments where family recipes, midnight snacks, and holiday feasts all feel equally at home.",
      ]}
      heroImage="/images/gallery/DR HCH.jpg"
      sidebarImage="/images/gallery/417 build.jpg"
      ctaTitle="Ready to Transform Your Kitchen?"
      testimonials={[
        {
          text: "These are the most beautiful cabinets!! So well made. The contractor installing them were amazing. They're some of the best I have ever seen. Everyone that sees the work wants to know where I found them.",
          name: 'Joshua Keith',
          role: 'Homeowner',
        },
        {
          text: "We carry Millwood Cabinetry among several others for our kitchen design and remodel services. Millwood provides the best quality I have seen, with fair pricing and excellent, excellent customer service. They are my \"go to\" line.",
          name: 'Sharon Gunther',
          role: 'Fresh Design',
        },
      ]}
      faqs={[
        {
          question: 'How long does it take to get custom kitchen cabinets installed?',
          answer: 'From design approval to final walkthrough, most projects in Springfield take 4–12 weeks. Complex layouts or specialty finishes may add a little extra time.',
        },
        {
          question: 'Can you match my existing kitchen style or color?',
          answer: 'Absolutely. Our artisans can match virtually any style, wood species, stain, or paint color to seamlessly integrate new cabinetry with your existing design.',
        },
        {
          question: 'How do I keep my new cabinets looking pristine?',
          answer: 'We provide detailed care instructions with every installation. Generally, regular dusting and occasional cleaning with a mild soap solution will keep your cabinets looking beautiful for decades.',
        },
        {
          question: 'Can I change the design once production starts?',
          answer: 'Minor adjustments can sometimes be accommodated, but significant changes after production begins may affect timeline and cost. We ensure thorough design approval before fabrication starts.',
        },
        {
          question: 'Do you work with out-of-state homeowners or designers?',
          answer: 'Yes! While we are based in Springfield, MO, we work with homeowners and designers across the region. Contact us to discuss your project logistics.',
        },
      ]}
    />
  )
}
