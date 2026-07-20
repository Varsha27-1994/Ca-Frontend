import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { businessRegistrations } from '../../data/services'

export default function BusinessRegistration() {
  return (
    <section className="w-full bg-white py-16 md:py-20">
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="mb-10 text-center md:mb-12">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-ca-blue md:text-sm">
            Start Business
          </p>
          <h2 className="text-3xl font-bold text-ca-navy md:text-4xl">
            Business Registrations
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-gray-500">
            Launch and structure your business the right way — from Private Limited
            and LLP to GST, IEC, and foreign company registration.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {businessRegistrations.map((item, index) => (
            <Link
              key={item.title}
              to={item.href}
              className="group animate-fade-up relative overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ca-navy/20 hover:bg-ca-navy hover:shadow-xl"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="mb-4 flex items-start justify-between gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ca-navy text-sm font-bold text-white transition-colors duration-300 group-hover:bg-white group-hover:text-ca-navy">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <ArrowUpRight className="h-5 w-5 text-ca-navy transition-all duration-300 group-hover:rotate-45 group-hover:text-white" />
              </div>
              <h3 className="mb-2 text-base font-bold text-ca-navy transition-colors duration-300 group-hover:text-white">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-gray-600 transition-colors duration-300 group-hover:text-white/80">
                {item.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
