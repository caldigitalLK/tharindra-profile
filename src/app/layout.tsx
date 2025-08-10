import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Tharindra Kulasinghe - Chief Information Officer',
  description: 'Chief Information Officer at Capital Alliance, driving digital transformation and technology innovation in Sri Lanka\'s financial sector.',
  keywords: 'CIO, Technology Leadership, Digital Transformation, Capital Alliance, Sri Lanka, FinTech',
  authors: [{ name: 'Tharindra Kulasinghe' }],
  robots: 'index, follow',
  metadataBase: new URL('https://tharindra-profile.pages.dev'),
  openGraph: {
    title: 'Tharindra Kulasinghe - Chief Information Officer',
    description: 'Chief Information Officer at Capital Alliance, driving digital transformation and technology innovation.',
    type: 'website',
    locale: 'en_US',
  }
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="font-japanese antialiased">
        {children}
      </body>
    </html>
  )
}
