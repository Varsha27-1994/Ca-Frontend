import { useState, useEffect } from 'react'
import { Play, ArrowRight, X } from 'lucide-react'
import { aboutContent } from '../../data/aboutContent'
import { siteConfig } from '../../data/siteConfig'

export default function AboutIntro() {
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    if (!playing) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') setPlaying(false)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [playing])

  return (
    <section id="about" className="w-full bg-white py-16 md:py-20 lg:py-24">
      <div className="mx-auto grid w-full max-w-[1400px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8 xl:px-10">
        {/* Left — image / playable video */}
        <div className="animate-fade-up relative overflow-hidden rounded-2xl bg-ca-navy">
          <img
            src={aboutContent.videoThumb}
            alt={`${siteConfig.firmName} — Chartered Accountants in Delhi`}
            className="aspect-[4/3] w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ca-navy/70 via-ca-navy/20 to-transparent" />
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ca-navy shadow-xl transition-all duration-300 hover:scale-110 hover:bg-ca-gold hover:text-white"
            aria-label="Play introduction video"
          >
            <Play className="ml-1 h-7 w-7 fill-current" />
          </button>
          <div className="absolute bottom-5 left-5 right-5">
            <p className="text-sm font-semibold uppercase tracking-wider text-ca-gold">
              Since {siteConfig.foundedYear}
            </p>
            <p className="text-xl font-bold text-white md:text-2xl">
              Trusted CA Firm in Delhi
            </p>
          </div>
        </div>

        {/* Right — copy */}
        <div className="animate-fade-up" style={{ animationDelay: '120ms' }}>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-ca-blue md:text-sm">
            {aboutContent.badge}
          </p>
          <h2 className="mb-2 text-3xl font-bold text-ca-navy md:text-4xl lg:text-5xl">
            {aboutContent.title}
          </h2>
          <p className="mb-6 text-lg font-medium text-gray-500">
            {aboutContent.subtitle}
          </p>

          <div className="space-y-4 text-[15px] leading-relaxed text-gray-600 md:text-base">
            {aboutContent.paragraphs.map((para) => (
              <p key={para.slice(0, 40)}>{para}</p>
            ))}
          </div>

          <a
            href={aboutContent.cta.href}
            className="mt-8 inline-flex items-center gap-2 rounded bg-ca-navy px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-ca-blue hover:shadow-lg"
          >
            {aboutContent.cta.label}
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* YouTube modal */}
      {playing && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4 animate-fade-in"
          onClick={() => setPlaying(false)}
          role="dialog"
          aria-modal="true"
          aria-label="About us video"
        >
          <button
            type="button"
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
            onClick={() => setPlaying(false)}
            aria-label="Close video"
          >
            <X className="h-6 w-6" />
          </button>
          <div
            className="aspect-video w-full max-w-4xl overflow-hidden rounded-xl bg-black shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              title="About Bansal & Co."
              src={`https://www.youtube.com/embed/${aboutContent.youtubeId}?autoplay=1&rel=0`}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </section>
  )
}
