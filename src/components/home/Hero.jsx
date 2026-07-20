import { useState, useEffect, useCallback } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { heroSlides } from '../../data/siteConfig'

export default function Hero() {
  const [current, setCurrent] = useState(0)
  const [loaded, setLoaded] = useState(() =>
    Object.fromEntries(heroSlides.map((s) => [s.id, false])),
  )
  const total = heroSlides.length

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % total)
  }, [total])

  const prev = () => {
    setCurrent((prev) => (prev - 1 + total) % total)
  }

  useEffect(() => {
    const timer = setInterval(next, 6000)
    return () => clearInterval(timer)
  }, [next])

  // Preload all hero images
  useEffect(() => {
    heroSlides.forEach((slide) => {
      const img = new Image()
      img.src = slide.image
      img.onload = () => {
        setLoaded((prev) => ({ ...prev, [slide.id]: true }))
      }
    })
  }, [])

  const slide = heroSlides[current]

  return (
    <section className="relative h-[520px] overflow-hidden bg-ca-navy-dark md:h-[600px] lg:h-[680px]">
      {/* Background slides — real <img> so each slide photo shows on change */}
      {heroSlides.map((item, index) => (
        <div
          key={item.id}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            index === current ? 'z-[1] opacity-100' : 'z-0 opacity-0'
          }`}
          aria-hidden={index !== current}
        >
          <img
            src={item.image}
            alt=""
            className="h-full w-full object-cover object-center"
            loading={index === 0 ? 'eager' : 'lazy'}
            decoding="async"
          />
          {!loaded[item.id] && (
            <div className="absolute inset-0 animate-pulse bg-ca-navy" />
          )}
        </div>
      ))}

      {/* Overlay */}
      <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-r from-ca-navy-dark/85 via-ca-navy/55 to-ca-navy/20" />

      {/* Content */}
      <div className="relative z-[3] flex h-full w-full items-center px-4 sm:px-6 lg:px-8 xl:px-10">
        <div key={slide.id} className="max-w-2xl animate-fade-up text-white">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-ca-gold">
            Serving clients in Delhi for 25+ years
          </p>
          <h1 className="mb-4 text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">
            {slide.title.includes('The Right Way') ? (
              <>
                Manage Your Business
                <br />
                The Right Way
              </>
            ) : slide.title.includes('in Delhi') ? (
              <>
                Best CA Firm
                <br />
                in Delhi
              </>
            ) : (
              slide.title
            )}
          </h1>
          <p className="mb-8 text-lg text-white/90 md:text-xl">{slide.subtitle}</p>

          <div className="flex flex-wrap gap-4">
            <a
              href={slide.ctaPrimary.href}
              className="rounded bg-white px-8 py-3 text-sm font-bold uppercase tracking-wide text-ca-navy transition-all duration-300 hover:-translate-y-0.5 hover:bg-ca-gold hover:text-white hover:shadow-lg"
            >
              {slide.ctaPrimary.label}
            </a>
            <a
              href={slide.ctaSecondary.href}
              className="rounded border-2 border-white px-8 py-3 text-sm font-bold uppercase tracking-wide text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-ca-navy"
            >
              {slide.ctaSecondary.label}
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 z-[3] hidden h-24 w-24 bg-ca-green/90 clip-chevron md:block" />

      <button
        type="button"
        onClick={prev}
        className="absolute left-4 top-1/2 z-[4] -translate-y-1/2 rounded-full bg-white/20 p-2 text-white backdrop-blur transition-colors hover:bg-white/40"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        type="button"
        onClick={next}
        className="absolute right-4 top-1/2 z-[4] -translate-y-1/2 rounded-full bg-white/20 p-2 text-white backdrop-blur transition-colors hover:bg-white/40"
        aria-label="Next slide"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      <div className="absolute bottom-6 left-1/2 z-[4] flex -translate-x-1/2 gap-2">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setCurrent(index)}
            className={`h-1 rounded-full transition-all ${
              index === current ? 'w-8 bg-white' : 'w-4 bg-white/50'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
