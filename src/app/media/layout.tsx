import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Media Coverage - Tharindra Kulasinghe | Digital Transformation News',
  description: 'Featured articles and news coverage highlighting digital transformation initiatives, technology leadership, and industry recognition at Capital Alliance by CIO Tharindra Kulasinghe.',
  keywords: 'Tharindra Kulasinghe, Media Coverage, Capital Alliance News, Digital Transformation, CIO News, Financial Technology, Sri Lanka FinTech, Technology Leadership News',
  openGraph: {
    title: 'Media Coverage - Tharindra Kulasinghe | Digital Transformation News',
    description: 'Featured articles and news coverage highlighting digital transformation initiatives and technology leadership at Capital Alliance.',
    type: 'website',
    url: 'https://tharindra.com/media',
  },
}

export default function MediaLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
