import { Link } from 'react-router-dom'

export default function PageHero({
  title,
  breadcrumbs = [],
  ctaLabel = 'Contact Us',
  ctaHref = '/contact',
  image = '/images/services/banner.jpg',
}) {
  return (
    <section className="relative h-[280px] w-full overflow-hidden md:h-[340px]">
      <img
        src={image}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-ca-navy/75" />
      <div className="relative z-10 flex h-full w-full flex-col justify-center px-4 sm:px-6 lg:px-8 xl:px-10">
        <nav className="mb-3 text-sm text-white/80" aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link to="/" className="hover:text-white">
                Home
              </Link>
            </li>
            {breadcrumbs.map((crumb) => (
              <li key={crumb.label} className="flex items-center gap-2">
                <span className="text-white/50">/</span>
                {crumb.href ? (
                  <Link to={crumb.href} className="hover:text-white">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-white">{crumb.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="max-w-4xl text-3xl font-bold text-white md:text-4xl lg:text-5xl">
          {title}
        </h1>
        {ctaLabel ? (
          <Link
            to={ctaHref}
            className="mt-6 inline-flex w-fit items-center rounded bg-ca-blue px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-ca-navy"
          >
            {ctaLabel}
          </Link>
        ) : null}
      </div>
    </section>
  )
}
