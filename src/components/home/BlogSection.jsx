import { ArrowRight, Calendar } from 'lucide-react'
import { blogs, publications } from '../../data/blogs'

export default function BlogSection() {
  return (
    <section id="blogs" className="w-full bg-white py-16 md:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="mb-10 text-center md:mb-12">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-ca-blue md:text-sm">
            Latest News
          </p>
          <h2 className="text-3xl font-bold text-ca-navy md:text-4xl lg:text-5xl">
            Stay Up-to-Date
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-gray-500">
            Insights on taxation, company law, GST, and doing business in India —
            curated by Bansal & Co.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          {/* Publications sidebar */}
          <aside
            id="publications"
            className="h-fit rounded-2xl border border-gray-100 bg-gray-50 p-6"
          >
            <h3 className="mb-4 text-lg font-bold text-ca-navy">Publications</h3>
            <ul className="space-y-2">
              {publications.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-gray-600 transition-all duration-200 hover:bg-white hover:text-ca-navy hover:shadow-sm"
                  >
                    {item.label}
                    <ArrowRight className="h-3.5 w-3.5 opacity-40" />
                  </a>
                </li>
              ))}
            </ul>
          </aside>

          {/* Blog cards */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {blogs.map((post, index) => (
              <article
                key={post.id}
                className="group animate-fade-up flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                style={{ animationDelay: `${index * 70}ms` }}
              >
                <div className="overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="mb-3 flex items-center gap-3 text-xs text-gray-500">
                    <span className="rounded-full bg-ca-navy/5 px-2.5 py-1 font-bold text-ca-navy">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {post.date}
                    </span>
                  </div>
                  <h3 className="mb-2 text-base font-bold leading-snug text-ca-navy transition-colors group-hover:text-ca-blue">
                    {post.title}
                  </h3>
                  <p className="mb-4 flex-1 text-sm leading-relaxed text-gray-600">
                    {post.excerpt}
                  </p>
                  <a
                    href={post.href}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-ca-navy transition-all hover:gap-2.5 hover:text-ca-blue"
                  >
                    Read More
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
