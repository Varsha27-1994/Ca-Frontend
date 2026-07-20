import { Phone, Mail, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { siteConfig } from '../../data/siteConfig'

const serviceLinks = [
  'Corporate Services',
  'Taxation',
  'Audit & Assurance',
  'Advisory',
  'Virtual CFO',
]

const quickLinks = [
  { label: 'About Us', href: '/about' },
  { label: 'Our Team', href: '/team' },
  { label: 'Career', href: '/career' },
  { label: 'Blogs', href: '/blogs' },
  { label: 'Contact Us', href: '/contact' },
]

export default function Footer() {
  return (
    <footer className="w-full bg-ca-navy-dark text-white">
      <div className="mx-auto grid w-full max-w-[1400px] gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8 xl:px-10">
        <div>
          <p className="mb-1 text-xl font-bold">{siteConfig.firmName}</p>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-ca-gold">
            {siteConfig.tagline}
          </p>
          <p className="text-sm leading-relaxed text-white/70">
            Delhi-based Chartered Accountants providing taxation, audit, corporate
            services, and business advisory for SMEs, startups, and individuals.
          </p>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-ca-gold">
            Our Services
          </h4>
          <ul className="space-y-2">
            {serviceLinks.map((label) => (
              <li key={label}>
                <Link
                  to="/services"
                  className="text-sm text-white/70 transition-colors hover:text-white"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-ca-gold">
            Quick Links
          </h4>
          <ul className="space-y-2">
            {quickLinks.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.href}
                  className="text-sm text-white/70 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-ca-gold">
            Get in Touch
          </h4>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="flex gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ca-gold" />
              {siteConfig.address}
            </li>
            <li className="flex gap-2">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-ca-gold" />
              <a href={siteConfig.phoneHref} className="hover:text-white">
                {siteConfig.phone}
              </a>
            </li>
            <li className="flex gap-2">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-ca-gold" />
              <a href={siteConfig.emailHref} className="hover:text-white">
                {siteConfig.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-3 px-4 py-5 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8 xl:px-10">
          <p>
            © {new Date().getFullYear()} {siteConfig.firmName} — Chartered Accountants.
            All Rights Reserved.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/disclaimer" className="hover:text-white">
              Disclaimer
            </Link>
            <Link to="/privacy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white">
              Terms & Conditions
            </Link>
          </div>
        </div>
        <p className="border-t border-white/5 px-4 py-3 text-center text-[11px] text-white/40 sm:px-6">
          Disclaimer: We are a private consultancy firm and not affiliated with any
          government authority. We assist clients in preparation and submission of
          government applications.
        </p>
      </div>
    </footer>
  )
}
