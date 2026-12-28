import type { Metadata } from 'next'

export const BASE_URL = 'https://www.lacliniquecr.com'
export const SITE_NAME = 'La Clinique'
export const INSTAGRAM_URL = 'https://www.instagram.com/lacliniquecr/'
export const EMAIL = 'admin@lacliniquecr.com'

const OG_IMAGE = {
  url: '/og-la-clinique.jpg',
  width: 1200,
  height: 630,
  alt: 'Recepción de La Clinique en Momentum Escazú, Costa Rica',
}

type PageMetadata = {
  title: string
  description: string
  path: string
  image?: { url: string; width?: number; height?: number; alt: string }
  article?: { publishedTime: string; modifiedTime: string }
}

// Título, descripción, canonical y tarjetas para redes a partir de los mismos datos.
export function pageMetadata({ title, description, path, image = OG_IMAGE, article }: PageMetadata): Metadata {
  const shared = { title, description, url: path, siteName: SITE_NAME, locale: 'es_CR', images: [image] }

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: article ? { ...shared, type: 'article', ...article } : { ...shared, type: 'website' },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  }
}
