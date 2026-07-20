import { FileText } from 'lucide-react'
import { siteConfig } from '../../data/siteConfig'

export default function QuoteBanner() {
  return (
    <section className="w-full bg-ca-navy">
      <div className="flex w-full flex-col items-center justify-between gap-4 px-4 py-5 sm:flex-row sm:px-6 lg:px-8 xl:px-10">
        <div className="flex items-center gap-3 text-center sm:text-left">
          <FileText className="hidden h-6 w-6 shrink-0 text-ca-gold sm:block" />
          <p className="text-base font-medium text-white md:text-lg">
            <span className="font-serif font-bold text-ca-gold">
              {siteConfig.firmName}
            </span>
            {' — '}
            {siteConfig.experienceYears} Years of Excellence in Accounting &
            Advisory in Delhi.
          </p>
        </div>
        <a
          href="#contact"
          className="inline-flex shrink-0 items-center rounded bg-white px-6 py-2.5 text-sm font-bold uppercase tracking-wide text-ca-navy transition-all duration-300 hover:-translate-y-0.5 hover:bg-ca-gold hover:text-white"
        >
          Get a Quote
        </a>
      </div>
    </section>
  )
}
