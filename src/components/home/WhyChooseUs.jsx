import { CheckCircle2, MessageCircle } from 'lucide-react'
import { whyChooseUs } from '../../data/stats'
import { siteConfig } from '../../data/siteConfig'

export default function WhyChooseUs() {
  return (
    <section className="w-full bg-gray-50 py-16 md:py-20">
      <div className="mx-auto grid w-full max-w-[1400px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8 xl:px-10">
        <div className="animate-fade-up">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-ca-blue md:text-sm">
            {whyChooseUs.subtitle}
          </p>
          <h2 className="mb-5 text-3xl font-bold text-ca-navy md:text-4xl">
            {whyChooseUs.title}
          </h2>
          <p className="mb-8 leading-relaxed text-gray-600">{whyChooseUs.body}</p>

          <div className="grid gap-4 sm:grid-cols-2">
            {whyChooseUs.points.map((point) => (
              <div
                key={point.title}
                className="rounded-xl border border-gray-100 bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="mb-2 flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-ca-green" />
                  <h3 className="text-sm font-bold text-ca-navy">{point.title}</h3>
                </div>
                <p className="pl-7 text-xs leading-relaxed text-gray-500">
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div
          className="animate-fade-up relative overflow-hidden rounded-2xl bg-ca-navy p-8 text-white md:p-10"
          style={{ animationDelay: '120ms' }}
        >
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-ca-gold/20" />
          <div className="absolute -bottom-12 -left-8 h-36 w-36 rounded-full bg-white/5" />

          <p className="relative mb-3 text-xs font-bold uppercase tracking-[0.2em] text-ca-gold">
            Start Your Journey
          </p>
          <h3 className="relative mb-4 text-2xl font-bold md:text-3xl">
            Start your journey with {siteConfig.firmName} today
          </h3>
          <p className="relative mb-8 text-white/75">
            If your business needs a trusted advisor for taxation, audit, or
            corporate compliance in Delhi — get in touch with us today.
          </p>

          <div className="relative flex flex-wrap gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded bg-white px-6 py-3 text-sm font-bold uppercase tracking-wide text-ca-navy transition-all duration-300 hover:-translate-y-0.5 hover:bg-ca-gold hover:text-white"
            >
              Start a Conversation
            </a>
            <a
              href={`https://wa.me/${siteConfig.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded border-2 border-white/40 px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white/10"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
