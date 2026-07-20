import { useEffect, useRef, useState } from 'react'
import { stats } from '../../data/stats'

function useCountUp(end, duration = 1600, startWhen = false) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!startWhen) return undefined

    let frameId
    const startTime = performance.now()

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1)
      const eased = 1 - (1 - progress) ** 3
      setValue(Math.floor(eased * end))
      if (progress < 1) frameId = requestAnimationFrame(tick)
    }

    frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId)
  }, [end, duration, startWhen])

  return value
}

function StatItem({ value, suffix, label, delay, start }) {
  const count = useCountUp(value, 1600, start)

  return (
    <div
      className="animate-fade-up text-center"
      style={{ animationDelay: `${delay}ms` }}
    >
      <p className="text-3xl font-extrabold text-white md:text-4xl lg:text-5xl">
        {start ? count : 0}
        {suffix}
      </p>
      <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-white/70 md:text-sm">
        {label}
      </p>
    </div>
  )
}

export default function StatsCounter() {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.35 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={ref}
      className="relative w-full overflow-hidden bg-ca-navy py-14 md:py-16"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,162,39,0.18),transparent_50%)]" />
      <div className="relative mx-auto grid w-full max-w-[1400px] grid-cols-2 gap-8 px-4 sm:px-6 md:grid-cols-5 lg:px-8 xl:px-10">
        {stats.map((stat, index) => (
          <StatItem
            key={stat.id}
            value={stat.value}
            suffix={stat.suffix}
            label={stat.label}
            delay={index * 80}
            start={inView}
          />
        ))}
      </div>
    </section>
  )
}
