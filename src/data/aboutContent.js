import { siteConfig } from './siteConfig'

export const aboutContent = {
  badge: `Serving our valued clients for more than ${siteConfig.experienceYears} years`,
  title: siteConfig.firmName,
  subtitle: 'Your Trusted Partner in Delhi',
  image: '/images/about/intro.jpg',
  videoThumb: '/images/about/intro.jpg',
  /** Replace with your firm YouTube video id or keep demo video */
  youtubeId: 'ZXsQAXx_ao0',
  paragraphs: [
    `${siteConfig.firmName} is a reputed Chartered Accountant firm in Delhi, established in ${siteConfig.foundedYear}, with over ${siteConfig.experienceYears} years of experience delivering excellence in accounting, taxation, audit, and compliance services. As a trusted CA in Delhi, we provide comprehensive corporate solutions for businesses, entrepreneurs, and individuals.`,
    'Our highly skilled team specializes in taxation, finance, and corporate law — offering GST consultancy, ITR filing, company registration, transfer pricing, FEMA & RBI compliance, Virtual CFO, and strategic advisory. We help clients navigate compliance and financial challenges with confidence.',
    'Founded on the belief that every business deserves a trustworthy, professional, and affordable Chartered Accountant, we have built a strong reputation for integrity, accuracy, and client-centric service across Delhi and India.',
  ],
  cta: { label: 'Explore More About Us', href: '#contact' },
  mission: {
    title: 'Our Mission',
    text: 'To empower businesses and individuals by delivering reliable, high-quality financial, compliance, and advisory services with integrity, expertise, and a client-first approach — enabling sustainable growth and long-term success.',
  },
  vision: {
    title: 'Our Vision',
    text: 'To be the most trusted and respected Chartered Accountancy firm in Delhi and beyond, known for excellence in Corporate Services, Taxation, Audit, and Advisory, and for being a strategic partner in every client’s financial journey.',
  },
}

export const industries = [
  'Automotive',
  'Banking & Finance',
  'Capital Goods & Engineering',
  'Chemicals',
  'Energy',
  'Food & Processing',
  'Healthcare',
  'Hospitality',
  'Information Technology',
  'Logistics',
  'Media',
  'Non-Profit Organizations',
  'Oil & Gas',
  'Pharmaceuticals',
  'Real Estate',
  'Retail',
  'Trading',
  'Transportation',
]

export const overviewStats = [
  { value: '4000+', label: 'Clients' },
  { value: '15+', label: 'Team Members' },
  { value: '25+', label: 'Years' },
  { value: '5+', label: 'Countries' },
]
