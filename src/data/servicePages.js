/** All service detail pages — slug maps to /services/:slug */

export const servicePages = [
  {
    slug: 'company-registration',
    category: 'Corporate Services',
    title: 'Company Registration',
    shortTitle: 'Company Registration',
    heroImage: '/images/hero/slide-1.jpg',
    image: '/images/gallery/work-1.jpg',
    summary:
      'End-to-end company registration in India including Private Limited, Public Limited, OPC, and more — with complete ROC compliance support from Bansal & Co., Delhi.',
    overview: [
      'Starting a company in India requires careful choice of structure, documentation, and regulatory filings. Bansal & Co. guides entrepreneurs and corporates through every step of company registration in Delhi and pan-India.',
      'We handle name reservation, DSC/DIN, incorporation filings, PAN/TAN, bank account facilitation, and post-incorporation compliances so you can focus on building your business.',
    ],
    highlights: [
      'Name availability & reservation (SPICe+)',
      'DSC, DIN and incorporation documents',
      'MOA / AOA drafting support',
      'PAN, TAN & GST registration assistance',
      'First board resolutions & statutory registers',
      'Post-incorporation ROC guidance',
    ],
    process: [
      { step: '01', title: 'Consultation', text: 'Understand business model and recommend the right entity type.' },
      { step: '02', title: 'Documentation', text: 'Collect KYC, prepare incorporation forms and charter documents.' },
      { step: '03', title: 'Filing', text: 'File with MCA and track approval till Certificate of Incorporation.' },
      { step: '04', title: 'Post Setup', text: 'Bank account, GST, and first compliance checklist.' },
    ],
    faqs: [
      { q: 'How long does company registration take?', a: 'Typically 7–15 working days depending on name approval and document completeness.' },
      { q: 'Which structure is best for startups?', a: 'Private Limited Company is the most popular for fundraising and limited liability.' },
    ],
    related: ['private-limited-company', 'llp-registration', 'one-person-company'],
  },
  {
    slug: 'private-limited-company',
    category: 'Corporate Services',
    title: 'Private Limited Company Registration',
    shortTitle: 'Private Limited Company',
    heroImage: '/images/services/banner.jpg',
    image: '/images/hero/slide-1.jpg',
    summary:
      'Register a Private Limited Company — the preferred structure for startups and growing businesses seeking limited liability and investor readiness.',
    overview: [
      'A Private Limited Company offers limited liability, separate legal identity, and easier fundraising. It is ideal for founders who plan to scale.',
      'Our Delhi CA team manages SPICe+ filings, share capital structuring, and director onboarding with clear timelines and transparent fees.',
    ],
    highlights: [
      'Minimum 2 directors & 2 shareholders',
      'Limited liability protection',
      'Better credibility with banks & investors',
      'Share transfer & capital raising flexibility',
      'Mandatory ROC annual compliances support',
    ],
    process: [
      { step: '01', title: 'Entity Planning', text: 'Shareholding, directors, and capital structure advisory.' },
      { step: '02', title: 'Name & Docs', text: 'Name approval and preparation of incorporation forms.' },
      { step: '03', title: 'Incorporation', text: 'MCA filing and Certificate of Incorporation.' },
      { step: '04', title: 'Kickoff', text: 'Bank account, GST, and compliance calendar.' },
    ],
    faqs: [
      { q: 'Is FDI allowed in a Private Limited Company?', a: 'Yes, subject to sectoral caps and FEMA/RBI rules. We also advise on FDI compliance.' },
    ],
    related: ['company-registration', 'foreign-company-registration', 'corporate-compliance'],
  },
  {
    slug: 'llp-registration',
    category: 'Corporate Services',
    title: 'LLP Registration',
    shortTitle: 'LLP Registration',
    heroImage: '/images/services/banner.jpg',
    image: '/images/gallery/work-1.jpg',
    summary:
      'Limited Liability Partnership registration for professionals and businesses wanting flexibility with limited liability.',
    overview: [
      'LLP combines the flexibility of a partnership with limited liability protection. It suits professional firms, consultants, and SMEs.',
      'We assist with LLP agreement drafting, FiLLiP filing, DPIN, and annual LLP Form 11 / Form 8 compliances.',
    ],
    highlights: [
      'Minimum 2 designated partners',
      'Lower compliance vs Private Limited',
      'Flexible profit sharing',
      'LLP Agreement drafting support',
    ],
    process: [
      { step: '01', title: 'Partner Setup', text: 'DPIN, DSC and partner KYC.' },
      { step: '02', title: 'Name & Agreement', text: 'Name reservation and LLP agreement.' },
      { step: '03', title: 'Incorporation', text: 'FiLLiP filing and certificate.' },
      { step: '04', title: 'Compliance', text: 'Annual filings and tax registration.' },
    ],
    faqs: [],
    related: ['company-registration', 'partnership-registration', 'one-person-company'],
  },
  {
    slug: 'one-person-company',
    category: 'Corporate Services',
    title: 'One Person Company (OPC) Registration',
    shortTitle: 'One Person Company',
    heroImage: '/images/services/banner.jpg',
    image: '/images/hero/slide-4.jpg',
    summary:
      'OPC registration for solo entrepreneurs who want corporate benefits with a single member structure.',
    overview: [
      'One Person Company allows a single entrepreneur to enjoy limited liability and a separate legal identity.',
      'We guide you through nominee appointment, incorporation, and conversion options when you grow.',
    ],
    highlights: [
      'Single member + nominee',
      'Limited liability',
      'Corporate brand credibility',
      'Conversion path to Private Limited',
    ],
    process: [
      { step: '01', title: 'Eligibility Check', text: 'Confirm OPC eligibility and nominee.' },
      { step: '02', title: 'Filing', text: 'SPICe+ incorporation for OPC.' },
      { step: '03', title: 'Setup', text: 'PAN, bank, and GST as needed.' },
      { step: '04', title: 'Growth Plan', text: 'Advisory on conversion when scaling.' },
    ],
    faqs: [],
    related: ['private-limited-company', 'company-registration', 'llp-registration'],
  },
  {
    slug: 'foreign-company-registration',
    category: 'Corporate Services',
    title: 'Foreign Company Registration in India',
    shortTitle: 'Foreign Company Registration',
    heroImage: '/images/services/banner.jpg',
    image: '/images/hero/slide-2.jpg',
    summary:
      'Setup a subsidiary, branch, or liaison office in India with FEMA, RBI, and MCA compliance support.',
    overview: [
      'Foreign companies entering India need the right entry vehicle — subsidiary, branch, or project office — plus FDI and FEMA compliance.',
      'Bansal & Co. supports India entry strategy, incorporation, RBI reporting, and ongoing corporate compliance from Delhi.',
    ],
    highlights: [
      'Wholly owned subsidiary setup',
      'Branch / liaison / project office advisory',
      'FDI reporting (FC-GPR / FC-TRS)',
      'FEMA & RBI compliance',
    ],
    process: [
      { step: '01', title: 'Entry Strategy', text: 'Choose subsidiary vs branch vs liaison.' },
      { step: '02', title: 'Approvals', text: 'Sectoral checks and documentation.' },
      { step: '03', title: 'Incorporation', text: 'MCA filings and bank account.' },
      { step: '04', title: 'Reporting', text: 'RBI / FEMA post-investment filings.' },
    ],
    faqs: [],
    related: ['foreign-investment-approvals', 'fema-rbi-compliance', 'company-registration'],
  },
  {
    slug: 'company-law-consultant',
    category: 'Corporate Services',
    title: 'Company Law Consultant',
    shortTitle: 'Company Law Consultant',
    heroImage: '/images/services/banner.jpg',
    image: '/images/gallery/office-1.jpg',
    summary:
      'Companies Act advisory, ROC filings, board support, and secretarial compliance for corporates in Delhi.',
    overview: [
      'Stay compliant with the Companies Act, 2013 through timely ROC filings, board documentation, and secretarial support.',
      'We act as your company law consultants for annual returns, event-based filings, and governance hygiene.',
    ],
    highlights: [
      'AOC-4 / MGT-7 filings',
      'Board & shareholder meeting support',
      'Statutory registers maintenance',
      'Event-based ROC forms',
    ],
    process: [
      { step: '01', title: 'Health Check', text: 'Review pending filings and risks.' },
      { step: '02', title: 'Calendar', text: 'Build compliance calendar.' },
      { step: '03', title: 'Execution', text: 'Prepare and file ROC forms.' },
      { step: '04', title: 'Governance', text: 'Ongoing secretarial advisory.' },
    ],
    faqs: [],
    related: ['corporate-compliance', 'statutory-audit', 'company-registration'],
  },
  {
    slug: 'income-tax-itr-filing',
    category: 'Taxation',
    title: 'Income Tax / ITR Filing',
    shortTitle: 'Income Tax / ITR Filing',
    heroImage: '/images/services/banner.jpg',
    image: '/images/gallery/work-1.jpg',
    summary:
      'Accurate ITR filing for individuals, professionals, and businesses with tax planning to minimise liability legally.',
    overview: [
      'Filing Income Tax Returns on time protects you from notices and penalties. We prepare and file ITRs across applicable forms with supporting computations.',
      'Our tax consultants in Delhi also help with advance tax, refunds, and notice responses.',
    ],
    highlights: [
      'ITR-1 to ITR-7 support',
      'Capital gains & salary tax',
      'Business & professional returns',
      'Tax notice assistance',
    ],
    process: [
      { step: '01', title: 'Document Review', text: 'Form 16, AIS, TIS, books, and investments.' },
      { step: '02', title: 'Computation', text: 'Taxable income and deductions.' },
      { step: '03', title: 'Filing', text: 'e-File ITR and verification.' },
      { step: '04', title: 'Follow-up', text: 'Refund tracking and notice support.' },
    ],
    faqs: [],
    related: ['tax-planning-advisory', 'nri-taxation', 'gst-registration-returns'],
  },
  {
    slug: 'gst-registration-returns',
    category: 'Taxation',
    title: 'GST Registration & Returns',
    shortTitle: 'GST Registration & Returns',
    heroImage: '/images/hero/slide-1.jpg',
    image: '/images/gallery/work-1.jpg',
    summary:
      'GST registration, monthly/quarterly returns, reconciliations, and advisory for Delhi businesses.',
    overview: [
      'GST compliance requires timely registration, accurate invoicing, and return filing. We manage GSTR-1, GSTR-3B, GSTR-9 and reconciliations.',
      'We also advise on input tax credit, e-invoicing, and GST notices.',
    ],
    highlights: [
      'New GST registration',
      'GSTR-1 / 3B / 9 filing',
      'ITC reconciliation',
      'E-invoice & e-way bill guidance',
    ],
    process: [
      { step: '01', title: 'Registration', text: 'Apply and obtain GSTIN.' },
      { step: '02', title: 'Setup', text: 'Invoicing and compliance process.' },
      { step: '03', title: 'Monthly Filing', text: 'Return preparation and filing.' },
      { step: '04', title: 'Review', text: 'Annual return and audits as needed.' },
    ],
    faqs: [],
    related: ['gst-audit', 'income-tax-itr-filing', 'tax-planning-advisory'],
  },
  {
    slug: 'nri-taxation',
    category: 'Taxation',
    title: 'NRI Taxation',
    shortTitle: 'NRI Taxation',
    heroImage: '/images/services/banner.jpg',
    image: '/images/hero/slide-3.jpg',
    summary:
      'Tax advisory for NRIs on Indian income, property, capital gains, DTAA, and ITR filing.',
    overview: [
      'NRIs often face complex rules on residential status, property income, capital gains, and remittances. We provide clear, compliant tax planning.',
      'Our team assists with ITR filing, Form 15CA/CB, and DTAA benefit claims.',
    ],
    highlights: [
      'Residential status analysis',
      'Property & capital gains tax',
      'DTAA advisory',
      '15CA / 15CB certificates',
    ],
    process: [
      { step: '01', title: 'Status Check', text: 'Determine RNOR / NRI status.' },
      { step: '02', title: 'Income Mapping', text: 'Identify taxable Indian income.' },
      { step: '03', title: 'Planning', text: 'DTAA and deduction optimisation.' },
      { step: '04', title: 'Filing', text: 'ITR and remittance documentation.' },
    ],
    faqs: [],
    related: ['income-tax-itr-filing', 'transfer-pricing', 'fema-rbi-compliance'],
  },
  {
    slug: 'transfer-pricing',
    category: 'Taxation',
    title: 'Transfer Pricing',
    shortTitle: 'Transfer Pricing',
    heroImage: '/images/services/banner.jpg',
    image: '/images/gallery/work-2.jpg',
    summary:
      'Transfer pricing documentation, benchmarking, and compliance for domestic and international related-party transactions.',
    overview: [
      'Related-party transactions must follow arm’s length principles. We support TP study, documentation, and Form 3CEB reporting.',
      'Our advisory helps reduce assessment risk while keeping group structures efficient.',
    ],
    highlights: [
      'TP documentation & study',
      'Benchmarking analysis',
      'Form 3CEB support',
      'Assessment assistance',
    ],
    process: [
      { step: '01', title: 'Scoping', text: 'Map related-party transactions.' },
      { step: '02', title: 'Study', text: 'Method selection and benchmarking.' },
      { step: '03', title: 'Documentation', text: 'Master / local file support.' },
      { step: '04', title: 'Compliance', text: '3CEB and audit coordination.' },
    ],
    faqs: [],
    related: ['nri-taxation', 'foreign-investment-approvals', 'tax-audit'],
  },
  {
    slug: 'tax-planning-advisory',
    category: 'Taxation',
    title: 'Tax Planning & Advisory',
    shortTitle: 'Tax Planning & Advisory',
    heroImage: '/images/services/banner.jpg',
    image: '/images/about/intro.jpg',
    summary:
      'Proactive tax planning for individuals and businesses to optimise liability within the legal framework.',
    overview: [
      'Good tax planning is year-round — not only at filing time. We design structures and investment approaches aligned with your goals.',
      'From salary structuring to business deductions and advance tax, our Delhi tax advisors stay practical and compliant.',
    ],
    highlights: [
      'Personal & corporate tax planning',
      'Investment & deduction advisory',
      'Advance tax estimates',
      'Restructuring tax impact analysis',
    ],
    process: [
      { step: '01', title: 'Review', text: 'Current income and tax profile.' },
      { step: '02', title: 'Plan', text: 'Legal optimisation opportunities.' },
      { step: '03', title: 'Implement', text: 'Documentation and process changes.' },
      { step: '04', title: 'Monitor', text: 'Quarterly reviews and filing.' },
    ],
    faqs: [],
    related: ['income-tax-itr-filing', 'gst-registration-returns', 'virtual-cfo-services'],
  },
  {
    slug: 'statutory-audit',
    category: 'Audit & Assurance',
    title: 'Statutory Audit',
    shortTitle: 'Statutory Audit',
    heroImage: '/images/services/banner.jpg',
    image: '/images/gallery/office-1.jpg',
    summary:
      'Independent statutory audits under the Companies Act with professional reporting and governance insights.',
    overview: [
      'Statutory audit enhances stakeholder confidence and ensures financial statements present a true and fair view.',
      'Bansal & Co. conducts risk-based audits for companies, with clear communication to management and the board.',
    ],
    highlights: [
      'Companies Act audit',
      'Risk-based audit approach',
      'Internal control observations',
      'Board presentation support',
    ],
    process: [
      { step: '01', title: 'Planning', text: 'Risk assessment and audit plan.' },
      { step: '02', title: 'Fieldwork', text: 'Testing and evidence gathering.' },
      { step: '03', title: 'Reporting', text: 'Draft report and management letter.' },
      { step: '04', title: 'Finalisation', text: 'Signed audit report.' },
    ],
    faqs: [],
    related: ['tax-audit', 'internal-audit', 'corporate-compliance'],
  },
  {
    slug: 'tax-audit',
    category: 'Audit & Assurance',
    title: 'Tax Audit',
    shortTitle: 'Tax Audit',
    heroImage: '/images/hero/slide-1.jpg',
    image: '/images/gallery/work-1.jpg',
    summary:
      'Tax audit under Income Tax Act with Form 3CD reporting and practical remediation advice.',
    overview: [
      'Tax audit is mandatory for eligible assessees. We prepare Form 3CA/3CB and 3CD with thorough clause-wise review.',
      'Our focus is accuracy, deadline adherence, and reducing future scrutiny risk.',
    ],
    highlights: [
      'Form 3CD reporting',
      'Books & clause review',
      'Disallowance identification',
      'Deadline-driven delivery',
    ],
    process: [
      { step: '01', title: 'Kickoff', text: 'Books and information checklist.' },
      { step: '02', title: 'Review', text: 'Clause-wise examination.' },
      { step: '03', title: 'Draft', text: 'Share observations for closure.' },
      { step: '04', title: 'E-filing', text: 'Final tax audit report upload.' },
    ],
    faqs: [],
    related: ['statutory-audit', 'income-tax-itr-filing', 'gst-audit'],
  },
  {
    slug: 'gst-audit',
    category: 'Audit & Assurance',
    title: 'GST Audit',
    shortTitle: 'GST Audit',
    heroImage: '/images/services/banner.jpg',
    image: '/images/gallery/work-2.jpg',
    summary:
      'GST audit and health checks covering returns, ITC, and reconciliation for businesses.',
    overview: [
      'GST audits and reviews help identify ITC leakage, mismatch risks, and procedural gaps before departmental scrutiny.',
      'We reconcile books with GSTR data and recommend corrective actions.',
    ],
    highlights: [
      'GSTR vs books reconciliation',
      'ITC eligibility review',
      'E-invoice compliance check',
      'Risk mitigation report',
    ],
    process: [
      { step: '01', title: 'Data Pull', text: 'Returns, invoices, and ledgers.' },
      { step: '02', title: 'Reconcile', text: 'Identify mismatches.' },
      { step: '03', title: 'Analyse', text: 'ITC and liability risks.' },
      { step: '04', title: 'Report', text: 'Findings and action plan.' },
    ],
    faqs: [],
    related: ['gst-registration-returns', 'tax-audit', 'internal-audit'],
  },
  {
    slug: 'internal-audit',
    category: 'Audit & Assurance',
    title: 'Internal Audit',
    shortTitle: 'Internal Audit',
    heroImage: '/images/services/banner.jpg',
    image: '/images/hero/slide-3.jpg',
    summary:
      'Internal audits focused on process improvement, controls, and operational risk for growing organisations.',
    overview: [
      'Internal audit goes beyond compliance — it strengthens controls, efficiency, and fraud prevention.',
      'We design scoped reviews for finance, procurement, inventory, and revenue cycles.',
    ],
    highlights: [
      'Process & control reviews',
      'Fraud risk assessment',
      'SOP recommendations',
      'Management dashboards',
    ],
    process: [
      { step: '01', title: 'Scope', text: 'Agree risk areas and timeline.' },
      { step: '02', title: 'Fieldwork', text: 'Walkthroughs and testing.' },
      { step: '03', title: 'Findings', text: 'Rate risks and root causes.' },
      { step: '04', title: 'Follow-up', text: 'Track remediation.' },
    ],
    faqs: [],
    related: ['statutory-audit', 'due-diligence', 'virtual-cfo-services'],
  },
  {
    slug: 'ngo-audit',
    category: 'Audit & Assurance',
    title: 'NGO Audit',
    shortTitle: 'NGO Audit',
    heroImage: '/images/services/banner.jpg',
    image: '/images/about/video-2.jpg',
    summary:
      'Specialised audits for trusts, societies, and Section-8 companies including donor and FCRA-related reviews.',
    overview: [
      'Non-profits need transparent reporting for donors, regulators, and 12A/80G continuity.',
      'We audit NGOs with sensitivity to grant conditions, utilisation certificates, and compliance calendars.',
    ],
    highlights: [
      'Trust / society / Sec-8 audits',
      'Utilisation certificates',
      'Donor reporting support',
      'FCRA compliance coordination',
    ],
    process: [
      { step: '01', title: 'Understanding', text: 'Grant terms and accounting.' },
      { step: '02', title: 'Audit', text: 'Transaction and compliance testing.' },
      { step: '03', title: 'Reporting', text: 'Audit report and UC formats.' },
      { step: '04', title: 'Advisory', text: 'Process improvements.' },
    ],
    faqs: [],
    related: ['ngo-registration', 'fcra-registration', 'statutory-audit'],
  },
  {
    slug: 'virtual-cfo-services',
    category: 'Advisory',
    title: 'Virtual CFO Services',
    shortTitle: 'Virtual CFO Services',
    heroImage: '/images/services/banner.jpg',
    image: '/images/about/video-1.jpg',
    summary:
      'Outsourced CFO support for startups and SMEs — MIS, cash flow, compliance oversight, and board reporting.',
    overview: [
      'Not every business needs a full-time CFO. Our Virtual CFO service gives you senior finance leadership on a flexible engagement.',
      'We cover budgeting, MIS, fundraising readiness, and compliance supervision.',
    ],
    highlights: [
      'Monthly MIS & cash flow',
      'Budget vs actual reviews',
      'Compliance oversight',
      'Investor / board packs',
    ],
    process: [
      { step: '01', title: 'Diagnose', text: 'Finance process assessment.' },
      { step: '02', title: 'Design', text: 'Reporting cadence and KPIs.' },
      { step: '03', title: 'Deliver', text: 'Monthly CFO reviews.' },
      { step: '04', title: 'Scale', text: 'Support fundraising and growth.' },
    ],
    faqs: [],
    related: ['business-valuation', 'corporate-compliance', 'tax-planning-advisory'],
  },
  {
    slug: 'business-valuation',
    category: 'Advisory',
    title: 'Business Valuation',
    shortTitle: 'Business Valuation',
    heroImage: '/images/services/banner.jpg',
    image: '/images/gallery/clients-1.jpg',
    summary:
      'Independent business valuation for funding, ESOP, M&A, and regulatory requirements.',
    overview: [
      'Valuation needs a clear methodology and defensible assumptions. We prepare valuation reports for startups and established companies.',
      'Use cases include fundraising, share transfers, ESOP, and FEMA pricing guidelines.',
    ],
    highlights: [
      'DCF / market / asset methods',
      'Fundraising valuation',
      'ESOP & share transfer',
      'FEMA pricing support',
    ],
    process: [
      { step: '01', title: 'Brief', text: 'Purpose and information list.' },
      { step: '02', title: 'Analysis', text: 'Financial model and comps.' },
      { step: '03', title: 'Draft Report', text: 'Share workings for discussion.' },
      { step: '04', title: 'Final Report', text: 'Signed valuation opinion.' },
    ],
    faqs: [],
    related: ['virtual-cfo-services', 'due-diligence', 'foreign-investment-approvals'],
  },
  {
    slug: 'fema-rbi-compliance',
    category: 'Advisory',
    title: 'FEMA & RBI Compliance',
    shortTitle: 'FEMA & RBI Compliance',
    heroImage: '/images/services/banner.jpg',
    image: '/images/hero/slide-2.jpg',
    summary:
      'FEMA advisory, FDI reporting, outward remittances, and RBI compounding support.',
    overview: [
      'Cross-border investments and remittances must follow FEMA and RBI rules. We help you stay compliant and avoid compounding risks.',
      'Services include FC-GPR, FC-TRS, ODI, and 15CA/CB coordination.',
    ],
    highlights: [
      'FDI reporting',
      'ODI / outbound investment',
      'Remittance documentation',
      'Compounding assistance',
    ],
    process: [
      { step: '01', title: 'Transaction Review', text: 'Map FEMA implications.' },
      { step: '02', title: 'Documentation', text: 'Prepare filings and certificates.' },
      { step: '03', title: 'Submission', text: 'RBI / AD bank coordination.' },
      { step: '04', title: 'Record Keeping', text: 'Compliance trail for audits.' },
    ],
    faqs: [],
    related: ['foreign-investment-approvals', 'foreign-company-registration', 'nri-taxation'],
  },
  {
    slug: 'due-diligence',
    category: 'Advisory',
    title: 'Due Diligence',
    shortTitle: 'Due Diligence',
    heroImage: '/images/services/banner.jpg',
    image: '/images/gallery/team-2.jpg',
    summary:
      'Financial and tax due diligence for acquisitions, investments, and strategic partnerships.',
    overview: [
      'Before you invest or acquire, due diligence uncovers risks in numbers, taxes, and compliance.',
      'Our DD reports highlight deal issues, adjustments, and post-deal priorities.',
    ],
    highlights: [
      'Financial due diligence',
      'Tax due diligence',
      'Compliance red flags',
      'Deal negotiation insights',
    ],
    process: [
      { step: '01', title: 'Scope', text: 'Define DD coverage and timeline.' },
      { step: '02', title: 'Data Room', text: 'Review books and contracts.' },
      { step: '03', title: 'Analysis', text: 'Quality of earnings and risks.' },
      { step: '04', title: 'Report', text: 'Findings for decision makers.' },
    ],
    faqs: [],
    related: ['business-valuation', 'internal-audit', 'virtual-cfo-services'],
  },
  {
    slug: 'trademark-registration',
    category: 'Intellectual Property',
    title: 'Trademark Registration',
    shortTitle: 'Trademark Registration',
    heroImage: '/images/services/banner.jpg',
    image: '/images/gallery/work-1.jpg',
    summary:
      'Protect your brand name and logo with trademark search, filing, and prosecution support.',
    overview: [
      'A registered trademark protects your brand identity and builds market goodwill.',
      'We assist with search, classification, filing, and responses to examination reports.',
    ],
    highlights: [
      'Trademark search',
      'Application filing',
      'Objection handling',
      'Renewal reminders',
    ],
    process: [
      { step: '01', title: 'Search', text: 'Check conflicting marks.' },
      { step: '02', title: 'File', text: 'Apply in correct classes.' },
      { step: '03', title: 'Prosecute', text: 'Reply to objections.' },
      { step: '04', title: 'Register', text: 'Obtain registration certificate.' },
    ],
    faqs: [],
    related: ['copyright-registration', 'design-registration', 'patent-registration'],
  },
  {
    slug: 'copyright-registration',
    category: 'Intellectual Property',
    title: 'Copyright Registration',
    shortTitle: 'Copyright Registration',
    heroImage: '/images/services/banner.jpg',
    image: '/images/about/intro.jpg',
    summary:
      'Copyright registration for creative works, software, content, and publications.',
    overview: [
      'Copyright protects original literary, artistic, and software works. Registration strengthens enforcement.',
      'We help prepare applications and supporting documentation for creators and businesses.',
    ],
    highlights: [
      'Literary & software works',
      'Application drafting',
      'Diary number tracking',
      'Certificate follow-up',
    ],
    process: [
      { step: '01', title: 'Work Review', text: 'Identify protectable work.' },
      { step: '02', title: 'Application', text: 'File with Copyright Office.' },
      { step: '03', title: 'Queries', text: 'Respond to objections if any.' },
      { step: '04', title: 'Certificate', text: 'Receive registration.' },
    ],
    faqs: [],
    related: ['trademark-registration', 'design-registration', 'patent-registration'],
  },
  {
    slug: 'design-registration',
    category: 'Intellectual Property',
    title: 'Design Registration',
    shortTitle: 'Design Registration',
    heroImage: '/images/services/banner.jpg',
    image: '/images/gallery/office-1.jpg',
    summary:
      'Protect industrial designs — shape, configuration, pattern, and ornamentation.',
    overview: [
      'Design registration safeguards the visual appearance of products and packaging.',
      'We support filing under the Designs Act with drawings and novelty statements.',
    ],
    highlights: [
      'Novelty assessment support',
      'Drawing preparation guidance',
      'Design application filing',
      'Prosecution support',
    ],
    process: [
      { step: '01', title: 'Assess', text: 'Check design registrability.' },
      { step: '02', title: 'Prepare', text: 'Views and application forms.' },
      { step: '03', title: 'File', text: 'Submit to Design Office.' },
      { step: '04', title: 'Follow-up', text: 'Handle office actions.' },
    ],
    faqs: [],
    related: ['trademark-registration', 'patent-registration', 'copyright-registration'],
  },
  {
    slug: 'patent-registration',
    category: 'Intellectual Property',
    title: 'Patent Registration',
    shortTitle: 'Patent Registration',
    heroImage: '/images/hero/slide-1.jpg',
    image: '/images/gallery/work-1.jpg',
    summary:
      'Guidance on patentability, provisional filing coordination, and inventor documentation support.',
    overview: [
      'Patents protect inventions and create commercial exclusivity. Early documentation is critical.',
      'We coordinate patent-related compliance and connect you with specialised filing workflows for inventors and startups.',
    ],
    highlights: [
      'Invention disclosure support',
      'Provisional filing coordination',
      'Prior-art discussion support',
      'Commercialisation advisory',
    ],
    process: [
      { step: '01', title: 'Disclosure', text: 'Capture invention details.' },
      { step: '02', title: 'Strategy', text: 'Provisional vs complete filing.' },
      { step: '03', title: 'Coordination', text: 'Application preparation support.' },
      { step: '04', title: 'Next Steps', text: 'Prosecution roadmap.' },
    ],
    faqs: [],
    related: ['trademark-registration', 'design-registration', 'business-valuation'],
  },
  {
    slug: 'ngo-registration',
    category: 'NGO',
    title: 'NGO Registration',
    shortTitle: 'NGO Registration',
    heroImage: '/images/services/banner.jpg',
    image: '/images/about/video-2.jpg',
    summary:
      'Register Trust, Society, or Section-8 Company and obtain 12A / 80G with expert CA support in Delhi.',
    overview: [
      'Choosing the right non-profit structure depends on your activities, fundraising plans, and governance needs.',
      'We help register NGOs and set up tax exemptions and compliance systems from day one.',
    ],
    highlights: [
      'Trust / Society / Sec-8 setup',
      '12A & 80G assistance',
      'NGO Darpan support',
      'Compliance calendar',
    ],
    process: [
      { step: '01', title: 'Structure', text: 'Recommend Trust vs Society vs Sec-8.' },
      { step: '02', title: 'Register', text: 'Draft deeds / MoA and file.' },
      { step: '03', title: 'Exemptions', text: '12A / 80G applications.' },
      { step: '04', title: 'Operate', text: 'Accounting and audit setup.' },
    ],
    faqs: [],
    related: ['trust-registration', 'section-8-company', 'fcra-registration'],
  },
  {
    slug: 'trust-registration',
    category: 'NGO',
    title: 'Trust Registration',
    shortTitle: 'Trust Registration',
    heroImage: '/images/services/banner.jpg',
    image: '/images/gallery/clients-1.jpg',
    summary:
      'Public charitable trust registration with deed drafting and tax exemption guidance.',
    overview: [
      'A trust is a common vehicle for charitable activities. Proper deed drafting and registration are essential.',
      'We assist with trust deed, registration, and subsequent 12A/80G filings.',
    ],
    highlights: [
      'Trust deed drafting',
      'Registration support',
      'Trustee KYC & process',
      'Tax exemption roadmap',
    ],
    process: [
      { step: '01', title: 'Objects', text: 'Define charitable objects.' },
      { step: '02', title: 'Deed', text: 'Draft and review trust deed.' },
      { step: '03', title: 'Register', text: 'Complete registration formalities.' },
      { step: '04', title: 'Tax Setup', text: 'Apply for exemptions.' },
    ],
    faqs: [],
    related: ['ngo-registration', 'society-registration', 'ngo-audit'],
  },
  {
    slug: 'society-registration',
    category: 'NGO',
    title: 'Society Registration',
    shortTitle: 'Society Registration',
    heroImage: '/images/services/banner.jpg',
    image: '/images/gallery/team-1.jpg',
    summary:
      'Society registration for cultural, educational, and charitable associations.',
    overview: [
      'Societies are member-driven organisations suited for community and educational initiatives.',
      'We help prepare MoA/rules and complete registrar formalities.',
    ],
    highlights: [
      'MoA & rules drafting',
      'Member documentation',
      'Registrar filing',
      'Post-registration compliance',
    ],
    process: [
      { step: '01', title: 'Formation', text: 'Members and governing body.' },
      { step: '02', title: 'Documents', text: 'MoA and bye-laws.' },
      { step: '03', title: 'Filing', text: 'Submit to Registrar of Societies.' },
      { step: '04', title: 'Activate', text: 'Bank account and tax setup.' },
    ],
    faqs: [],
    related: ['ngo-registration', 'trust-registration', 'section-8-company'],
  },
  {
    slug: 'section-8-company',
    category: 'NGO',
    title: 'Section-8 Company Registration',
    shortTitle: 'Section-8 Company',
    heroImage: '/images/services/banner.jpg',
    image: '/images/hero/slide-4.jpg',
    summary:
      'Section-8 NPO company formation for non-profit objects with corporate governance standards.',
    overview: [
      'Section-8 companies are preferred for structured non-profits seeking credibility and scale.',
      'We manage licence under Section 8, incorporation, and exemption filings.',
    ],
    highlights: [
      'Section-8 licence',
      'Incorporation filing',
      'No profit distribution model',
      'Strong governance framework',
    ],
    process: [
      { step: '01', title: 'Licence', text: 'Apply for Section-8 licence.' },
      { step: '02', title: 'Incorporate', text: 'SPICe+ company formation.' },
      { step: '03', title: 'Exemptions', text: '12A / 80G support.' },
      { step: '04', title: 'Compliance', text: 'ROC and NGO reporting.' },
    ],
    faqs: [],
    related: ['ngo-registration', 'fcra-registration', 'ngo-audit'],
  },
  {
    slug: 'fcra-registration',
    category: 'NGO',
    title: 'FCRA Registration',
    shortTitle: 'FCRA Registration',
    heroImage: '/images/services/banner.jpg',
    image: '/images/about/intro.jpg',
    summary:
      'FCRA registration and compliance support for organisations receiving foreign contributions.',
    overview: [
      'Foreign contributions are regulated under FCRA. Proper registration and utilisation reporting are mandatory.',
      'We assist eligible NGOs with FCRA applications and ongoing compliance coordination.',
    ],
    highlights: [
      'Eligibility assessment',
      'FCRA application support',
      'Utilisation tracking guidance',
      'Annual return coordination',
    ],
    process: [
      { step: '01', title: 'Eligibility', text: 'Check FCRA readiness.' },
      { step: '02', title: 'Application', text: 'Prepare and file forms.' },
      { step: '03', title: 'Queries', text: 'Respond to ministry queries.' },
      { step: '04', title: 'Compliance', text: 'Maintain FCRA records.' },
    ],
    faqs: [],
    related: ['ngo-registration', 'ngo-audit', 'section-8-company'],
  },
  {
    slug: 'foreign-investment-approvals',
    category: 'International',
    title: 'Foreign Investment Approvals in India',
    shortTitle: 'Foreign Investment Approvals',
    heroImage: '/images/services/banner.jpg',
    image: '/images/hero/slide-2.jpg',
    summary:
      'FDI approvals, sector guidance, prohibited sector checks, and India entry support for foreign investors.',
    overview: [
      'Foreign investment into India may follow automatic or approval routes depending on the sector. Clear structuring and reporting are essential.',
      'Bansal & Co. advises on FDI policy, documentation, and post-investment FEMA compliance for investors entering Delhi and India.',
      'We help you understand prohibited sectors, direct and indirect investment routes, and practical timelines for setup.',
    ],
    highlights: [
      'FDI policy & sectoral caps',
      'Automatic vs approval route',
      'Prohibited sector screening',
      'Subsidiary / JV setup support',
      'FC-GPR and reporting',
    ],
    process: [
      { step: '01', title: 'Sector Check', text: 'Confirm FDI permissibility and caps.' },
      { step: '02', title: 'Structure', text: 'Choose WOS, JV, or other route.' },
      { step: '03', title: 'Approvals', text: 'File where approval route applies.' },
      { step: '04', title: 'Reporting', text: 'Complete RBI / FEMA filings.' },
    ],
    faqs: [
      {
        q: 'What is the automatic route?',
        a: 'Under the automatic route, foreign investment does not require prior government approval, subject to sectoral conditions.',
      },
      {
        q: 'Do you help with prohibited sectors?',
        a: 'Yes. We screen activities against the FDI policy’s prohibited list before you invest.',
      },
    ],
    related: ['foreign-company-registration', 'fema-rbi-compliance', 'company-formation-in-india'],
    tabs: [
      { id: 'overview', label: 'Overview' },
      { id: 'prohibited', label: 'FDI-Prohibited Sectors' },
      { id: 'routes', label: 'FDI-Direct & Indirect Investment' },
    ],
    tabContent: {
      overview:
        'Foreign Investment Approvals cover policy screening, entity setup, and compliance for inbound investment into India.',
      prohibited:
        'Certain sectors remain prohibited for FDI (for example, lottery, gambling, and specified activities). We help you verify before committing capital.',
      routes:
        'Investment may be direct (equity in an Indian company) or indirect through holding structures. We advise on both paths and reporting obligations.',
    },
  },
  {
    slug: 'auditing',
    category: 'Audit & Assurance',
    title: 'Auditing Services',
    shortTitle: 'Auditing',
    heroImage: '/images/services/banner.jpg',
    image: '/images/gallery/office-1.jpg',
    summary:
      'Complete audit suite — statutory, internal, tax, GST, bank, and NGO audits from one CA firm in Delhi.',
    overview: [
      'Our audit practice combines technical depth with practical business insight.',
      'Whether you need a statutory audit or a focused internal review, we deliver clear reports and actionable recommendations.',
    ],
    highlights: [
      'Statutory & tax audits',
      'Internal & management audits',
      'GST & NGO audits',
      'Bank audit experience',
    ],
    process: [
      { step: '01', title: 'Engage', text: 'Define audit type and scope.' },
      { step: '02', title: 'Plan', text: 'Risk assessment and timetable.' },
      { step: '03', title: 'Execute', text: 'Fieldwork and testing.' },
      { step: '04', title: 'Report', text: 'Deliver signed reports.' },
    ],
    faqs: [],
    related: ['statutory-audit', 'tax-audit', 'internal-audit'],
  },
  {
    slug: 'business-taxation',
    category: 'Taxation',
    title: 'Business Taxation',
    shortTitle: 'Business Taxation',
    heroImage: '/images/hero/slide-1.jpg',
    image: '/images/gallery/work-1.jpg',
    summary:
      'Direct and indirect tax support for businesses — planning, compliance, GST, and ITR.',
    overview: [
      'Business taxation spans income tax, GST, TDS, and industry-specific nuances.',
      'We provide integrated tax compliance and advisory so finance teams stay ahead of deadlines.',
    ],
    highlights: [
      'Corporate tax compliance',
      'GST & TDS support',
      'Tax planning reviews',
      'Assessment assistance',
    ],
    process: [
      { step: '01', title: 'Map', text: 'Identify tax touchpoints.' },
      { step: '02', title: 'Comply', text: 'Returns and payments.' },
      { step: '03', title: 'Optimise', text: 'Legal planning opportunities.' },
      { step: '04', title: 'Defend', text: 'Notice and assessment support.' },
    ],
    faqs: [],
    related: ['income-tax-itr-filing', 'gst-registration-returns', 'tax-planning-advisory'],
  },
  {
    slug: 'company-formation-in-india',
    category: 'Corporate Services',
    title: 'Company Formation in India',
    shortTitle: 'Company Formation in India',
    heroImage: '/images/services/banner.jpg',
    image: '/images/hero/slide-1.jpg',
    summary:
      'Full company formation support for Indian and foreign founders — entity choice to post-incorporation compliance.',
    overview: [
      'From first consultation to bank account opening, we make company formation in India structured and predictable.',
      'Ideal for startups, SMEs, and foreign groups establishing an Indian presence.',
    ],
    highlights: [
      'Entity selection advisory',
      'Incorporation end-to-end',
      'Tax registrations',
      'First-year compliance pack',
    ],
    process: [
      { step: '01', title: 'Advise', text: 'Pick the right structure.' },
      { step: '02', title: 'Incorporate', text: 'Complete MCA filings.' },
      { step: '03', title: 'Register', text: 'GST, PF, and other licences.' },
      { step: '04', title: 'Operate', text: 'Accounting and compliance kickoff.' },
    ],
    faqs: [],
    related: ['company-registration', 'private-limited-company', 'foreign-company-registration'],
  },
  {
    slug: 'corporate-compliance',
    category: 'Corporate Services',
    title: 'Corporate Compliance',
    shortTitle: 'Corporate Compliance',
    heroImage: '/images/services/banner.jpg',
    image: '/images/gallery/work-2.jpg',
    summary:
      'ROC, TDS, GST returns, and statutory compliance management for companies and LLPs.',
    overview: [
      'Missed filings create penalties and director liability. Our compliance retainers keep your calendar on track.',
      'We cover ROC event filings, annual returns, TDS, and GST coordination.',
    ],
    highlights: [
      'Annual ROC filings',
      'Event-based forms',
      'TDS return support',
      'Compliance dashboard',
    ],
    process: [
      { step: '01', title: 'Audit', text: 'Pending compliance check.' },
      { step: '02', title: 'Calendar', text: 'Assign owners and dates.' },
      { step: '03', title: 'File', text: 'Execute monthly / annual filings.' },
      { step: '04', title: 'Report', text: 'Status updates to management.' },
    ],
    faqs: [],
    related: ['company-law-consultant', 'gst-registration-returns', 'statutory-audit'],
  },
  {
    slug: 'partnership-registration',
    category: 'Corporate Services',
    title: 'Partnership Registration',
    shortTitle: 'Partnership Registration',
    heroImage: '/images/services/banner.jpg',
    image: '/images/gallery/team-1.jpg',
    summary:
      'Partnership firm registration with deed drafting and tax setup for professionals and traders.',
    overview: [
      'Partnerships remain popular for simpler businesses. A well-drafted deed prevents disputes later.',
      'We assist with deed, registration (where required), PAN, and GST.',
    ],
    highlights: [
      'Partnership deed drafting',
      'Registration support',
      'PAN / GST setup',
      'Profit-sharing clarity',
    ],
    process: [
      { step: '01', title: 'Terms', text: 'Agree partner roles and shares.' },
      { step: '02', title: 'Deed', text: 'Draft partnership deed.' },
      { step: '03', title: 'Register', text: 'Complete formalities.' },
      { step: '04', title: 'Tax', text: 'PAN, bank, and GST.' },
    ],
    faqs: [],
    related: ['llp-registration', 'company-registration', 'gst-registration'],
  },
  {
    slug: 'gst-registration',
    category: 'Licenses',
    title: 'GST Registration',
    shortTitle: 'GST Registration',
    heroImage: '/images/hero/slide-1.jpg',
    image: '/images/gallery/work-1.jpg',
    summary:
      'Fast GST registration for businesses crossing thresholds or opting in voluntarily.',
    overview: [
      'GST registration is the first step to collect and claim tax credits legally.',
      'We prepare applications, handle portal queries, and activate your GSTIN smoothly.',
    ],
    highlights: [
      'New registration',
      'Amendment support',
      'Voluntary registration',
      'Post-registration checklist',
    ],
    process: [
      { step: '01', title: 'Docs', text: 'KYC and business proofs.' },
      { step: '02', title: 'Apply', text: 'GST portal application.' },
      { step: '03', title: 'Verify', text: 'Respond to queries.' },
      { step: '04', title: 'Go Live', text: 'GSTIN and invoicing setup.' },
    ],
    faqs: [],
    related: ['gst-registration-returns', 'gst-audit', 'iec-registration'],
  },
  {
    slug: 'iec-registration',
    category: 'Licenses',
    title: 'Import Export Code (IEC)',
    shortTitle: 'Import Export Code (IEC)',
    heroImage: '/images/services/banner.jpg',
    image: '/images/hero/slide-4.jpg',
    summary:
      'IEC registration for businesses planning imports or exports from India.',
    overview: [
      'IEC is mandatory for importers and exporters. We help you obtain and update IEC on the DGFT portal.',
      'Combined with GST and banking setup, we get your trade operations ready.',
    ],
    highlights: [
      'DGFT IEC application',
      'Modification / update',
      'Linked GST & bank setup tips',
      'Exporter documentation basics',
    ],
    process: [
      { step: '01', title: 'Eligibility', text: 'Confirm entity and bank details.' },
      { step: '02', title: 'Apply', text: 'File on DGFT.' },
      { step: '03', title: 'Receive', text: 'IEC allotment.' },
      { step: '04', title: 'Activate', text: 'Update profile and begin trade.' },
    ],
    faqs: [],
    related: ['gst-registration', 'foreign-company-registration', 'company-registration'],
  },
]

