import { Target, Eye } from 'lucide-react'
import { aboutContent, overviewStats } from '../../data/aboutContent'

export default function MissionVision() {
  return (
    <section className="w-full bg-gray-50 py-16 md:py-20">
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8 xl:px-10">
        {/* Overview stats */}
        <div className="mb-14 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {overviewStats.map((stat, index) => (
            <div
              key={stat.label}
              className="animate-fade-up rounded-xl bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <p className="font-serif text-3xl font-bold text-ca-navy md:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-gray-500">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Mission & Vision */}
        <div className="grid gap-6 md:grid-cols-2 md:gap-8">
          <article className="group rounded-2xl border border-gray-100 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-ca-navy/20 hover:shadow-lg md:p-10">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-ca-navy/5 text-ca-navy transition-colors duration-300 group-hover:bg-ca-navy group-hover:text-white">
              <Target className="h-7 w-7" />
            </div>
            <h3 className="mb-4 font-serif text-2xl font-bold text-ca-navy md:text-3xl">
              {aboutContent.mission.title}
            </h3>
            <p className="leading-relaxed text-gray-600">
              {aboutContent.mission.text}
            </p>
          </article>

          <article className="group rounded-2xl border border-gray-100 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-ca-navy/20 hover:shadow-lg md:p-10">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-ca-navy/5 text-ca-navy transition-colors duration-300 group-hover:bg-ca-navy group-hover:text-white">
              <Eye className="h-7 w-7" />
            </div>
            <h3 className="mb-4 font-serif text-2xl font-bold text-ca-navy md:text-3xl">
              {aboutContent.vision.title}
            </h3>
            <p className="leading-relaxed text-gray-600">
              {aboutContent.vision.text}
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}
