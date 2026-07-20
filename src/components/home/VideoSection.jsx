import { useState, useEffect } from 'react'
import { Play, X, ArrowRight } from 'lucide-react'
import { videos } from '../../data/testimonials'

export default function VideoSection() {
  const [activeVideo, setActiveVideo] = useState(null)

  useEffect(() => {
    if (!activeVideo) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveVideo(null)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [activeVideo])

  return (
    <section className="w-full bg-white py-16 md:py-20">
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 md:mb-12 md:flex-row md:items-end">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-ca-blue md:text-sm">
              Our Videos
            </p>
            <h2 className="text-3xl font-bold text-ca-navy md:text-4xl">
              See How We Work
            </h2>
            <p className="mt-3 max-w-xl text-gray-500">
              Unlike most accounting companies, Bansal & Co. is an integrated finance
              management team. From the start, we see ourselves as your partner.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-sm font-bold text-ca-navy transition-all duration-300 hover:gap-3 hover:text-ca-blue"
          >
            View All Videos
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {videos.map((video, index) => (
            <article
              key={video.id}
              className="group animate-fade-up overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <button
                type="button"
                onClick={() => setActiveVideo(video)}
                className="relative block w-full overflow-hidden bg-ca-navy"
              >
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  loading="lazy"
                  className="aspect-video w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-ca-navy/30 transition-colors duration-300 group-hover:bg-ca-navy/45">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-ca-navy shadow-xl transition-transform duration-300 group-hover:scale-110">
                    <Play className="ml-1 h-7 w-7 fill-current" />
                  </span>
                </div>
              </button>
              <div className="p-6">
                <h3 className="mb-2 text-xl font-bold text-ca-navy">{video.title}</h3>
                <p className="text-sm leading-relaxed text-gray-600">
                  {video.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {activeVideo && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4 animate-fade-in"
          onClick={() => setActiveVideo(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Video player"
        >
          <button
            type="button"
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
            onClick={() => setActiveVideo(null)}
            aria-label="Close video"
          >
            <X className="h-6 w-6" />
          </button>
          <div
            className="aspect-video w-full max-w-4xl overflow-hidden rounded-xl bg-black shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              title={activeVideo.title}
              src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0`}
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
