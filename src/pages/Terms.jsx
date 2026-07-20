import LegalPage from '../components/layout/LegalPage'
import { siteConfig } from '../data/siteConfig'

export default function Terms() {
  return (
    <LegalPage title="Terms & Conditions">
      <p>
        By accessing the website of {siteConfig.firmName}, you agree to the following
        terms of use.
      </p>
      <h2 className="pt-4 text-xl font-bold text-ca-navy">Website Content</h2>
      <p>
        Content on this website is for general information only and does not constitute
        professional advice. You should seek specific advice before acting on any
        information.
      </p>
      <h2 className="pt-4 text-xl font-bold text-ca-navy">No Government Affiliation</h2>
      <p>
        We are a private Chartered Accountancy / consultancy firm and are not affiliated
        with any government authority.
      </p>
      <h2 className="pt-4 text-xl font-bold text-ca-navy">Limitation of Liability</h2>
      <p>
        While we strive for accuracy, {siteConfig.firmName} is not liable for losses
        arising from reliance on website content without professional consultation.
      </p>
      <h2 className="pt-4 text-xl font-bold text-ca-navy">Contact</h2>
      <p>
        Questions about these terms: {siteConfig.email} · {siteConfig.phone}
      </p>
    </LegalPage>
  )
}
