import InnerPageLayout from '../components/layout/InnerPageLayout'
import PageHero from '../components/layout/PageHero'
import ContactSection from '../components/home/ContactSection'

export default function ContactPage() {
  return (
    <InnerPageLayout showContact={false}>
      <PageHero
        title="Contact Us"
        breadcrumbs={[{ label: 'Contact Us' }]}
        image="/images/hero/slide-2.jpg"
        ctaLabel={null}
      />
      <ContactSection />
    </InnerPageLayout>
  )
}
