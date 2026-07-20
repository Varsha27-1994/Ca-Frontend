import { Briefcase, MapPin, Clock, ArrowRight } from 'lucide-react'
import { careers } from '../../data/blogs'
import { siteConfig } from '../../data/siteConfig'

export default function CareerSection() {
  return (
    <section id="career" className="w-full bg-gray-50 py-16 md:py-20">
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="mb-10 text-center md:mb-12">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-ca-blue md:text-sm">
            Career
          </p>
          <h2 className="text-3xl font-bold text-ca-navy md:text-4xl">
            Grow With Bansal & Co.
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-gray-500">
            Join a professional CA firm in Delhi and build your career in taxation,
            audit, and advisory with real client exposure.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {careers.map((job, index) => (
            <article
              key={job.id}
              className="animate-fade-up flex flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              style={{ animationDelay: `${index * 70}ms` }}
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-ca-navy/5 text-ca-navy">
                <Briefcase className="h-5 w-5" />
              </div>
              <h3 className="mb-3 text-lg font-bold text-ca-navy">{job.title}</h3>
              <div className="mb-4 flex flex-wrap gap-3 text-xs font-semibold text-gray-500">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  {job.location}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {job.experience}
                </span>
                <span className="rounded-full bg-green-50 px-2 py-0.5 text-green-700">
                  {job.type}
                </span>
              </div>
              <p className="mb-5 flex-1 text-sm leading-relaxed text-gray-600">
                {job.description}
              </p>
              <a
                href={`mailto:${siteConfig.email}?subject=Application: ${job.title}`}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-ca-navy hover:text-ca-blue"
              >
                Apply Now
                <ArrowRight className="h-4 w-4" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
