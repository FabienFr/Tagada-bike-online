import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import './globals.css'

const title = 'Triporteurs éco-conçus en location pour événements à votre image'
const description =
  'TAGADA BIKE conçoit et personnalise des triporteurs pour vos événements : activations de marque, street marketing, food show, collectivités… en location.'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://tagadabike.juicycreation.fr'),
  title,
  description,
  openGraph: { title, description, type: 'website', locale: 'fr_FR', siteName: 'Tagada Bike' },
  twitter: { card: 'summary_large_image' },
}

export const viewport: Viewport = { themeColor: '#fe4463' }

const RootLayout = ({ children }: { children: ReactNode }) => (
  <html lang="fr" data-scroll-behavior="smooth">
    <head>
      <link rel="preconnect" href="https://use.typekit.net" crossOrigin="anonymous" />
      <link rel="stylesheet" href="https://use.typekit.net/fgw4yqo.css" precedence="default" />
    </head>
    <body>{children}</body>
  </html>
)

export default RootLayout
