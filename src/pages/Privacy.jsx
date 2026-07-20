import LegalPage from '../components/layout/LegalPage'
import { siteConfig } from '../data/siteConfig'

export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy">
      <p>
        {siteConfig.firmName} (“we”, “our”, or “us”) respects your privacy. This
        policy explains how we collect, use, and protect information you share through
        our website.
      </p>
      <h2 className="pt-4 text-xl font-bold text-ca-navy">Information We Collect</h2>
      <p>
        We may collect your name, phone number, email address, and message content when
        you submit enquiry, callback, newsletter, or career forms on this website.
      </p>
      <h2 className="pt-4 text-xl font-bold text-ca-navy">How We Use Information</h2>
      <p>
        Information is used only to respond to your enquiry, schedule consultations,
        share relevant updates you opt into, and improve our services.
      </p>
      <h2 className="pt-4 text-xl font-bold text-ca-navy">Data Protection</h2>
      <p>
        We take reasonable administrative and technical measures to safeguard your
        personal information. We do not sell your data to third parties.
      </p>
      <h2 className="pt-4 text-xl font-bold text-ca-navy">Contact</h2>
      <p>
        For privacy-related questions, email{' '}
        <a href={siteConfig.emailHref} className="font-semibold text-ca-navy">
          {siteConfig.email}
        </a>{' '}
        or call {siteConfig.phone}.
      </p>
    </LegalPage>
  )
}
