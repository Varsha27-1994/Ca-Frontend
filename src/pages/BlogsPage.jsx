import InnerPageLayout from '../components/layout/InnerPageLayout'
import PageHero from '../components/layout/PageHero'
import BlogSection from '../components/home/BlogSection'
import Newsletter from '../components/home/Newsletter'

export default function BlogsPage() {
  return (
    <InnerPageLayout>
      <PageHero
        title="Blogs & Publications"
        breadcrumbs={[{ label: 'Blogs' }]}
        image="/images/hero/slide-1.jpg"
      />
      <BlogSection />
      <Newsletter />
    </InnerPageLayout>
  )
}
