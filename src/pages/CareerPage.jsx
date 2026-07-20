import InnerPageLayout from '../components/layout/InnerPageLayout'
import PageHero from '../components/layout/PageHero'
import CareerSection from '../components/home/CareerSection'

export default function CareerPage() {
  return (
    <InnerPageLayout>
      <PageHero
        title="Career"
        breadcrumbs={[{ label: 'Career' }]}
        image="/images/about/intro.jpg"
      />
      <CareerSection />
    </InnerPageLayout>
  )
}
