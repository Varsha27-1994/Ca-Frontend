import {
  Car,
  Landmark,
  Cog,
  FlaskConical,
  Zap,
  UtensilsCrossed,
  HeartPulse,
  Hotel,
  Monitor,
  Truck,
  Clapperboard,
  HeartHandshake,
  Fuel,
  Pill,
  Building2,
  ShoppingBag,
  Store,
  Bus,
} from 'lucide-react'
import { industries } from '../../data/aboutContent'

const icons = [
  Car,
  Landmark,
  Cog,
  FlaskConical,
  Zap,
  UtensilsCrossed,
  HeartPulse,
  Hotel,
  Monitor,
  Truck,
  Clapperboard,
  HeartHandshake,
  Fuel,
  Pill,
  Building2,
  ShoppingBag,
  Store,
  Bus,
]

export default function Industries() {
  return (
    <section className="w-full bg-white py-16 md:py-20">
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="mb-10 text-center md:mb-14">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-ca-blue md:text-sm">
            Industries
          </p>
          <h2 className="font-serif text-3xl font-bold text-ca-navy md:text-4xl">
            Industries We Serve
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-gray-500">
            Delivering specialised financial, tax, and compliance expertise across
            diverse sectors in Delhi and pan-India.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 md:gap-5">
          {industries.map((name, index) => {
            const Icon = icons[index] || Building2
            return (
              <div
                key={name}
                className="group animate-fade-up flex flex-col items-center gap-3 rounded-xl border border-gray-100 bg-gray-50/80 px-3 py-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-ca-navy/20 hover:bg-white hover:shadow-md"
                style={{ animationDelay: `${index * 40}ms` }}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-ca-navy shadow-sm transition-colors duration-300 group-hover:bg-ca-navy group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <p className="text-xs font-bold leading-snug text-gray-700 md:text-sm">
                  {name}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
