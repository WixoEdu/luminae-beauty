import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import SkinExpertiseIntro from '@/components/SkinExpertiseIntro'
import SkinExpertiseTabs from '@/components/SkinExpertiseTabs'
import SkinExpertisePhilosophy from '@/components/SkinExpertisePhilosophy'
import SkinExpertiseDoctor from '@/components/SkinExpertiseDoctor'
import SkinExpertiseGallery from '@/components/SkinExpertiseGallery'
import SkinExpertiseConnect from '@/components/SkinExpertiseConnect'
import SkinExpertiseFAQ from '@/components/SkinExpertiseFAQ'
import Footer from '@/components/Footer'
import JsonLd from '@/components/JsonLd'
import { skinExpertiseFaqs } from '@/lib/faqs'
import { breadcrumbSchema, faqSchema } from '@/lib/schema'
import { pageMetadata } from '@/lib/site'

export const metadata: Metadata = pageMetadata({
  title: 'Skin Expertise: análisis y cuidado de la piel en Escazú | La Clinique',
  description: 'Un espacio privado en Escazú dedicado al cuidado experto de la piel: tecnología de vanguardia, tratamientos signature y un equipo de expertos liderado por Charlotte Dibon.',
  path: '/skin-expertise',
})

export default function SkinExpertisePage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Skin Expertise', path: '/skin-expertise' }])} />
      <JsonLd data={faqSchema(skinExpertiseFaqs)} />
      <Nav />
      <SkinExpertiseIntro />
      <SkinExpertiseTabs />
      <SkinExpertisePhilosophy />
      <SkinExpertiseDoctor />
      <SkinExpertiseGallery />
      <SkinExpertiseConnect />
      <SkinExpertiseFAQ />
      <Footer />
    </>
  )
}
