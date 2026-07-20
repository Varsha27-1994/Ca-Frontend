import { Link } from 'react-router-dom'
import { trademarkSteps } from '../../data/services'

export default function TrademarkSection() {
  return (
    <section className="w-full bg-white py-16 md:py-20">
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="mb-10 text-center md:mb-12">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-ca-blue md:text-sm">
            Intellectual Property
          </p>
          <h2 className="text-3xl font-bold text-ca-navy md:text-4xl">
            Trademark & IP Registration
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-gray-500">
            Protect your brand, creative work, designs, and inventions with expert
            trademark, copyright, design, and patent registration support.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {trademarkSteps.map((item, index) => (
            <Link
              key={item.title}
              to={item.href}
              className="animate-fade-up relative rounded-2xl border border-gray-100 bg-gray-50 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-ca-navy/20 hover:bg-white hover:shadow-lg"
              style={{ animationDelay: `${index * 70}ms` }}
            >
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-ca-navy text-lg font-extrabold text-white">
                {item.step}
              </span>
              <h3 className="mb-2 text-lg font-bold text-ca-navy">{item.title}</h3>
              <p className="text-sm leading-relaxed text-gray-600">
                {item.description}
              </p>

              {index < trademarkSteps.length - 1 && (
                <span className="absolute -right-3 top-1/2 hidden h-0.5 w-6 -translate-y-1/2 bg-ca-navy/20 lg:block" />
              )}
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/services/trademark-registration"
            className="inline-flex items-center rounded bg-ca-navy px-8 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-ca-blue hover:shadow-lg"
          >
            Get IP Protection Support
          </Link>
        </div>
      </div>
    </section>
  )
}
