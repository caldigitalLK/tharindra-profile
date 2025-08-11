import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Tharindra Kulasinghe - Chief Information Officer',
  description: 'Chief Information Officer at Capital Alliance PLC (CAL), Sri Lanka\'s leading investment firm, spearheading comprehensive digital transformation initiatives across capital markets. Named in the prestigious National CIO List 2024 by the Computer Society of Sri Lanka as one of the youngest CIOs to receive this recognition. Leading innovative technology strategies including AI-powered investment analytics, blockchain integration for secure transactions, cloud infrastructure modernization, and advanced cybersecurity frameworks. Successfully launched CAL Online App & Portal providing 24/7 portfolio access, implemented video KYC and e-signature solutions for seamless digital onboarding, integrated JustPay payment systems, and introduced instant redemption capabilities for unit trust investments. Driving fintech innovation through systematic investment planning (SIP) automation, real-time market data analytics, and mobile-first investment platforms. Championing sustainable technology practices while ensuring regulatory compliance and data protection standards. Passionate about democratizing investment access through user-friendly digital solutions that remove traditional barriers to capital market participation in Sri Lanka.',
  keywords: [
    'Tharindra Kulasinghe',
    'Chief Information Officer',
    'CIO',
    'Capital Alliance',
    'Digital Transformation',
    'Technology Leadership',
    'FinTech',
    'Sri Lanka',
    'Financial Technology',
    'Innovation',
    'National CIO List 2024',
    'CAL Foundation',
    'Social Impact',
    'Digital Onboarding',
    'Cloud Migration',
    'Cybersecurity',
    'AI Analytics',
    'Payment Integration'
  ].join(', '),
  authors: [{ name: 'Tharindra Kulasinghe', url: 'https://www.linkedin.com/in/tharindra/' }],
  robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  metadataBase: new URL('https://tharindra.com'),
  alternates: {
    canonical: 'https://tharindra.com',
  },
  openGraph: {
    title: 'Tharindra Kulasinghe - Chief Information Officer',
    description: 'Chief Information Officer at Capital Alliance PLC, driving digital transformation and technology innovation in Sri Lanka\'s financial sector. National CIO List 2024 recipient.',
    type: 'profile',
    locale: 'en_US',
    url: 'https://tharindra.com',
    siteName: 'Tharindra Kulasinghe - Professional Profile',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Tharindra Kulasinghe - Chief Information Officer at Capital Alliance',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tharindra Kulasinghe - Chief Information Officer',
    description: 'Digital transformation leader at Capital Alliance PLC. National CIO List 2024 recipient.',
    images: ['/og-image.jpg'],
  },
  category: 'Technology Leadership',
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
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Tharindra Kulasinghe",
    "jobTitle": "Chief Information Officer",
    "description": "Chief Information Officer at Capital Alliance PLC, driving digital transformation and technology innovation in Sri Lanka's financial sector. National CIO List 2024 recipient.",
    "url": "https://tharindra.com",
    "image": "https://tharindra.com/og-image.jpg",
    "sameAs": [
      "https://www.linkedin.com/in/tharindra/",
      "https://cal.lk"
    ],
    "worksFor": {
      "@type": "Organization",
      "name": "Capital Alliance PLC",
      "url": "https://cal.lk",
      "description": "Leading financial services company in Sri Lanka"
    },
    "knowsAbout": [
      "Digital Transformation",
      "Financial Technology",
      "Cloud Computing",
      "Cybersecurity",
      "Artificial Intelligence",
      "Data Analytics",
      "Payment Systems",
      "Software Development",
      "Technology Leadership",
      "Innovation Management"
    ],
    "award": [
      {
        "@type": "Achievement",
        "name": "National CIO List 2024",
        "description": "Recognized as one of the youngest CIOs in Sri Lanka by the Computer Society of Sri Lanka",
        "dateReceived": "2024"
      }
    ],
    "alumniOf": [
      {
        "@type": "Organization",
        "name": "Computer Society of Sri Lanka"
      }
    ],
    "hasOccupation": {
      "@type": "Occupation",
      "name": "Chief Information Officer",
      "description": "Technology leadership role focused on digital transformation and innovation",
      "occupationLocation": {
        "@type": "Place",
        "name": "Sri Lanka"
      },
      "skills": [
        "Digital Transformation",
        "Technology Strategy",
        "Cloud Computing",
        "Cybersecurity",
        "AI & Analytics",
        "Payment Integration",
        "Team Leadership",
        "Innovation Management"
      ]
    }
  }

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </head>
      <body className="font-japanese antialiased">
        {children}
      </body>
    </html>
  )
}
