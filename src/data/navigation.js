export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  {
    label: 'Services',
    href: '/services',
    children: [
      {
        title: 'Corporate Services',
        items: [
          { label: 'Company Registration', href: '/services/company-registration' },
          { label: 'Private Limited Company', href: '/services/private-limited-company' },
          { label: 'LLP Registration', href: '/services/llp-registration' },
          { label: 'One Person Company', href: '/services/one-person-company' },
          { label: 'Foreign Company Registration', href: '/services/foreign-company-registration' },
        ],
      },
      {
        title: 'Taxation',
        items: [
          { label: 'Income Tax / ITR Filing', href: '/services/income-tax-itr-filing' },
          { label: 'GST Registration & Returns', href: '/services/gst-registration-returns' },
          { label: 'NRI Taxation', href: '/services/nri-taxation' },
          { label: 'Transfer Pricing', href: '/services/transfer-pricing' },
          { label: 'Tax Planning & Advisory', href: '/services/tax-planning-advisory' },
        ],
      },
      {
        title: 'Audit & Assurance',
        items: [
          { label: 'Statutory Audit', href: '/services/statutory-audit' },
          { label: 'Tax Audit', href: '/services/tax-audit' },
          { label: 'GST Audit', href: '/services/gst-audit' },
          { label: 'Internal Audit', href: '/services/internal-audit' },
          { label: 'NGO Audit', href: '/services/ngo-audit' },
        ],
      },
      {
        title: 'Advisory & More',
        items: [
          { label: 'Virtual CFO Services', href: '/services/virtual-cfo-services' },
          { label: 'Business Valuation', href: '/services/business-valuation' },
          { label: 'FEMA & RBI Compliance', href: '/services/fema-rbi-compliance' },
          { label: 'Trademark Registration', href: '/services/trademark-registration' },
          { label: 'NGO Registration', href: '/services/ngo-registration' },
        ],
      },
    ],
  },
  { label: 'Our Team', href: '/team' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Publications', href: '/blogs' },
  { label: 'Career', href: '/career' },
  { label: 'Blogs', href: '/blogs' },
  { label: 'Contact Us', href: '/contact' },
]
