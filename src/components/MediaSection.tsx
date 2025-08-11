'use client'

import { motion } from 'framer-motion'
import BentoCard from './BentoCard'
import { ExternalLink, Calendar, Building2 } from 'lucide-react'

export default function MediaSection() {
  const mediaArticles = [
    {
      title: "CAL Introduces Systematic Investment Planning (SIP)",
      description: "Capital Alliance introduces SIP on CAL Online Mobile App, offering a smarter way to invest consistently through automated investment planning.",
      source: "Financial Times",
      date: "2024",
      url: "https://www.ft.lk/sectors/CAL-Introduces-Systematic-Investment-Planning-SIP-on-CAL-Online-Mobile-App-A-Smarter-Way-to-Invest-Consistently/20-780123",
      category: "Product Launch"
    },
    {
      title: "CAL Marks Key Milestone with CSE Listing",
      description: "Capital Alliance marks a significant milestone with its listing on the Colombo Stock Exchange, strengthening its position in Sri Lanka's financial sector.",
      source: "Daily Mirror",
      date: "2024",
      url: "https://www.dailymirror.lk/amp/business-news/CAL-marks-key-milestone-with-listing-on-Colombo-Stock-Exchange/273-310370",
      category: "Corporate News"
    },
    {
      title: "Inside CAL's Vision: 24 Years of Innovation",
      description: "An in-depth look at Capital Alliance's journey through 24 years of innovation and growth in Sri Lanka's capital markets.",
      source: "EconomyNext",
      date: "2024",
      url: "https://economynext.com/brand_voice/inside-cals-vision-insights-into-24-years-of-innovation-and-growth/",
      category: "Company Profile"
    },
    {
      title: "CAL Enhances Digital Platform",
      description: "Sri Lanka's Capital Alliance enhances its digital platform for stocks, treasuries, and unit trusts, improving client accessibility and experience.",
      source: "EconomyNext",
      date: "2024",
      url: "https://economynext.com/sri-lankas-cal-enhances-digital-platform-for-stocks-treasuries-unit-trusts-167127/",
      category: "Technology"
    },
    {
      title: "Tharindra Kulasinghe Interview with Biznomics",
      description: "CIO Tharindra Kulasinghe discusses digital transformation strategies and technology leadership at Capital Alliance in exclusive interview.",
      source: "CAL Sri Lanka",
      date: "2024",
      url: "https://cal.lk/tharindra-kulasinghe-interview-with-biznomics-cal-sri-lanka/",
      category: "Leadership"
    },
    {
      title: "CAL Winning at Tech-Driven Capital Markets",
      description: "How Capital Alliance is leading innovation in tech-driven capital markets through strategic digital transformation initiatives.",
      source: "EconomyNext",
      date: "2024",
      url: "https://economynext.com/brand_voice/watch-how-cal-is-winning-at-tech-driven-capital-markets-innovation/",
      category: "Innovation"
    },
    {
      title: "CAL Online 2.0 Revolutionizes Market Access",
      description: "Capital Alliance revolutionizes access to capital markets with the launch of CAL Online 2.0, providing enhanced digital investment solutions.",
      source: "Daily Mirror",
      date: "2024",
      url: "https://www.dailymirror.lk/print/business-news/Capital-Alliance-revolutionises-access-to-capital-markets-with-CAL-Online-2-0/273-284394",
      category: "Platform Launch"
    },
    {
      title: "Digital Initiatives Challenge Investment Banking Norms",
      description: "Capital Alliance Group's digital initiatives continue to challenge traditional norms of investment banking through innovative technology solutions.",
      source: "Financial Times",
      date: "2024",
      url: "https://www.ft.lk/financial-services/Capital-Alliance-Group-s-digital-initiatives-continue-to-challenge-norms-of-investment-banking/42-726318",
      category: "Industry Innovation"
    },
    {
      title: "CAL's Breakthrough with Retail Investors",
      description: "Capital Alliance achieves significant breakthrough with capital market retail investors through improved digital portals and accessibility.",
      source: "EconomyNext",
      date: "2024",
      url: "https://economynext.com/brand_voice/cal-portals-breakthrough-with-capital-market-retail-investors/",
      category: "Market Access"
    },
    {
      title: "CAL Starts Online IPO Subscription Portal",
      description: "Sri Lanka's Capital Alliance launches online portal for IPO subscriptions, streamlining the investment process for retail investors.",
      source: "EconomyNext",
      date: "2024",
      url: "https://economynext.com/sri-lankas-cal-starts-online-portal-for-ipo-subscriptions-87255/",
      category: "Digital Services"
    },
    {
      title: "CIO Inducted into National CIO List 2024",
      description: "Tharindra Kulasinghe, CIO of Capital Alliance, inducted into the prestigious National CIO List 2024, recognizing technology leadership excellence.",
      source: "Financial Times",
      date: "2024",
      url: "https://www.ft.lk/advertorial/CAL-CIO-Inducted-into-National-CIO-List-2024/10529-773737",
      category: "Recognition"
    },
    {
      title: "National CIO Forum 2025: Driving Digital Transformation",
      description: "Computer Society of Sri Lanka holds National CIO Forum 2025, focusing on driving digital transformation across industries.",
      source: "Financial Times",
      date: "2024",
      url: "https://www.ft.lk/front-page/CSSL-holds-National-CIO-Forum-2025-driving-digital-transformation/44-774036",
      category: "Industry Event"
    }
  ]

  const getCategoryColor = (category: string) => {
    const colors = {
      'Product Launch': 'from-blue-400 to-blue-600',
      'Corporate News': 'from-green-400 to-green-600',
      'Company Profile': 'from-purple-400 to-purple-600',
      'Technology': 'from-cyan-400 to-cyan-600',
      'Leadership': 'from-orange-400 to-orange-600',
      'Innovation': 'from-pink-400 to-pink-600',
      'Platform Launch': 'from-indigo-400 to-indigo-600',
      'Industry Innovation': 'from-teal-400 to-teal-600',
      'Market Access': 'from-emerald-400 to-emerald-600',
      'Digital Services': 'from-violet-400 to-violet-600',
      'Recognition': 'from-amber-400 to-amber-600',
      'Industry Event': 'from-rose-400 to-rose-600'
    }
    return colors[category as keyof typeof colors] || 'from-gray-400 to-gray-600'
  }

  return (
    <section className="py-12 md:py-20 px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl zen-heading mb-4 md:mb-6">Recent Coverage</h2>
          <div className="w-16 sm:w-24 h-1 bg-sumi-300 mx-auto mb-6 md:mb-8" />
          <p className="text-lg sm:text-xl zen-text max-w-3xl mx-auto leading-relaxed px-4 sm:px-0">
            Media coverage highlighting digital transformation, technology leadership, and innovation at Capital Alliance.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
          {mediaArticles.map((article, index) => (
            <BentoCard 
              key={article.url} 
              size="small" 
              delay={index * 0.1}
              className=""
            >
              <a 
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-full group"
              >
                <div className="h-full flex flex-col">
                  {/* Category Badge */}
                  <div className="flex items-center justify-between mb-3">
                    <div className={`px-2 py-1 rounded-lg bg-gradient-to-r ${getCategoryColor(article.category)} text-white text-xs font-medium`}>
                      {article.category}
                    </div>
                    <ExternalLink className="w-4 h-4 text-sumi-400 group-hover:text-sumi-600 transition-colors duration-200" />
                  </div>

                  {/* Article Title */}
                  <h3 className="text-base sm:text-lg zen-heading mb-3 group-hover:text-sumi-900 transition-colors duration-200 leading-tight">
                    {article.title}
                  </h3>

                  {/* Description */}
                  <p className="zen-text text-sm sm:text-base mb-4 flex-grow leading-relaxed line-clamp-3">
                    {article.description}
                  </p>

                  {/* Footer */}
                  <div className="mt-auto pt-3 border-t border-zen-200">
                    <div className="flex items-center justify-between text-xs sm:text-sm text-sumi-500">
                      <div className="flex items-center">
                        <Building2 className="w-3 h-3 mr-1" />
                        <span className="font-mono">{article.source}</span>
                      </div>
                      <div className="flex items-center">
                        <Calendar className="w-3 h-3 mr-1" />
                        <span className="font-mono">{article.date}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </a>
            </BentoCard>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12 md:mt-16"
        >
          <div className="bg-white/50 backdrop-blur-sm border border-zen-200 rounded-2xl p-6 md:p-8 max-w-2xl mx-auto">
            <h3 className="text-xl md:text-2xl zen-heading mb-4">Stay Updated</h3>
            <p className="zen-text mb-6 leading-relaxed">
              Follow our latest developments in digital transformation and technology innovation 
              in Sri Lanka's financial sector.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://www.linkedin.com/in/tharindra/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-sumi-900 text-white rounded-full hover:bg-sumi-800 transition-colors duration-200 text-center"
              >
                Follow on LinkedIn
              </a>
              <a
                href="https://cal.lk"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 border border-sumi-300 zen-text rounded-full hover:border-sumi-500 transition-colors duration-200 text-center"
              >
                Visit CAL Website
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
