import type { Metadata } from 'next'
import ServicePage from '@/components/ServicePage'

export const metadata: Metadata = {
  title: 'Custom Storage Solutions Springfield MO — Closets, Built-Ins & More | Millwood',
  description:
    'Custom storage solutions in Springfield, MO. Walk-in closets, built-in entertainment centers, mudroom storage & pantry systems handcrafted by Millwood Cabinetry. Free design consultation.',
  alternates: {
    canonical: 'https://millwood-cabinetry.com/service/custom-storage-solutions/',
  },
  openGraph: {
    title: 'Custom Storage Solutions Springfield MO | Millwood Cabinetry',
    description: 'Walk-in closets, built-ins & organizational systems handcrafted in Springfield, MO.',
    url: 'https://millwood-cabinetry.com/service/custom-storage-solutions/',
  },
}

export default function CustomStorage() {
  return (
    <ServicePage
      title="Custom Storage Solutions in Springfield, MO"
      subtitle="Storage"
      heroDescription="Maximize every space with custom storage—walk-in closets, built-ins, mudrooms, and organizational systems engineered for effortless, inspiring living."
      detailTitle="Intelligent Storage, Beautifully Crafted"
      detailParagraphs={[
        "Great design isn't just about what you see—it's about how your space works. Millwood Cabinetry specializes in custom storage solutions that bring order, beauty, and functionality to every room in your home.",
        "From luxurious walk-in closets with integrated lighting and accessory drawers to dramatic built-in entertainment centers and library walls, our artisans design and craft storage that's as beautiful as it is practical.",
        "We believe every home has untapped potential. Our design team works with you to identify opportunities for custom storage—transforming awkward nooks, underutilized walls, and overlooked spaces into organized, elegant storage that enhances your daily life.",
      ]}
      heroImage="/images/gallery/veto.jpg"
      sidebarImage="/images/gallery/veto 1.jpg"
      ctaTitle="Ready to Maximize Your Space?"
      testimonials={[
        {
          text: "Millwood transformed our cluttered mudroom into an organized, beautiful space. The built-in cubbies, hooks, and bench storage are both gorgeous and incredibly functional.",
          name: 'Michael Torres',
          role: 'Homeowner',
        },
        {
          text: "The built-in shelving and entertainment center Millwood created for our living room is the focal point of our home. Guests always comment on the craftsmanship.",
          name: 'Amanda Wells',
          role: 'Homeowner',
        },
      ]}
      faqs={[
        {
          question: 'What types of custom storage do you build?',
          answer: 'We create walk-in closets, reach-in closet systems, built-in entertainment centers, library walls, mudroom storage, pantry organization, home office built-ins, and more.',
        },
        {
          question: 'Can you work with unusual or awkward spaces?',
          answer: 'That\'s where custom really shines. We love designing storage for challenging spaces—angled walls, under stairs, tight corners—turning problems into beautiful, functional features.',
        },
        {
          question: 'Do you offer closet organization systems?',
          answer: 'Yes! From simple reach-in closet upgrades to full walk-in closet transformations with drawers, shoe storage, jewelry trays, and integrated lighting.',
        },
        {
          question: 'How do built-ins compare to furniture?',
          answer: 'Custom built-ins maximize every inch of your space, provide a seamless architectural look, and typically add more value to your home than standalone furniture pieces.',
        },
      ]}
    />
  )
}
