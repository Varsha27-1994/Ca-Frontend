import { useState } from 'react'
import { X } from 'lucide-react'
import { galleryImages } from '../../data/testimonials'

const filters = ['All', 'Office', 'Team', 'Work', 'Clients']

export default function Gallery() {
  const [active, setActive] = useState('All')
  const [lightbox, setLightbox] = useState(null)

  const filtered =
    active === 'All'
      ? galleryImages
      : galleryImages.filter((img) => img.category === active)

  return (
    <section id="gallery" className="w-full bg-gray-50 py-16 md:py-20">
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="mb-8 text-center md:mb-10">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-ca-blue md:text-sm">
            Our Gallery
          </p>
          <h2 className="text-3xl font-bold text-ca-navy md:text-4xl">
            Moments from Our Journey
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-gray-500">
            A glimpse of our office, team, and the professional environment at
            Bansal & Co., Delhi.
          </p>
        </div>

        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActive(filter)}
              className={`rounded-full px-5 py-2 text-sm font-bold transition-all duration-300 ${
                active === filter
                  ? 'bg-ca-navy text-white shadow-md'
                  : 'bg-white text-ca-navy hover:shadow-sm'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
          {filtered.map((image, index) => (
            <button
              key={image.id}
              type="button"
              onClick={() => setLightbox(image)}
              className={`group animate-fade-up relative overflow-hidden rounded-2xl ${
                index === 0 || index === 5 ? 'md:row-span-1' : ''
              }`}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="aspect-[4/3] h-full w-full bg-gray-200 object-cover transition-transform duration-700 group-hover:scale-110"
                onError={(e) => {
                  e.currentTarget.src = '/images/gallery/office-1.jpg'
                }}
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-ca-navy/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="p-4 text-left">
                  <p className="text-xs font-bold uppercase tracking-wider text-ca-gold">
                    {image.category}
                  </p>
                  <p className="text-sm font-semibold text-white">{image.alt}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 animate-fade-in"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
        >
          <button
            type="button"
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
            onClick={() => setLightbox(null)}
            aria-label="Close preview"
          >
            <X className="h-6 w-6" />
          </button>
          <img
            src={lightbox.src}
            alt={lightbox.alt}
            className="max-h-[85vh] max-w-full rounded-xl object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  )
}
