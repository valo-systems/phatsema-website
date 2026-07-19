import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronDown, Menu, Phone, X } from 'lucide-react'
import { Button } from './ui'
import { COMPANY, SERVICES } from '../data/site'

const NAV = [
  { label: 'Services', to: '/services', mega: true },
  { label: 'Equipment', to: '/equipment' },
  { label: 'Projects', to: '/projects' },
  { label: 'About', to: '/about' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact', to: '/contact' },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const megaRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const location = useLocation()
  const reduced = useReducedMotion()

  // Condense on scroll: 96px -> 64px. The previous site had a fixed
  // 147px header consuming ~22% of a phone viewport.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close everything on navigation.
  useEffect(() => {
    setMegaOpen(false)
    setMobileOpen(false)
  }, [location.pathname])

  // Escape closes the mega-menu and returns focus to its trigger.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (megaOpen) {
        setMegaOpen(false)
        triggerRef.current?.focus()
      }
      if (mobileOpen) setMobileOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [megaOpen, mobileOpen])

  // Lock body scroll while the mobile panel is open.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  // Click outside closes the mega-menu.
  useEffect(() => {
    if (!megaOpen) return
    const onClick = (e: MouseEvent) => {
      if (
        megaRef.current &&
        !megaRef.current.contains(e.target as Node) &&
        !triggerRef.current?.contains(e.target as Node)
      ) {
        setMegaOpen(false)
      }
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [megaOpen])

  return (
    <>
      {/* Skip link: first in tab order. WCAG 2.4.1. */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-ink-950 focus:px-5 focus:py-3 focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ease-out ${
          scrolled
            ? 'border-white/10 bg-ink-950/95 backdrop-blur-md'
            : 'border-transparent bg-ink-950'
        }`}
      >
        <div className="container-page">
          <div
            className={`flex items-center justify-between gap-6 transition-all duration-300 ease-out ${
              scrolled ? 'h-16' : 'h-20 lg:h-24'
            }`}
          >
            <Link to="/" className="flex shrink-0 items-center" aria-label={`${COMPANY.name} home`}>
              <img
                src="./brand/logo/logo-full-reversed.png"
                srcSet="./brand/logo/logo-full-reversed.png 1x"
                alt={COMPANY.name}
                width={220}
                height={72}
                className={`w-auto transition-all duration-300 ease-out ${
                  scrolled ? 'h-8' : 'h-9 lg:h-11'
                }`}
              />
            </Link>

            {/* Desktop navigation */}
            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center gap-1">
                {NAV.map((item) =>
                  item.mega ? (
                    <li key={item.to} className="relative">
                      <div className="flex items-center">
                        {/* Parent is a REAL link. The previous site used
                            <a href="#"> with no landing page. */}
                        <NavLink
                          to={item.to}
                          className={({ isActive }) =>
                            `rounded-md px-3 py-2 font-medium transition-colors ${
                              isActive ? 'text-amber-500' : 'text-white hover:text-brand-300'
                            }`
                          }
                        >
                          {item.label}
                        </NavLink>
                        <button
                          ref={triggerRef}
                          type="button"
                          onClick={() => setMegaOpen((v) => !v)}
                          aria-expanded={megaOpen}
                          aria-haspopup="true"
                          aria-label={megaOpen ? 'Close services menu' : 'Open services menu'}
                          className="-ml-1 flex h-11 w-8 items-center justify-center rounded-md text-white transition-colors hover:text-brand-300"
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              megaOpen ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </li>
                  ) : (
                    <li key={item.to}>
                      <NavLink
                        to={item.to}
                        className={({ isActive }) =>
                          `inline-flex min-h-[44px] items-center rounded-md px-3 py-2 font-medium transition-colors ${
                            isActive ? 'text-amber-500' : 'text-white hover:text-brand-300'
                          }`
                        }
                      >
                        {item.label}
                      </NavLink>
                    </li>
                  )
                )}
              </ul>
            </nav>

            <div className="hidden items-center gap-3 lg:flex">
              <a
                href={COMPANY.phoneHref}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md px-3 font-medium text-white transition-colors hover:text-brand-300"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span className="tabular-nums">{COMPANY.phone}</span>
              </a>
              <Button to="/quote" size="sm">
                Request a Quote
              </Button>
            </div>

            {/* Mobile toggle: a real <button>, not a <span>. */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              className="flex h-12 w-12 items-center justify-center rounded-md text-white lg:hidden"
            >
              {mobileOpen ? <Menu className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Services mega-menu */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              ref={megaRef}
              initial={reduced ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-x-0 top-full border-b border-white/10 bg-ink-900 shadow-lg"
            >
              <div className="container-page py-8">
                <div className="grid gap-x-8 gap-y-1 md:grid-cols-2 lg:grid-cols-3">
                  {SERVICES.map((s) => (
                    <Link
                      key={s.slug}
                      to={`/services/${s.slug}`}
                      className="group rounded-md px-4 py-3 transition-colors hover:bg-white/5"
                    >
                      <span className="block font-display font-semibold text-white group-hover:text-amber-500">
                        {s.name}
                      </span>
                      <span className="mt-0.5 block text-small text-surface-200/70">{s.short}</span>
                    </Link>
                  ))}
                </div>
                <div className="mt-6 border-t border-white/10 pt-6">
                  <Link
                    to="/services"
                    className="inline-flex min-h-[44px] items-center font-semibold text-brand-300 hover:text-amber-500"
                  >
                    View all services →
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] overflow-y-auto bg-ink-950 lg:hidden"
          >
            <div className="container-page flex min-h-full flex-col py-6">
              <div className="mb-8 flex items-center justify-between">
                <img
                  src="./brand/logo/logo-full-reversed.png"
                  alt={COMPANY.name}
                  className="h-9 w-auto"
                />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="flex h-12 w-12 items-center justify-center rounded-md text-white"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <nav aria-label="Mobile" className="flex-1">
                <ul className="space-y-1">
                  {NAV.map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className="flex min-h-[56px] items-center border-b border-white/10 font-display text-h4 font-semibold text-white"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>

                <p className="mt-8 text-micro font-semibold uppercase tracking-[0.14em] text-brand-300">
                  All services
                </p>
                <ul className="mt-3 space-y-1">
                  {SERVICES.map((s) => (
                    <li key={s.slug}>
                      <Link
                        to={`/services/${s.slug}`}
                        className="flex min-h-[48px] items-center text-surface-200 hover:text-amber-500"
                      >
                        {s.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="mt-8 space-y-3 pb-24">
                <Button to="/quote" size="lg" className="w-full">
                  Request a Quote
                </Button>
                <Button href={COMPANY.phoneHref} variant="onDark" size="lg" className="w-full">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  {COMPANY.phone}
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
