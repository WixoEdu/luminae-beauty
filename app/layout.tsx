import type { Metadata } from 'next'
import { Jost, Libre_Caslon_Text } from 'next/font/google'
import { GoogleAnalytics } from '@next/third-parties/google'
import { BookingProvider } from '@/context/BookingContext'
import JsonLd from '@/components/JsonLd'
import { siteSchema } from '@/lib/schema'
import { BASE_URL } from '@/lib/site'
import './globals.css'

const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-jost',
  display: 'swap',
})

const libreCaslon = Libre_Caslon_Text({
  subsets: ['latin'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-libre',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: 'La Clinique · Medicina Estética & Skin Expertise | Escazú',
  verification: {
    google: [process.env.GOOGLE_SITE_VERIFICATION, process.env.GOOGLE_SITE_VERIFICATION_WWW].filter(
      (token): token is string => Boolean(token)
    ),
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CR">
      <body className={`${jost.variable} ${libreCaslon.variable}`}>
        <JsonLd data={siteSchema} />
        <BookingProvider>{children}</BookingProvider>
      </body>
      {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && (
        <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID} />
      )}
    </html>
  )
}
