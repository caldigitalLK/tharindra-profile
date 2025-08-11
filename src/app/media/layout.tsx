import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Tharindra Kulasinghe - Media Coverage',
  description: 'Media coverage of Tharindra Kulasinghe, CIO Capital Alliance. News articles on digital transformation & fintech innovation in Sri Lanka.',
  keywords: 'Tharindra Kulasinghe, Media Coverage, Capital Alliance News, Digital Transformation, CIO News, Financial Technology, Sri Lanka FinTech, Technology Leadership News',
  openGraph: {
    title: 'Media Coverage - Tharindra Kulasinghe | Digital Transformation News',
    description: 'Media coverage of Tharindra Kulasinghe, CIO Capital Alliance. News articles on digital transformation & fintech innovation in Sri Lanka.',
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
