import { useState, useEffect, useCallback } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { testimonials } from '../../data/testimonials'

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const total = testimonials.length

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % total)
  }, [total])

  const prev = () => {
    setCurrent((prev) => (prev - 1 + total) % total)
  }

  useEffect(() => {
    const timer = setInterval(next, 5500)
    return () => clearInterval(timer)
  }, [next])

  const item = testimonials[current]

  return (
    <section className="w-full bg-white py-16 md:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="mb-10 text-center md:mb-12">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-ca-blue md:text-sm">
            What Our Clients Say
          </p>
          <h2 className="text-3xl font-bold text-ca-navy md:text-4xl lg:text-5xl">
            Transparency • Accuracy • Trust
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-gray-500">
            Hear from businesses and professionals who trust Bansal & Co. for their
            accounting, tax, and compliance needs in Delhi.
          </p>
        </div>

        <div className="relative mx-auto max-w-4xl">
          <div
            key={item.id}
            className="animate-fade-up rounded-2xl border border-gray-100 bg-gray-50 p-8 text-center shadow-sm md:p-12"
          >
            <Quote className="mx-auto mb-6 h-10 w-10 text-ca-gold/80" />
            <blockquote className="mb-8 text-lg leading-relaxed text-gray-700 md:text-xl">
              “{item.quote}”
            </blockquote>
            <div className="flex flex-col items-center gap-3">
              <img
                src={item.avatar}
                alt={item.name}
                className="h-14 w-14 rounded-full object-cover ring-2 ring-ca-navy/10"
              />
              <div>
                <p className="text-base font-bold text-ca-navy">{item.name}</p>
                <p className="text-sm text-gray-500">{item.role}</p>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={prev}
            className="absolute left-0 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white text-ca-navy shadow-md transition-all duration-300 hover:bg-ca-navy hover:text-white md:-translate-x-4"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={next}
            className="absolute right-0 top-1/2 flex h-11 w-11 translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white text-ca-navy shadow-md transition-all duration-300 hover:bg-ca-navy hover:text-white md:translate-x-4"
            aria-label="Next testimonial"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="mt-8 flex justify-center gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setCurrent(index)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  index === current ? 'w-8 bg-ca-navy' : 'w-3 bg-gray-300'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
