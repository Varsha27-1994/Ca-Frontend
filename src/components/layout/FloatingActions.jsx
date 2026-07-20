import { Phone, MessageCircle, Mail } from 'lucide-react'
import { siteConfig } from '../../data/siteConfig'

export default function FloatingActions() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      <a
        href={`https://wa.me/${siteConfig.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        className="animate-fade-up flex h-12 w-12 items-center justify-center rounded-full bg-ca-green text-white shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl"
        style={{ animationDelay: '200ms' }}
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
      <a
        href={siteConfig.phoneHref}
        className="animate-fade-up flex h-12 w-12 items-center justify-center rounded-full bg-ca-navy text-white shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl"
        style={{ animationDelay: '320ms' }}
        aria-label="Call us"
      >
        <Phone className="h-5 w-5" />
      </a>
      <a
        href={siteConfig.emailHref}
        className="animate-fade-up flex h-12 w-12 items-center justify-center rounded-full bg-gray-900 text-white shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl"
        style={{ animationDelay: '440ms' }}
        aria-label="Email us"
      >
        <Mail className="h-5 w-5" />
      </a>
    </div>
  )
}
