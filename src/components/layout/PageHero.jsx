import { Link } from 'react-router-dom'

export default function PageHero({
  title,
  breadcrumbs = [],
  ctaLabel = 'Contact Us',
  ctaHref = '/contact',
  image = '/images/hero/slide-1.jpg',
}) {
  return (
    <section className="relative flex min-h-[220px] w-full items-center overflow-hidden py-10 md:min-h-[300px] md:py-14 lg:min-h-[340px]">
      <img
        src={image}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-ca-navy/75" />
      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-10">
        <nav className="mb-3 text-xs text-white/80 sm:text-sm" aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <li>
              <Link to="/" className="hover:text-white">
                Home
              </Link>
            </li>
            {breadcrumbs.map((crumb) => (
              <li key={crumb.label} className="flex items-center gap-1.5 sm:gap-2">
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
        <h1 className="max-w-4xl text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl lg:text-5xl">
          {title}
        </h1>
        {ctaLabel ? (
          <Link
            to={ctaHref}
            className="mt-5 inline-flex w-fit items-center rounded bg-ca-blue px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-white transition-all duration-300 hover:bg-white hover:text-ca-navy sm:mt-6 sm:px-6 sm:py-3 sm:text-sm"
          >
            {ctaLabel}
          </Link>
        ) : null}
      </div>
    </section>
  )
}
