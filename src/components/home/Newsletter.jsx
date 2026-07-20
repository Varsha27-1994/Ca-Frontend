import { useState } from 'react'
import { Mail, Send } from 'lucide-react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setStatus('success')
    setEmail('')
  }

  return (
    <section className="w-full bg-ca-navy py-14 md:py-16">
      <div className="mx-auto flex w-full max-w-[1400px] flex-col items-center gap-6 px-4 text-center sm:px-6 lg:flex-row lg:justify-between lg:text-left lg:px-8 xl:px-10">
        <div className="max-w-xl">
          <div className="mb-3 inline-flex items-center gap-2 text-ca-gold">
            <Mail className="h-5 w-5" />
            <span className="text-xs font-bold uppercase tracking-[0.2em]">
              Sign Up for Insights
            </span>
          </div>
          <h2 className="text-2xl font-bold text-white md:text-3xl">
            Get the latest tax & compliance updates
          </h2>
          <p className="mt-2 text-white/70">
            Useful news, budget updates, and important reminders — straight to your inbox.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex w-full max-w-md flex-col gap-3 sm:flex-row"
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
              setStatus('idle')
            }}
            placeholder="Enter your email"
            className="w-full flex-1 rounded-lg border-0 bg-white px-4 py-3 text-sm text-gray-800 outline-none ring-2 ring-transparent focus:ring-ca-gold"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-ca-gold px-6 py-3 text-sm font-bold text-ca-navy transition-all duration-300 hover:-translate-y-0.5 hover:bg-white"
          >
            Subscribe
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
      {status === 'success' && (
        <p className="mt-4 text-center text-sm font-medium text-ca-gold">
          Thanks for subscribing! We’ll keep you posted.
        </p>
      )}
    </section>
  )
}
