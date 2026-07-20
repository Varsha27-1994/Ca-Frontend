import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Building2,
  Calculator,
  ShieldCheck,
  BriefcaseBusiness,
  CheckCircle2,
} from 'lucide-react'
import { serviceCategories, featuredServices } from '../../data/services'
import ServiceCard from './ServiceCard'

const tabIcons = {
  corporate: Building2,
  taxation: Calculator,
  audit: ShieldCheck,
  advisory: BriefcaseBusiness,
}

export default function ServicesOverview() {
  const [activeId, setActiveId] = useState(serviceCategories[0].id)
  const active = serviceCategories.find((c) => c.id === activeId)

  return (
    <section id="services" className="w-full bg-gray-50 py-16 md:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="mb-10 text-center md:mb-12">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-ca-blue md:text-sm">
            Our Services
          </p>
          <h2 className="text-3xl font-bold text-ca-navy md:text-4xl lg:text-5xl">
            Solutions Tailored to Your Needs
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-gray-500">
            From corporate structuring to tax planning, audit, compliance, and
            strategic advisory — Bansal & Co. delivers accurate, timely solutions
            for businesses in Delhi and across India.
          </p>
        </div>

        {/* Category tabs */}
        <div className="mb-8 flex flex-wrap justify-center gap-3">
          {serviceCategories.map((category) => {
            const Icon = tabIcons[category.id]
            const isActive = category.id === activeId
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveId(category.id)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-all duration-300 ${
                  isActive
                    ? 'bg-ca-navy text-white shadow-md shadow-ca-navy/25'
                    : 'bg-white text-ca-navy hover:-translate-y-0.5 hover:shadow-md'
                }`}
              >
                <Icon className="h-4 w-4" />
                {category.title}
              </button>
            )
          })}
        </div>

        {/* Active category detail */}
        {active && (
          <div key={active.id} className="animate-fade-up mb-14 rounded-2xl border border-gray-100 bg-white p-6 md:p-8">
            <div className="mb-6 max-w-3xl">
              <h3 className="mb-2 text-2xl font-bold text-ca-navy">{active.title}</h3>
              <p className="text-gray-600">{active.description}</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {active.items.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-gray-100 bg-gray-50 p-4 transition-all duration-300 hover:border-ca-navy/20 hover:bg-white hover:shadow-sm"
                >
                  <div className="mb-2 flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-ca-green" />
                    <h4 className="text-sm font-bold text-ca-navy">{item.title}</h4>
                  </div>
                  <p className="pl-6 text-xs leading-relaxed text-gray-500">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Featured service cards */}
        <div className="mb-4 flex items-end justify-between gap-4">
          <h3 className="text-2xl font-bold text-ca-navy md:text-3xl">
            Featured Practice Areas
          </h3>
          <Link
            to="/services"
            className="hidden text-sm font-bold text-ca-blue hover:text-ca-navy sm:inline"
          >
            View all services →
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredServices.map((service, index) => (
            <ServiceCard
              key={service.title}
              title={service.title}
              description={service.description}
              href={service.href}
              delay={index * 60}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
