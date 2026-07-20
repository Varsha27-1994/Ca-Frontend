import InnerPageLayout from '../components/layout/InnerPageLayout'
import PageHero from '../components/layout/PageHero'
import TeamPreview from '../components/home/TeamPreview'
import StatsCounter from '../components/home/StatsCounter'
import WhyChooseUs from '../components/home/WhyChooseUs'

export default function TeamPage() {
  return (
    <InnerPageLayout>
      <PageHero
        title="Our Team"
        breadcrumbs={[{ label: 'Our Team' }]}
        image="/images/hero/slide-3.jpg"
      />
      <StatsCounter />
      <TeamPreview />
      <WhyChooseUs />
    </InnerPageLayout>
  )
}