import {
  defaultBenefits,
  defaultWhyPoints,
  defaultDocuments,
  defaultWhoFor,
  defaultDeliverables,
  defaultFaqs,
  sidebarQuickPoints,
} from './serviceDefaults'

export function enrichService(service) {
  if (!service) return null

  const extraOverview = [
    `At Bansal & Co., our Chartered Accountants in Delhi combine technical expertise with practical execution for ${service.shortTitle.toLowerCase()}. We explain legal requirements in simple language and keep you informed at every milestone.`,
    `Whether you are a startup, SME, NRI, or foreign investor, we customise the engagement to your industry, timeline, and risk profile — so compliance becomes a growth enabler, not a bottleneck.`,
    `After completion, we also guide you on related filings, renewals, and annual obligations so your business stays compliant year-round.`,
  ]

  return {
    ...service,
    overview: [...service.overview, ...extraOverview],
    highlights: Array.from(
      new Set([
        ...service.highlights,
        'Dedicated CA review before filing',
        'Status updates till completion',
        'Support for related compliance queries',
      ]),
    ),
    benefits: service.benefits || defaultBenefits,
    whoFor: service.whoFor || defaultWhoFor,
    documents: service.documents || defaultDocuments,
    deliverables: service.deliverables || defaultDeliverables,
    whyPoints: service.whyPoints || defaultWhyPoints,
    sidebarPoints: service.sidebarPoints || sidebarQuickPoints,
    faqs: [...(service.faqs || []), ...defaultFaqs].slice(0, 6),
    process: [
      ...service.process,
      ...(service.process.length < 6
        ? [
            {
              step: String(service.process.length + 1).padStart(2, '0'),
              title: 'Handover',
              text: 'Share final approvals, certificates, and next-step compliance notes.',
            },
            {
              step: String(service.process.length + 2).padStart(2, '0'),
              title: 'Ongoing Support',
              text: 'Optional retainer for filings, advisory, and annual compliance.',
            },
          ]
        : []),
    ],
  }
}

export function getServiceBySlug(slug) {
  const service = servicePages.find((s) => s.slug === slug)
  return enrichService(service)
}

export function getRelatedServices(slugs = []) {
  return slugs
    .map((slug) => {
      const raw = servicePages.find((s) => s.slug === slug)
      return enrichService(raw)
    })
    .filter(Boolean)
}
