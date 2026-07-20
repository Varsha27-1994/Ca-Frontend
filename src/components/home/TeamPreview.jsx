import { ArrowRight } from 'lucide-react'
import { teamMembers } from '../../data/team'

function LinkedInIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 114.127 0 2.063 2.063 0 01-2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

export default function TeamPreview() {
  return (
    <section id="team" className="w-full bg-white py-16 md:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 md:mb-12 md:flex-row md:items-end">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-ca-blue md:text-sm">
              Our Team
            </p>
            <h2 className="text-3xl font-bold text-ca-navy md:text-4xl lg:text-5xl">
              Trusted Experts. Proven Results.
            </h2>
            <p className="mt-3 max-w-xl text-gray-500">
              Meet the professionals behind Bansal & Co. — dedicated Chartered
              Accountants committed to your financial success in Delhi and beyond.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-sm font-bold text-ca-navy transition-all duration-300 hover:gap-3 hover:text-ca-blue"
          >
            Meet Our Full Team
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {teamMembers.map((member, index) => (
            <article
              key={member.id}
              className="group animate-fade-up overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ca-navy/80 via-transparent to-transparent opacity-80" />
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-ca-navy opacity-0 transition-all duration-300 group-hover:opacity-100"
                  aria-label={`${member.name} on LinkedIn`}
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
              </div>
              <div className="p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-ca-gold">
                  {member.role}
                </p>
                <h3 className="mt-1 text-lg font-bold text-ca-navy">
                  {member.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {member.bio}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
