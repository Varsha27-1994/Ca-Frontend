import { useState } from 'react'
import { MessageCircle, X } from 'lucide-react'
import { siteConfig } from '../../data/siteConfig'

const defaultMessage =
  'Hi Bansal & Co., I visited your website and need assistance with CA / accounting services. Please share more details.'

export default function WhatsAppModal() {
  const [open, setOpen] = useState(false)
  const [message, setMessage] = useState(defaultMessage)

  const href = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-4 left-3 z-50 flex items-center gap-2 rounded-full bg-ca-green px-3 py-2.5 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl sm:bottom-6 sm:left-6 sm:px-4 sm:py-3"
        aria-label="Open WhatsApp chat"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">Chat on WhatsApp</span>
      </button>

      {open && (
        <div className="fixed inset-0 z-[60] flex items-end justify-start bg-black/40 p-4 sm:items-center sm:justify-center animate-fade-in">
          <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between bg-ca-green px-5 py-4 text-white">
              <div>
                <p className="font-bold">{siteConfig.firmName}</p>
                <p className="text-xs text-white/90">
                  Mon–Sat, 9am–6pm IST · Avg. reply under 10 minutes
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-full p-1 hover:bg-white/20"
                aria-label="Close WhatsApp chat"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-4 p-5">
              <p className="text-sm text-gray-600">
                Inquire about income tax, GST, audit, company registration, and all CA
                services.
              </p>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-500">
                Your message (edit before sending)
              </label>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-ca-green"
              />
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-ca-green py-3 text-sm font-bold text-white transition-transform active:scale-[0.98]"
              >
                <MessageCircle className="h-4 w-4" />
                Open WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
