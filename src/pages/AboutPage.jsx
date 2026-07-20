import InnerPageLayout from '../components/layout/InnerPageLayout'
import PageHero from '../components/layout/PageHero'
import AboutIntro from '../components/home/AboutIntro'
import MissionVision from '../components/home/MissionVision'
import Industries from '../components/home/Industries'

export default function AboutPage() {
  return (
    <InnerPageLayout>
      <PageHero
        title="About Us"
        breadcrumbs={[{ label: 'About Us' }]}
        image="/images/hero/slide-2.jpg"
      />
      <AboutIntro />
      <MissionVision />
      <Industries />
    </InnerPageLayout>
  )
}
