import { Phone, MessageCircle, Mail } from 'lucide-react'
import { siteConfig } from '../../data/siteConfig'

export default function FloatingActions() {
  return (
    <div className="fixed bottom-4 right-3 z-50 flex flex-col gap-2.5 sm:bottom-6 sm:right-6 sm:gap-3">
      <a
        href={`https://wa.me/${siteConfig.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-11 w-11 items-center justify-center rounded-full bg-ca-green text-white shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl sm:h-12 sm:w-12"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="h-5 w-5 sm:h-6 sm:w-6" />
      </a>
      <a
        href={siteConfig.phoneHref}
        className="flex h-11 w-11 items-center justify-center rounded-full bg-ca-navy text-white shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl sm:h-12 sm:w-12"
        aria-label="Call us"
      >
        <Phone className="h-4 w-4 sm:h-5 sm:w-5" />
      </a>
      <a
        href={siteConfig.emailHref}
        className="hidden h-12 w-12 items-center justify-center rounded-full bg-gray-900 text-white shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl sm:flex"
        aria-label="Email us"
      >
        <Mail className="h-5 w-5" />
      </a>
    </div>
  )
}
