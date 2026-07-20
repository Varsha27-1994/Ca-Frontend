import TopBar from '../components/layout/TopBar'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import FloatingActions from '../components/layout/FloatingActions'
import WhatsAppModal from '../components/home/WhatsAppModal'
import Seo from '../components/Seo'
import Hero from '../components/home/Hero'
import QuoteBanner from '../components/home/QuoteBanner'
import AboutIntro from '../components/home/AboutIntro'
import MissionVision from '../components/home/MissionVision'
import Industries from '../components/home/Industries'
import ServicesOverview from '../components/home/ServicesOverview'
import BusinessRegistration from '../components/home/BusinessRegistration'
import NgoSection from '../components/home/NgoSection'
import TrademarkSection from '../components/home/TrademarkSection'
import StatsCounter from '../components/home/StatsCounter'
import TeamPreview from '../components/home/TeamPreview'
import WhyChooseUs from '../components/home/WhyChooseUs'
import Testimonials from '../components/home/Testimonials'
import Gallery from '../components/home/Gallery'
import VideoSection from '../components/home/VideoSection'
import BlogSection from '../components/home/BlogSection'
import Newsletter from '../components/home/Newsletter'
import CareerSection from '../components/home/CareerSection'
import ContactSection from '../components/home/ContactSection'

export default function Home() {
  return (
    <>
      <Seo />
      <TopBar />
      <Navbar />
      <main>
        <Hero />
        <QuoteBanner />
        <AboutIntro />
        <MissionVision />
        <Industries />
        <ServicesOverview />
        <BusinessRegistration />
        <NgoSection />
        <TrademarkSection />
        <StatsCounter />
        <TeamPreview />
        <WhyChooseUs />
        <Testimonials />
        <Gallery />
        <VideoSection />
        <BlogSection />
        <Newsletter />
        <CareerSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingActions />
      <WhatsAppModal />
    </>
  )
}
