import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ChevronDown, Menu, X, MessageCircle } from 'lucide-react'
import { navigation } from '../../data/navigation'
import { siteConfig } from '../../data/siteConfig'

const navLinkClass =
  'relative inline-flex items-center gap-0.5 whitespace-nowrap px-1.5 py-2 text-[11px] font-bold uppercase tracking-wide text-ca-navy transition-colors duration-200 hover:text-ca-blue xl:gap-1 xl:px-2.5 xl:text-[13px] 2xl:px-3 2xl:text-sm'

function NavDropdown({ item }) {
  const [open, setOpen] = useState(false)

  if (!item.children) {
    return (
      <NavLink
        to={item.href}
        className={({ isActive }) =>
          `${navLinkClass} ${isActive ? 'text-ca-blue after:absolute after:bottom-0 after:left-1/2 after:h-0.5 after:w-4 after:-translate-x-1/2 after:rounded-full after:bg-ca-navy' : ''}`
        }
        end={item.href === '/'}
      >
        {item.label}
      </NavLink>
    )
  }

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <Link to={item.href} className={navLinkClass} onClick={() => setOpen(false)}>
        {item.label}
        <ChevronDown
          className={`h-3 w-3 shrink-0 transition-transform duration-300 xl:h-3.5 xl:w-3.5 ${open ? 'rotate-180' : ''}`}
        />
      </Link>

      <div
        className={`absolute left-1/2 top-full z-50 w-[min(92vw,720px)] -translate-x-1/2 pt-2 transition-all duration-300 ${
          open
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none -translate-y-2 opacity-0'
        }`}
      >
        <div className="overflow-hidden rounded-xl border border-gray-100 bg-white p-5 shadow-2xl shadow-ca-navy/10">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {item.children.map((group) => (
              <div key={group.title}>
                <h4 className="mb-3 border-b border-gray-100 pb-2 text-xs font-bold uppercase tracking-wider text-ca-blue">
                  {group.title}
                </h4>
                <ul className="space-y-2">
                  {group.items.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.href}
                        onClick={() => setOpen(false)}
                        className="block text-sm font-medium text-gray-600 transition-all hover:translate-x-1 hover:text-ca-navy"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function MobileNavItem({ item, onClose }) {
  const [open, setOpen] = useState(false)

  if (!item.children) {
    return (
      <Link
        to={item.href}
        onClick={onClose}
        className="block border-b border-gray-100 px-4 py-3.5 text-sm font-bold uppercase tracking-wide text-ca-navy"
      >
        {item.label}
      </Link>
    )
  }

  return (
    <div className="border-b border-gray-100">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center justify-between px-4 py-3.5 text-sm font-bold uppercase tracking-wide text-ca-navy"
      >
        {item.label}
        <ChevronDown
          className={`h-4 w-4 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <div
        className={`overflow-hidden bg-gray-50 transition-all duration-300 ${
          open ? 'max-h-[640px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-4 pb-4">
          <Link
            to={item.href}
            onClick={onClose}
            className="mb-2 block pt-1 text-sm font-bold text-ca-blue"
          >
            View all {item.label}
          </Link>
          {item.children.map((group) => (
            <div key={group.title} className="mt-3">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-ca-blue">
                {group.title}
              </p>
              <ul className="space-y-2 pl-2">
                {group.items.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      onClick={onClose}
                      className="text-sm font-medium text-gray-600"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1280) setMobileOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-white transition-shadow duration-300 ${
        scrolled ? 'shadow-lg shadow-ca-navy/10' : 'shadow-sm'
      }`}
    >
      {/* ONE LINE: logo + nav links + call us */}
      <div className="flex h-[70px] w-full flex-row flex-nowrap items-center gap-2 px-3 sm:h-[76px] sm:px-4 md:gap-3 md:px-5 lg:px-6 xl:px-8">
        {/* Logo */}
        <Link
          to="/"
          className="flex shrink-0 flex-row items-center gap-2"
          onClick={() => setMobileOpen(false)}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-ca-navy sm:h-11 sm:w-11">
            <span className="text-center text-[9px] font-bold leading-tight text-ca-navy sm:text-[10px]">
              CA
              <br />
              <span className="text-[6px] text-ca-gold sm:text-[7px]">INDIA</span>
            </span>
          </div>
          <div className="hidden min-[400px]:block">
            <p className="whitespace-nowrap text-base font-bold leading-none text-ca-navy sm:text-lg md:text-xl">
              {siteConfig.firmName}
            </p>
            <p className="mt-0.5 whitespace-nowrap text-[8px] font-bold uppercase tracking-[0.14em] text-green-700 sm:text-[9px] md:text-[10px]">
              {siteConfig.tagline}
            </p>
          </div>
        </Link>

        {/* Desktop nav — same line */}
        <nav className="ml-auto hidden h-full flex-row flex-nowrap items-center xl:flex">
          {navigation.map((item) => (
            <NavDropdown key={item.label} item={item} />
          ))}
        </nav>

        {/* CTA + hamburger */}
        <div className="ml-auto flex shrink-0 flex-row items-center gap-2 xl:ml-2">
          <a
            href={`https://wa.me/${siteConfig.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden flex-row items-center gap-1.5 rounded-full bg-ca-navy px-3 py-2 text-xs font-bold whitespace-nowrap text-white transition-colors hover:bg-ca-blue sm:inline-flex md:px-4"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0" />
            Call Us
          </a>

          <button
            type="button"
            className="inline-flex rounded-lg p-2 text-ca-navy hover:bg-gray-100 xl:hidden"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 top-[70px] z-30 bg-black/40 transition-opacity duration-300 xl:hidden sm:top-[76px] ${
          mobileOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />

      <div
        className={`absolute left-0 right-0 top-full z-40 max-h-[80vh] overflow-y-auto border-t border-gray-100 bg-white shadow-xl transition-all duration-300 xl:hidden ${
          mobileOpen
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none -translate-y-1 opacity-0'
        }`}
      >
        <nav>
          {navigation.map((item) => (
            <MobileNavItem
              key={item.label}
              item={item}
              onClose={() => setMobileOpen(false)}
            />
          ))}
        </nav>
        <div className="border-t border-gray-100 p-4">
          <a
            href={`https://wa.me/${siteConfig.whatsapp}`}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-ca-navy py-3 text-sm font-bold text-white"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp: {siteConfig.phone}
          </a>
        </div>
      </div>
    </header>
  )
}
