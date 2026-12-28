import type { Post } from './posts'
import { BASE_URL, EMAIL, INSTAGRAM_URL, SITE_NAME } from './site'

// Datos estructurados (schema.org). Todo lo que se declara aquí debe estar
// también visible en el sitio; al cambiar un precio u horario, actualizar ambos.

const CLINIC_ID = `${BASE_URL}/#clinic`
const WEBSITE_ID = `${BASE_URL}/#website`
const CHARLOTTE_ID = `${BASE_URL}/skin-expertise#charlotte-dibon`

const absolute = (path: string) => new URL(path, BASE_URL).toString()

const service = (name: string, description: string) => ({
  '@type': 'Offer',
  itemOffered: { '@type': 'Service', name, description, provider: { '@id': CLINIC_ID } },
})

const clinic = {
  '@type': 'MedicalBusiness',
  '@id': CLINIC_ID,
  name: SITE_NAME,
  image: absolute('/og-la-clinique.jpg'),
  logo: absolute('/logo/la-clinique-logo.png'),
  description: 'Clínica boutique en Escazú, Costa Rica. Skin Expertise by Charlotte Dibon, medicina estética regenerativa y acompañamiento personalizado.',
  slogan: 'Cuidarte no es cambiarte. Es volver a confiar en tu piel.',
  url: BASE_URL,
  telephone: '+506-8970-0298',
  email: EMAIL,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Momentum Escazú, Autopista Próspero Fernández, San Rafael',
    addressLocality: 'Escazú',
    addressRegion: 'San José',
    addressCountry: 'CR',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '10:00',
      closes: '18:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Saturday',
      opens: '07:00',
      closes: '16:00',
    },
  ],
  founder: { '@id': CHARLOTTE_ID },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Skin Expertise y medicina estética regenerativa',
    itemListElement: [
      {
        ...service('Skin Expertise by Charlotte', 'Sesión individual de 1h30 con análisis de piel, protocolo facial personalizado y recomendaciones.'),
        price: 249,
        priceCurrency: 'USD',
        url: absolute('/skin-expertise'),
      },
      {
        ...service('Membresía Première', 'Acompañamiento mensual Skin Expertise con acceso prioritario a agenda.'),
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price: 209,
          priceCurrency: 'USD',
          unitCode: 'MON',
        },
      },
      service('Toxina Botulínica', 'Suaviza líneas de expresión con un resultado fresco y natural, bajo criterio médico.'),
      service('Radiesse · Bioestimulación', 'Mejora la firmeza facial y la calidad de la piel con resultados progresivos.'),
      service('Fillers · Ácido Hialurónico', 'Restaura y equilibra el rostro, según valoración médica.'),
      service('Armonización Facial', 'Estrategia personalizada que combina técnicas médicas y respeta la expresión.'),
    ],
  },
  sameAs: [INSTAGRAM_URL],
}

const website = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: BASE_URL,
  name: SITE_NAME,
  inLanguage: 'es-CR',
  publisher: { '@id': CLINIC_ID },
}

const charlotte = {
  '@type': 'Person',
  '@id': CHARLOTTE_ID,
  name: 'Charlotte Dibon',
  jobTitle: 'Skin Expert',
  description: 'Especialista en estética avanzada · CIDESCO Internacional, fundadora de La Clinique y creadora de la experiencia Skin Expertise.',
  image: absolute('/owner.jpg'),
  url: absolute('/skin-expertise'),
  nationality: { '@type': 'Country', name: 'Francia' },
  knowsLanguage: ['es', 'en', 'fr'],
  worksFor: { '@id': CLINIC_ID },
}

export const siteSchema = {
  '@context': 'https://schema.org',
  '@graph': [clinic, website, charlotte],
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Inicio', path: '/' }, ...items].map(({ name, path }, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: absolute(path),
    })),
  }
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  }
}

export function postSchema(post: Post) {
  const url = absolute(`/blog/${post.slug}`)

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: absolute(post.img),
    datePublished: post.publishedAt,
    dateModified: post.modifiedAt,
    inLanguage: 'es-CR',
    url,
    mainEntityOfPage: url,
    author: { '@id': CLINIC_ID },
    publisher: { '@id': CLINIC_ID },
    isPartOf: { '@id': WEBSITE_ID },
  }
}
