import { useEffect } from 'react'
import { siteConfig } from '../data/siteConfig'

export default function Seo() {
  useEffect(() => {
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'AccountingService',
      name: siteConfig.firmName,
      description:
        'Chartered Accountants in Delhi offering taxation, audit, corporate services, and business advisory.',
      url: typeof window !== 'undefined' ? window.location.origin : '',
      telephone: siteConfig.phone,
      email: siteConfig.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Connaught Place',
        addressLocality: 'New Delhi',
        postalCode: '110001',
        addressCountry: 'IN',
      },
      areaServed: 'Delhi',
      openingHours: 'Mo-Sa 09:00-18:00',
    }

    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.id = 'local-business-jsonld'
    script.text = JSON.stringify(jsonLd)

    const existing = document.getElementById('local-business-jsonld')
    if (existing) existing.remove()
    document.head.appendChild(script)

    return () => {
      script.remove()
    }
  }, [])

  return null
}
