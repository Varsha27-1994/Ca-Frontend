import { Link } from 'react-router-dom'
import { HandHeart, Users, Building, Globe2, ArrowRight } from 'lucide-react'
import { ngoServices } from '../../data/services'

const icons = [HandHeart, Users, Building, Globe2]

export default function NgoSection() {
  return (
    <section className="w-full bg-ca-navy py-16 md:py-20">
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="mb-10 text-center md:mb-12">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-ca-gold md:text-sm">
            NGO Registration
          </p>
          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Register & Comply with Confidence
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-white/70">
            End-to-end support for Trusts, Societies, Section-8 companies, and FCRA
            compliance for non-profit organisations.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ngoServices.map((item, index) => {
            const Icon = icons[index]
            return (
              <Link
                key={item.title}
                to={item.href}
                className="animate-fade-up rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:bg-white/10"
                style={{ animationDelay: `${index * 70}ms` }}
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-ca-gold/20 text-ca-gold">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-lg font-bold text-white">{item.title}</h3>
                <p className="mb-4 text-sm leading-relaxed text-white/70">
                  {item.description}
                </p>
                <span className="inline-flex items-center gap-1 text-sm font-bold text-ca-gold">
                  View Details <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
