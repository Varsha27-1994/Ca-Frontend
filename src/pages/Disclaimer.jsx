import LegalPage from '../components/layout/LegalPage'
import { siteConfig } from '../data/siteConfig'

export default function Disclaimer() {
  return (
    <LegalPage title="Disclaimer">
      <p>
        {siteConfig.firmName} is a private consultancy firm and is not affiliated with
        any government authority. We assist clients in preparation and submission of
        applications and compliance filings as permitted under applicable laws.
      </p>
      <p>
        Information published on this website is intended for educational and
        informational purposes. Tax laws, company law, and regulatory requirements change
        frequently. Always consult a qualified Chartered Accountant for advice specific
        to your situation.
      </p>
      <p>
        Engagement for professional services is subject to a separate agreement between
        the client and {siteConfig.firmName}.
      </p>
    </LegalPage>
  )
}
