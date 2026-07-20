import { Link } from 'react-router-dom'
import TopBar from './TopBar'
import Navbar from './Navbar'
import Footer from './Footer'
import { siteConfig } from '../../data/siteConfig'

export default function LegalPage({ title, children }) {
  return (
    <>
      <TopBar />
      <Navbar />
      <main className="w-full bg-white py-14 md:py-20">
        <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="mb-6 inline-block text-sm font-bold text-ca-blue hover:text-ca-navy"
          >
            ← Back to Home
          </Link>
          <h1 className="mb-2 text-3xl font-bold text-ca-navy md:text-4xl">{title}</h1>
          <p className="mb-8 text-sm text-gray-500">
            {siteConfig.firmName} · Last updated July 2026
          </p>
          <div className="space-y-4 text-sm leading-relaxed text-gray-600 md:text-base">
            {children}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
