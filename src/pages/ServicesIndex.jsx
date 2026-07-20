import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import InnerPageLayout from '../components/layout/InnerPageLayout'
import PageHero from '../components/layout/PageHero'
import { servicePages } from '../data/servicePages'

export default function ServicesIndex() {
  const grouped = servicePages.reduce((acc, service) => {
    if (!acc[service.category]) acc[service.category] = []
    acc[service.category].push(service)
    return acc
  }, {})

  return (
    <InnerPageLayout>
      <PageHero
        title="Our Services"
        breadcrumbs={[{ label: 'Services' }]}
        image="/images/hero/slide-3.jpg"
      />

      <section className="w-full bg-white py-12 md:py-16">
        <div className="mx-auto w-full max-w-[1400px] space-y-12 px-4 sm:px-6 lg:px-8 xl:px-10">
          {Object.entries(grouped).map(([category, items]) => (
            <div key={category}>
              <h2 className="mb-5 text-2xl font-bold text-ca-navy">{category}</h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((service) => (
                  <Link
                    key={service.slug}
                    to={`/services/${service.slug}`}
                    className="group rounded-2xl border border-gray-100 bg-gray-50 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-ca-navy/20 hover:bg-white hover:shadow-lg"
                  >
                    <h3 className="mb-2 font-bold text-ca-navy group-hover:text-ca-blue">
                      {service.shortTitle}
                    </h3>
                    <p className="mb-4 line-clamp-2 text-sm text-gray-600">
                      {service.summary}
                    </p>
                    <span className="inline-flex items-center gap-1 text-sm font-bold text-ca-navy">
                      View Details
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </InnerPageLayout>
  )
}
