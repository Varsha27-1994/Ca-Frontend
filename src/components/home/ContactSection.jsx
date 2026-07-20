import { useState } from 'react'
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CalendarDays,
  MessageSquare,
} from 'lucide-react'
import { siteConfig } from '../../data/siteConfig'

const tabs = [
  { id: 'now', label: 'Call Me Now', icon: Phone },
  { id: 'schedule', label: 'Schedule Call', icon: CalendarDays },
  { id: 'message', label: 'Leave Message', icon: MessageSquare },
]

export default function ContactSection() {
  const [tab, setTab] = useState('now')
  const [status, setStatus] = useState('idle')
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    time: '',
    message: '',
    captcha: '',
  })

  const captchaAnswer = 7

  const update = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (Number(form.captcha) !== captchaAnswer) {
      setStatus('captcha')
      return
    }
    setStatus('success')
    setForm({
      name: '',
      phone: '',
      email: '',
      date: '',
      time: '',
      message: '',
      captcha: '',
    })
  }

  return (
    <section id="contact" className="w-full bg-gray-50 py-16 md:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="mb-10 text-center md:mb-12">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-ca-blue md:text-sm">
            Contact Us
          </p>
          <h2 className="text-3xl font-bold text-ca-navy md:text-4xl lg:text-5xl">
            We’d Love to Hear From You
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-gray-500">
            Schedule time to talk with an expert matched to your accounting and tax
            related needs in Delhi.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Info + map */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm md:p-8">
              <h3 className="mb-6 text-xl font-bold text-ca-navy">Get in Touch</h3>
              <ul className="space-y-5">
                <li className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ca-navy/5 text-ca-navy">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                      Phone
                    </p>
                    <a
                      href={siteConfig.phoneHref}
                      className="font-semibold text-ca-navy hover:text-ca-blue"
                    >
                      {siteConfig.phone}
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ca-navy/5 text-ca-navy">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                      Email
                    </p>
                    <a
                      href={siteConfig.emailHref}
                      className="font-semibold text-ca-navy hover:text-ca-blue"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ca-navy/5 text-ca-navy">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                      Address
                    </p>
                    <p className="font-semibold text-ca-navy">{siteConfig.address}</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ca-navy/5 text-ca-navy">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                      Hours
                    </p>
                    <p className="font-semibold text-ca-navy">
                      Mon–Sat, 9:00 AM – 6:00 PM IST
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="overflow-hidden rounded-2xl border border-gray-100 shadow-sm">
              <iframe
                title="Bansal & Co. office location map"
                src="https://maps.google.com/maps?q=Connaught%20Place%20New%20Delhi&t=&z=14&ie=UTF8&iwloc=&output=embed"
                className="h-64 w-full border-0 grayscale-[20%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Form */}
          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm md:p-8">
            <div className="mb-6 flex flex-wrap gap-2">
              {tabs.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setTab(id)
                    setStatus('idle')
                  }}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-all duration-300 md:text-sm ${
                    tab === id
                      ? 'bg-ca-navy text-white shadow-md'
                      : 'bg-gray-100 text-ca-navy hover:bg-gray-200'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {label}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-gray-500">
                    Your Name
                  </label>
                  <input
                    required
                    value={form.name}
                    onChange={update('name')}
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-ca-navy"
                    placeholder="Full name"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-gray-500">
                    Phone
                  </label>
                  <input
                    required
                    value={form.phone}
                    onChange={update('phone')}
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-ca-navy"
                    placeholder="+91"
                  />
                </div>
              </div>

              {(tab === 'now' || tab === 'schedule') && (
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-gray-500">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={update('email')}
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-ca-navy"
                    placeholder="you@example.com"
                  />
                </div>
              )}

              {tab === 'schedule' && (
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-gray-500">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      required
                      value={form.date}
                      onChange={update('date')}
                      className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-ca-navy"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-gray-500">
                      Preferred Time
                    </label>
                    <input
                      type="time"
                      required
                      value={form.time}
                      onChange={update('time')}
                      className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-ca-navy"
                    />
                  </div>
                </div>
              )}

              {tab === 'message' && (
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-gray-500">
                    Your Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={update('message')}
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-ca-navy"
                    placeholder="How can we help?"
                  />
                </div>
              )}

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-gray-500">
                  What is 3 + 4?
                </label>
                <input
                  required
                  value={form.captcha}
                  onChange={update('captcha')}
                  className="w-full max-w-[140px] rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-ca-navy"
                  placeholder="Answer"
                  inputMode="numeric"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-ca-navy px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition-all duration-300 hover:bg-ca-blue sm:w-auto"
              >
                {tab === 'now' && 'Request Callback'}
                {tab === 'schedule' && 'Schedule Callback'}
                {tab === 'message' && 'Send Message'}
                <Send className="h-4 w-4" />
              </button>

              {status === 'success' && (
                <p className="text-sm font-medium text-green-700">
                  Request received! Our team will reach out shortly. For urgent
                  inquiries call {siteConfig.phone}.
                </p>
              )}
              {status === 'captcha' && (
                <p className="text-sm font-medium text-red-600">
                  Incorrect captcha answer. Please try again.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
