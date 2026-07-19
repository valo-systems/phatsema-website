import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import { COMPANY, SERVICES } from '../data/site'

const SOCIALS = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/phatsema-projects-supplies/' },
  { name: 'Facebook', href: 'https://www.facebook.com/share/18y3n3AnPo/' },
  { name: 'Instagram', href: 'https://www.instagram.com/phatsemagroup/' },
  { name: 'X', href: 'https://x.com/phatsemagroup' },
]

export function Footer() {
  return (
    <footer className="relative bg-ink-950 text-white on-dark">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid" />

      <div className="container-page relative py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <img
              src="./brand/logo/logo-full-reversed.png"
              alt={COMPANY.name}
              width={240}
              height={78}
              className="h-11 w-auto"
            />
            <p className="mt-5 max-w-sm text-small text-surface-200/80">
              {COMPANY.positioning}
            </p>
            <p className="mt-4 max-w-sm text-small text-surface-200/70">
              Multi-disciplinary industrial contractor. Level 1 B-BBEE, 100% black-owned,
              operating from Brits since {COMPANY.founded}.
            </p>
          </div>

          {/* All ten services. The previous footer listed seven of nine. */}
          <nav aria-label="Services" className="lg:col-span-3">
            <h2 className="text-micro font-semibold uppercase tracking-[0.14em] text-brand-300">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    to={`/services/${s.slug}`}
                    className="inline-block py-0.5 text-small text-surface-200 transition-colors hover:text-amber-500"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company" className="lg:col-span-2">
            <h2 className="text-micro font-semibold uppercase tracking-[0.14em] text-brand-300">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5">
              {[
                ['About', '/about'],
                ['Projects', '/projects'],
                ['Equipment', '/equipment'],
                ['Careers', '/careers'],
                ['Community', '/community'],
                ['Procurement', '/procurement'],
                ['Contact', '/contact'],
              ].map(([label, to]) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="inline-block py-0.5 text-small text-surface-200 transition-colors hover:text-amber-500"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="text-micro font-semibold uppercase tracking-[0.14em] text-brand-300">
              Contact
            </h2>
            <ul className="mt-4 space-y-4 text-small">
              <li>
                {/* Every phone number is a tel: link. The previous site
                    had zero across the entire website. */}
                <a
                  href={COMPANY.phoneHref}
                  className="inline-flex min-h-[44px] items-center gap-3 text-surface-200 transition-colors hover:text-amber-500"
                >
                  <Phone className="h-4 w-4 shrink-0 text-brand-400" aria-hidden="true" />
                  <span className="tabular-nums">{COMPANY.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="inline-flex min-h-[44px] items-center gap-3 text-surface-200 transition-colors hover:text-amber-500"
                >
                  <Mail className="h-4 w-4 shrink-0 text-brand-400" aria-hidden="true" />
                  {COMPANY.email}
                </a>
              </li>
              <li className="pt-1">
                <a
                  href={COMPANY.mapsHref}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-[44px] items-start gap-3 text-surface-200/80 transition-colors hover:text-amber-500"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" aria-hidden="true" />
                  <address className="not-italic">
                    {COMPANY.address.street}
                    <br />
                    {COMPANY.address.city}, {COMPANY.address.postalCode}
                    <br />
                    {COMPANY.address.province}, {COMPANY.address.country}
                    <br />
                    <span className="font-mono text-micro">{COMPANY.address.plusCode}</span>
                  </address>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {SOCIALS.map((s) => (
              <li key={s.name}>
                {/* Descriptive accessible names. The previous site had five
                    links whose entire name was "Follow". */}
                <a
                  href={s.href}
                  className="inline-flex min-h-[44px] items-center text-small text-surface-200/80 transition-colors hover:text-amber-500"
                  aria-label={`${COMPANY.short} on ${s.name}`}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {s.name}
                </a>
              </li>
            ))}
          </ul>

          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-small text-surface-200/60">
            <li>
              <Link to="/privacy-policy" className="hover:text-amber-500">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms-of-hire" className="hover:text-amber-500">
                Terms of Hire
              </Link>
            </li>
            <li>© {new Date().getFullYear()} {COMPANY.name}</li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
