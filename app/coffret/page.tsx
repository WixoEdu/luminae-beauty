import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import CoffretConfigurator from '@/components/CoffretConfigurator'
import Footer from '@/components/Footer'
import JsonLd from '@/components/JsonLd'
import { breadcrumbSchema } from '@/lib/schema'
import { pageMetadata } from '@/lib/site'

export const metadata: Metadata = pageMetadata({
  title: 'Coffret de regalo | La Clinique · Escazú',
  description: 'Arma un coffret de regalo La Clinique: tarjeta Skin Expertise, bono en medicina estética, chocolates Fauchon París y nota manuscrita.',
  path: '/coffret',
  image: {
    url: '/coffret.webp',
    width: 2000,
    height: 1486,
    alt: 'Coffret de regalo La Clinique con chocolates y certificado Skin Expertise',
  },
})

export default function CoffretPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Coffret de regalo', path: '/coffret' }])} />
      <Nav />
      <CoffretConfigurator />
      <Footer />
    </>
  )
}
