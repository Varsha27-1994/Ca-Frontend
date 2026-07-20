import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function ServiceCard({
  title,
  description,
  href = '/contact',
  delay = 0,
}) {
  return (
    <article
      className="group animate-fade-up flex h-full flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-ca-navy/20 hover:shadow-lg"
      style={{ animationDelay: `${delay}ms` }}
    >
      <h3 className="mb-2 text-lg font-bold text-ca-navy transition-colors duration-300 group-hover:text-ca-blue">
        {title}
      </h3>
      <p className="mb-5 flex-1 text-sm leading-relaxed text-gray-600">
        {description}
      </p>
      <Link
        to={href}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-ca-navy transition-all duration-300 group-hover:gap-2.5 hover:text-ca-blue"
      >
        Explore More
        <ArrowRight className="h-4 w-4" />
      </Link>
    </article>
  )
}
