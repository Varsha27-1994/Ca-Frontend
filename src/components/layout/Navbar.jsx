import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ChevronDown, Menu, X, MessageCircle } from 'lucide-react'
import { navigation } from '../../data/navigation'
import { siteConfig } from '../../data/siteConfig'

const navLinkClass =
  'group relative inline-flex shrink-0 items-center gap-1 whitespace-nowrap px-2.5 py-2 text-[13px] font-bold uppercase tracking-wide text-ca-navy transition-colors duration-300 hover:text-ca-blue xl:px-3.5 xl:text-[15px]'

function NavUnderline() {
  return (
    <span className="absolute bottom-0 left-1/2 h-0.5 w-0 -translate-x-1/2 rounded-full bg-ca-navy transition-all duration-300 ease-out group-hover:w-full" />
  )
}

function NavDropdown({ item }) {
  const [open, setOpen] = useState(false)

  if (!item.children) {
    return (
      <NavLink
        to={item.href}
        className={({ isActive }) =>
          `${navLinkClass} ${isActive ? 'text-ca-blue' : ''}`
        }
        end={item.href === '/'}
      >
        {item.label}
        <NavUnderline />
      </NavLink>
    )
  }

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <Link
        to={item.href}
        className={navLinkClass}
        onClick={() => setOpen(false)}
      >
        {item.label}
        <ChevronDown
          className={`h-4 w-4 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        />
        <NavUnderline />
      </Link>

      <div
        className={`absolute left-1/2 top-full z-50 w-[min(90vw,760px)] -translate-x-1/2 pt-3 transition-all duration-300 ${
          open
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none -translate-y-2 opacity-0'
        }`}
      >
        <div className="overflow-hidden rounded-xl border border-gray-100 bg-white p-6 shadow-2xl shadow-ca-navy/10">
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {item.children.map((group, groupIndex) => (
              <div
                key={group.title}
                className="animate-fade-up"
                style={{ animationDelay: `${groupIndex * 60}ms` }}
              >
                <h4 className="mb-3 border-b border-gray-100 pb-2 text-xs font-bold uppercase tracking-wider text-ca-blue">
                  {group.title}
                </h4>
                <ul className="space-y-2.5">
                  {group.items.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.href}
                        onClick={() => setOpen(false)}
                        className="block text-sm font-medium text-gray-600 transition-all duration-200 hover:translate-x-1 hover:text-ca-navy"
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

function MobileNavItem({ item, onClose, index }) {
  const [open, setOpen] = useState(false)

  if (!item.children) {
    return (
      <Link
        to={item.href}
        onClick={onClose}
        className="animate-fade-up block border-b border-gray-100 px-5 py-4 text-base font-bold uppercase tracking-wide text-ca-navy"
        style={{ animationDelay: `${index * 40}ms` }}
      >
        {item.label}
      </Link>
    )
  }

  return (
    <div
      className="animate-fade-up border-b border-gray-100"
      style={{ animationDelay: `${index * 40}ms` }}
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center justify-between px-5 py-4 text-base font-bold uppercase tracking-wide text-ca-navy"
      >
        {item.label}
        <ChevronDown
          className={`h-5 w-5 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <div
        className={`overflow-hidden bg-gray-50 transition-all duration-300 ease-out ${
          open ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-5 pb-4">
          <Link
            to={item.href}
            onClick={onClose}
            className="mb-2 block text-sm font-bold text-ca-blue"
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

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-white transition-all duration-300 ${
        scrolled ? 'shadow-lg shadow-ca-navy/8' : 'shadow-sm'
      }`}
    >
      <div className="flex w-full flex-nowrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8 xl:gap-4 xl:px-10">
        <Link
          to="/"
          className="group flex shrink-0 items-center gap-3 transition-transform duration-300 hover:scale-[1.02]"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-ca-navy bg-white transition-colors duration-300 group-hover:border-ca-blue group-hover:bg-ca-navy md:h-14 md:w-14">
            <span className="text-xs font-bold leading-tight text-ca-navy transition-colors duration-300 group-hover:text-white md:text-sm">
              CA
              <br />
              <span className="text-[8px] font-semibold text-ca-gold md:text-[9px]">
                INDIA
              </span>
            </span>
          </div>
          <div>
            <p className="whitespace-nowrap text-xl font-bold leading-tight text-ca-navy md:text-2xl">
              {siteConfig.firmName}
            </p>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-green-700 md:text-xs">
              {siteConfig.tagline}
            </p>
          </div>
        </Link>

        <nav className="hidden min-w-0 flex-1 flex-nowrap items-center justify-center gap-0.5 xl:flex 2xl:gap-1">
          {navigation.map((item) => (
            <NavDropdown key={item.label} item={item} />
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <a
            href={`https://wa.me/${siteConfig.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-ca-navy px-4 py-2.5 text-sm font-bold whitespace-nowrap text-white shadow-md shadow-ca-navy/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-ca-blue hover:shadow-lg sm:flex"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span className="hidden 2xl:inline">{siteConfig.phone}</span>
            <span className="2xl:hidden">Call Us</span>
          </a>

          <button
            type="button"
            className="rounded-lg p-2 text-ca-navy transition-colors duration-200 hover:bg-gray-100 xl:hidden"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          </button>
        </div>
      </div>

      <div
        className={`fixed inset-0 top-[73px] z-30 bg-black/40 transition-opacity duration-300 xl:hidden ${
          mobileOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />

      <div
        className={`absolute left-0 right-0 top-full z-40 origin-top border-t border-gray-100 bg-white shadow-xl transition-all duration-300 ease-out xl:hidden ${
          mobileOpen
            ? 'pointer-events-auto scale-y-100 opacity-100'
            : 'pointer-events-none scale-y-95 opacity-0'
        }`}
      >
        <nav className="max-h-[75vh] overflow-y-auto py-1">
          {navigation.map((item, index) => (
            <MobileNavItem
              key={item.label}
              item={item}
              index={index}
              onClose={() => setMobileOpen(false)}
            />
          ))}
        </nav>
        <div className="border-t border-gray-100 p-4">
          <a
            href={`https://wa.me/${siteConfig.whatsapp}`}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-ca-navy py-3.5 text-sm font-bold text-white"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp: {siteConfig.phone}
          </a>
        </div>
      </div>
    </header>
  )
}
