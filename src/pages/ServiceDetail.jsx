import { useMemo, useState } from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import {
  CheckCircle2,
  ArrowRight,
  FileText,
  Users,
  BadgeCheck,
  Phone,
  ClipboardList,
  ShieldCheck,
} from 'lucide-react'
import InnerPageLayout from '../components/layout/InnerPageLayout'
import PageHero from '../components/layout/PageHero'
import {
  getServiceBySlug,
  getRelatedServices,
  servicePages,
} from '../data/servicePages'
import { siteConfig } from '../data/siteConfig'

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = getServiceBySlug(slug)
  const [activeTab, setActiveTab] = useState('overview')

  const related = useMemo(
    () => (service ? getRelatedServices(service.related) : []),
    [service],
  )

  if (!service) {
    return <Navigate to="/services" replace />
  }

  const tabs = service.tabs || []

  return (
    <InnerPageLayout showContact>
      <PageHero
        title={service.title}
        image={service.heroImage || '/images/hero/slide-1.jpg'}
        breadcrumbs={[
          { label: 'Services', href: '/services' },
          { label: service.shortTitle || service.title },
        ]}
      />

      {tabs.length > 0 && (
        <div className="w-full border-b border-gray-200 bg-white">
          <div className="mx-auto flex w-full max-w-[1400px] gap-1 overflow-x-auto px-4 sm:px-6 lg:px-8 xl:px-10">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`whitespace-nowrap border-b-2 px-4 py-4 text-sm font-bold transition-colors ${
                  activeTab === tab.id
                    ? 'border-ca-blue text-ca-blue'
                    : 'border-transparent text-gray-600 hover:text-ca-navy'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <section className="w-full bg-white py-12 md:py-16">
        <div className="mx-auto grid w-full max-w-[1400px] gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_340px] lg:px-8 xl:px-10">
          {/* Main content */}
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-ca-blue">
              {service.category}
            </p>
            <h2 className="mb-5 text-3xl font-bold text-ca-navy md:text-4xl">
              {service.title}
            </h2>
            <p className="mb-6 text-lg text-gray-600">{service.summary}</p>

            {service.tabContent && tabs.length > 0 ? (
              <p className="mb-8 leading-relaxed text-gray-700">
                {service.tabContent[activeTab]}
              </p>
            ) : null}

            <div className="mb-8 space-y-4 text-[15px] leading-relaxed text-gray-600">
              {service.overview.map((para) => (
                <p key={para.slice(0, 48)}>{para}</p>
              ))}
            </div>

            {service.image && (
              <img
                src={service.image}
                alt={service.title}
                className="mb-10 aspect-[16/9] w-full rounded-2xl object-cover"
                loading="lazy"
              />
            )}

            <h3 className="mb-4 flex items-center gap-2 text-xl font-bold text-ca-navy">
              <BadgeCheck className="h-5 w-5 text-ca-blue" />
              Key Highlights
            </h3>
            <ul className="mb-10 grid gap-3 sm:grid-cols-2">
              {service.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 rounded-lg border border-gray-100 bg-gray-50 px-4 py-3 text-sm text-gray-700"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-ca-green" />
                  {item}
                </li>
              ))}
            </ul>

            <h3 className="mb-4 flex items-center gap-2 text-xl font-bold text-ca-navy">
              <ShieldCheck className="h-5 w-5 text-ca-blue" />
              Benefits of Choosing This Service
            </h3>
            <ul className="mb-10 grid gap-3 sm:grid-cols-2">
              {service.benefits.map((item) => (
                <li
                  key={item}
                  className="rounded-lg border border-ca-navy/10 bg-ca-navy/[0.03] px-4 py-3 text-sm font-medium text-gray-700"
                >
                  {item}
                </li>
              ))}
            </ul>

            <h3 className="mb-4 flex items-center gap-2 text-xl font-bold text-ca-navy">
              <Users className="h-5 w-5 text-ca-blue" />
              Who Should Avail This Service?
            </h3>
            <ul className="mb-10 space-y-2">
              {service.whoFor.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-gray-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-ca-green" />
                  {item}
                </li>
              ))}
            </ul>

            <h3 className="mb-4 flex items-center gap-2 text-xl font-bold text-ca-navy">
              <FileText className="h-5 w-5 text-ca-blue" />
              Documents Generally Required
            </h3>
            <ul className="mb-10 grid gap-3 sm:grid-cols-2">
              {service.documents.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 rounded-lg border border-gray-100 px-4 py-3 text-sm text-gray-700"
                >
                  <ClipboardList className="mt-0.5 h-4 w-4 shrink-0 text-ca-navy" />
                  {item}
                </li>
              ))}
            </ul>

            <h3 className="mb-4 text-xl font-bold text-ca-navy">Our Process</h3>
            <div className="mb-10 grid gap-4 sm:grid-cols-2">
              {service.process.map((step) => (
                <div
                  key={`${step.step}-${step.title}`}
                  className="rounded-xl border border-gray-100 p-5 transition-shadow hover:shadow-md"
                >
                  <p className="mb-2 text-sm font-extrabold text-ca-gold">{step.step}</p>
                  <h4 className="mb-1 font-bold text-ca-navy">{step.title}</h4>
                  <p className="text-sm text-gray-600">{step.text}</p>
                </div>
              ))}
            </div>

            <h3 className="mb-4 text-xl font-bold text-ca-navy">What You Receive</h3>
            <ul className="mb-10 space-y-2 rounded-2xl bg-gray-50 p-6">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-gray-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-ca-green" />
                  {item}
                </li>
              ))}
            </ul>

            {service.faqs?.length > 0 && (
              <>
                <h3 className="mb-4 text-xl font-bold text-ca-navy">FAQs</h3>
                <div className="space-y-4">
                  {service.faqs.map((faq) => (
                    <div
                      key={faq.q}
                      className="rounded-xl border border-gray-100 bg-gray-50 p-5"
                    >
                      <h4 className="mb-2 font-bold text-ca-navy">{faq.q}</h4>
                      <p className="text-sm text-gray-600">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Right sidebar — more service points */}
          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-xl border-l-4 border-ca-blue bg-white p-6 shadow-md">
              <h3 className="mb-3 text-lg font-bold text-ca-navy">
                Service Snapshot
              </h3>
              <ul className="space-y-2.5">
                {service.sidebarPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-sm text-gray-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-ca-green" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-gray-100 bg-gray-50 p-6">
              <h3 className="mb-3 text-lg font-bold text-ca-navy">Why Choose Us</h3>
              <ul className="space-y-2.5">
                {service.whyPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-sm text-gray-700"
                  >
                    <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-ca-blue" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
              <h3 className="mb-3 text-lg font-bold text-ca-navy">
                Key Focus Areas
              </h3>
              <ul className="space-y-2">
                {service.highlights.slice(0, 8).map((item) => (
                  <li
                    key={item}
                    className="border-b border-gray-100 pb-2 text-sm text-gray-600 last:border-0 last:pb-0"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border-l-4 border-ca-gold bg-white p-6 shadow-md">
              <h3 className="mb-3 text-lg font-bold text-ca-navy">
                Related Services
              </h3>
              <ul className="space-y-2">
                {(related.length ? related : servicePages.slice(0, 6).map((s) => getServiceBySlug(s.slug))).map(
                  (item) => (
                    <li key={item.slug}>
                      <Link
                        to={`/services/${item.slug}`}
                        className="flex items-center justify-between text-sm font-medium text-gray-700 transition-colors hover:text-ca-blue"
                      >
                        {item.shortTitle}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </li>
                  ),
                )}
              </ul>
            </div>

            <div className="rounded-xl bg-ca-navy p-6 text-white">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-ca-gold">
                Need Help?
              </p>
              <p className="mb-3 text-sm text-white/80">
                Talk to our Chartered Accountants for a free consultation on{' '}
                {service.shortTitle}.
              </p>
              <a
                href={siteConfig.phoneHref}
                className="mb-4 flex items-center gap-2 text-sm font-semibold text-white"
              >
                <Phone className="h-4 w-4 text-ca-gold" />
                {siteConfig.phone}
              </a>
              <Link
                to="/contact"
                className="inline-flex w-full items-center justify-center rounded bg-white px-4 py-2.5 text-sm font-bold text-ca-navy hover:bg-ca-gold hover:text-white"
              >
                Contact / Get a Quote
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </InnerPageLayout>
  )
}
