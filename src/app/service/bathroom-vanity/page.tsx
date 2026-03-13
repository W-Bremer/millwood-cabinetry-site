import type { Metadata } from 'next'
import ServicePage from '@/components/ServicePage'

export const metadata: Metadata = {
  title: 'Custom Bathroom Vanities Springfield MO — Bespoke Luxury | Millwood',
  description:
    'Handcrafted custom bathroom vanities in Springfield, MO. From floating modern designs to furniture-style pieces, Millwood delivers bespoke vanities with premium materials & expert installation.',
  alternates: {
    canonical: 'https://millwood-cabinetry.com/service/bathroom-vanity/',
  },
  openGraph: {
    title: 'Custom Bathroom Vanities Springfield MO | Millwood Cabinetry',
    description: 'Bespoke bathroom vanities handcrafted in Springfield, MO. Free consultation available.',
    url: 'https://millwood-cabinetry.com/service/bathroom-vanity/',
  },
}

export default function BathroomVanity() {
  return (
    <ServicePage
      title="Custom Bathroom Vanities in Springfield, MO"
      subtitle="Bathrooms"
      heroDescription="Transform your bathroom with bespoke vanities—contemporary elegance tailored exclusively for you. From powder rooms to master suites, Millwood Cabinetry creates vanities that blend luxury with functionality."
      detailTitle="Spa-Worthy Vanities Designed Around You"
      detailParagraphs={[
        "Your bathroom deserves more than standard-issue cabinetry. At Millwood, we design and handcraft custom vanities that transform your daily routine into a moment of indulgence. Every detail—from wood selection to hardware placement—is considered and refined.",
        "Whether you prefer a floating contemporary vanity, a furniture-style traditional piece, or a double-sink showpiece for your master bath, our artisans bring your vision to life with meticulous attention to every joint, finish, and fitting.",
        "We work with a range of premium materials—natural hardwoods, moisture-resistant finishes, and designer hardware—to ensure your vanity not only looks stunning but withstands the demands of a bathroom environment for years to come.",
      ]}
      heroImage="/images/gallery/veto 9.jpg"
      sidebarImage="/images/gallery/veto 2.jpg"
      ctaTitle="Ready to Transform Your Bathroom?"
      testimonials={[
        {
          text: "The vanity Millwood created for our master bath is absolutely stunning. It elevated the entire room and makes every morning feel like a visit to a luxury spa.",
          name: 'Emily Richards',
          role: 'Homeowner',
        },
        {
          text: "I've worked with many cabinet makers over the years, and Millwood's attention to detail and quality is truly exceptional. Their bathroom vanities are works of art.",
          name: 'David Chen',
          role: 'Interior Designer',
        },
      ]}
      faqs={[
        {
          question: 'What materials work best for bathroom vanities?',
          answer: 'We recommend hardwoods with moisture-resistant finishes for bathroom environments. Popular choices include maple, cherry, and white oak, all sealed with our premium marine-grade finishes.',
        },
        {
          question: 'Can you build vanities for small bathrooms?',
          answer: 'Absolutely. Custom vanities are ideal for small spaces because every inch is designed to maximize storage and functionality while maintaining elegant proportions.',
        },
        {
          question: 'Do you install countertops with the vanity?',
          answer: 'We can coordinate countertop installation with our network of trusted stone fabricators, or work with your preferred supplier to ensure a seamless result.',
        },
        {
          question: 'How long does a custom vanity project take?',
          answer: 'Most bathroom vanity projects are completed in 4–8 weeks from design approval to installation, depending on complexity and material availability.',
        },
      ]}
    />
  )
}
