import InnerPageLayout from '../components/layout/InnerPageLayout'
import PageHero from '../components/layout/PageHero'
import Gallery from '../components/home/Gallery'
import VideoSection from '../components/home/VideoSection'

export default function GalleryPage() {
  return (
    <InnerPageLayout showContact>
      <PageHero
        title="Our Gallery"
        breadcrumbs={[{ label: 'Our Gallery' }]}
        image="/images/hero/slide-4.jpg"
      />
      <Gallery />
      <VideoSection />
    </InnerPageLayout>
  )
}
