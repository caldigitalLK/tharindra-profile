# Tharindra Kulasinghe - Personal Profile

A minimalist, Japanese-inspired personal landing page built with Next.js and deployed on Cloudflare Workers.

## Features

- **Japanese Minimalist Design**: Clean, zen-inspired aesthetic with bento grid layout
- **Responsive Design**: Mobile-first approach with seamless cross-device experience
- **Performance Optimized**: Static site generation for lightning-fast loading
- **Cloudflare Workers**: Deployed on edge for global performance
- **Accessibility**: Built with semantic HTML and proper ARIA labels
- **SEO Optimized**: Meta tags, sitemap, and structured data

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS with custom Japanese-inspired design system
- **Animations**: Framer Motion for smooth, elegant interactions
- **Icons**: Lucide React for consistent iconography
- **Deployment**: Cloudflare Workers with Wrangler
- **Language**: TypeScript for type safety

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Wrangler CLI (for deployment)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd tharindra-profile
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
npm run export
```

### Deployment to Cloudflare Workers

1. Configure Wrangler (if not already done):
```bash
npx wrangler login
```

2. Deploy to Cloudflare Pages:
```bash
npm run deploy
```

## Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles and design system
│   ├── layout.tsx           # Root layout with metadata
│   ├── page.tsx            # Main landing page
│   └── sitemap.ts          # SEO sitemap generation
├── components/
│   ├── AboutSection.tsx     # About me section with bento cards
│   ├── AchievementsSection.tsx # Professional achievements
│   ├── BentoCard.tsx       # Reusable bento grid card component
│   ├── FocusSection.tsx    # Current focus areas
│   ├── Footer.tsx          # Site footer with links
│   ├── HeroSection.tsx     # Hero section with introduction
│   ├── Navigation.tsx      # Top navigation bar
│   └── SocialImpactSection.tsx # Social impact and foundation work
```

## Design Philosophy

The design follows Japanese minimalist principles:

- **Ma (間)**: Purposeful use of negative space
- **Kanso (簡素)**: Simplicity and elimination of clutter
- **Shibui (渋い)**: Subtle, understated beauty
- **Zen**: Balance and harmony in layout

### Color Palette

- **Zen Colors**: Light, airy tones (#fafafa to #171717)
- **Sumi Colors**: Deep, ink-inspired shades (#f8f8f8 to #111)
- **Accent Colors**: Subtle gradients for interactive elements

### Typography

- **Primary**: Noto Sans JP - Clean, readable Japanese-inspired font
- **Monospace**: JetBrains Mono - For technical elements and accents

## Performance Optimizations

- Static site generation for fast loading
- Optimized images and assets
- Minimal JavaScript bundle
- CSS-in-JS with Tailwind for optimal performance
- Cloudflare Edge deployment for global CDN

## License

© 2024 Tharindra Kulasinghe. All rights reserved.
