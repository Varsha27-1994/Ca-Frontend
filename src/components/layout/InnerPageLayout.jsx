import TopBar from './TopBar'
import Navbar from './Navbar'
import Footer from './Footer'
import FloatingActions from './FloatingActions'
import WhatsAppModal from '../home/WhatsAppModal'
import ContactSection from '../home/ContactSection'

export default function InnerPageLayout({ children, showContact = true }) {
  return (
    <>
      <TopBar />
      <Navbar />
      <main>{children}</main>
      {showContact && <ContactSection />}
      <Footer />
      <FloatingActions />
      <WhatsAppModal />
    </>
  )
}
