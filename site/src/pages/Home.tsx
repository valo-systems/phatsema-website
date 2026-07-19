import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Download, Phone, ShieldCheck } from 'lucide-react'
import { Button, EvidenceSlot, Section, SectionHeading, SiteImage, Stat } from '../components/ui'
import { Reveal, RevealGroup, RevealItem } from '../lib/motion'
import { COMPANY, COUNTRIES, INDUSTRIES, SERVICES, STATS } from '../data/site'

export default function Home() {
  const reduced = useReducedMotion()

  return (
    <>
      {/* ---------------------------------------------------------- *
       * 1. HERO
       * The positioning line is promoted from a near-illegible dark
       * navy eyebrow (audit: WCAG 1.4.3 failure) to a properly
       * contrasted element over a mandatory scrim.
       * ---------------------------------------------------------- */}
      <section className="relative overflow-hidden bg-ink-950 pt-20 lg:pt-24">
        {/* Brand geometry: concentric arcs echoing the logo mark. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-grid opacity-70" />
          <motion.svg
            viewBox="0 0 600 600"
            className="absolute -right-32 top-1/2 h-[130%] w-auto -translate-y-1/2 opacity-[0.14] md:-right-10"
            initial={reduced ? false : { opacity: 0, rotate: -8 }}
            animate={{ opacity: 0.14, rotate: 0 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          >
            {[210, 170, 130, 92].map((r, i) => (
              <circle
                key={r}
                cx="300"
                cy="300"
                r={r}
                fill="none"
                stroke={i % 2 ? '#4BA3E3' : '#0060A8'}
                strokeWidth={i === 0 ? 30 : 22}
                strokeLinecap="round"
                strokeDasharray={`${r * 3.4} ${r * 6.283}`}
                transform={`rotate(${-38 + i * 9} 300 300)`}
              />
            ))}
          </motion.svg>
          <div
            className="absolute inset-0"
            style={{ background: 'var(--scrim-hero)' }}
          />
        </div>

        <div className="container-page relative">
          <div className="grid items-center gap-12 py-16 md:py-24 lg:grid-cols-12 lg:gap-8 lg:py-28">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="text-micro font-semibold uppercase tracking-[0.18em] text-amber-500">
                  {COMPANY.positioning}
                </p>
              </Reveal>

              <Reveal delay={0.05}>
                <h1
                  className="mt-6 text-white"
                  style={{
                    fontSize: 'clamp(2.25rem, 1.2rem + 4.4vw, 4.25rem)',
                    lineHeight: 1.05,
                    letterSpacing: '-0.02em',
                  }}
                >
                  Heavy industry needs{' '}
                  <span className="text-brand-400">equipment that shows up</span> and people who
                  know what to do with it.
                </h1>
              </Reveal>

              <Reveal delay={0.1}>
                <p className="mt-7 max-w-2xl text-lead text-surface-200">
                  Phatsema is a multi-disciplinary industrial contractor operating from Brits,
                  North West. Ten service lines include plant hire, crushing and screening, machine
                  rebuilding, steel fabrication and haulage for mining, construction and
                  industrial clients across Southern Africa.
                </p>
              </Reveal>

              <Reveal delay={0.15}>
                <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Button to="/quote" size="lg">
                    Request a Quote
                    <ArrowRight className="h-5 w-5" aria-hidden="true" />
                  </Button>
                  <Button href={COMPANY.phoneHref} variant="onDark" size="lg">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                    {COMPANY.phone}
                  </Button>
                </div>
              </Reveal>

              <Reveal delay={0.2}>
                <ul className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-small text-surface-200/75">
                  <li className="inline-flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-brand-400" aria-hidden="true" />
                    Level 1 B-BBEE
                  </li>
                  <li>100% black-owned</li>
                  <li>Operating since {COMPANY.founded}</li>
                  <li>{COUNTRIES.length} countries</li>
                </ul>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={0.25}>
                <SiteImage
                  ratio="aspect-[4/3]"
                  src="/images/generated/phatsema-hero.webp"
                  alt="Site supervisor overseeing a blue hydraulic excavator at an open-pit mine"
                  eager
                />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- *
       * 2. CREDENTIAL STRIP
       * ---------------------------------------------------------- */}
      <Section className="bg-surface-50" grid>
        <RevealGroup className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((s) => (
            <RevealItem key={s.label}>
              <Stat {...s} />
            </RevealItem>
          ))}
        </RevealGroup>
        <Reveal>
          <p className="mt-10 max-w-prose text-small text-steel-500">
            Figures marked <span className="font-semibold text-amber-700">to verify</span> are
            carried over from the previous site and have not yet been substantiated. Per the design
            specification, unverified claims are surfaced rather than presented as fact.
          </p>
        </Reveal>
      </Section>

      {/* ---------------------------------------------------------- *
       * 3. SERVICES GRID
       * ---------------------------------------------------------- */}
      <Section>
        <SectionHeading
          eyebrow="What we do"
          title="Ten service lines under one contractor"
          lead="Most suppliers do one or two of these. Running them together means fewer interfaces, one accountable party, and equipment that moves between your sites without a third-party handover."
        />

        <RevealGroup className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <RevealItem key={s.slug}>
              <Link
                to={`/services/${s.slug}`}
                className="group flex h-full flex-col rounded-lg border border-surface-200 bg-white p-7 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-brand-400 hover:shadow-md"
              >
                <h3 className="text-h4 font-semibold text-ink-900 transition-colors group-hover:text-brand-700">
                  {s.name}
                </h3>
                <p className="mt-3 flex-1 text-steel-600">{s.short}</p>
                <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-surface-200 pt-5">
                  {s.glance.slice(0, 2).map((g) => (
                    <li key={g.label} className="text-micro">
                      <span className="text-steel-500">{g.label}: </span>
                      <span className="font-mono font-medium text-ink-800">{g.value}</span>
                    </li>
                  ))}
                </ul>
                <span className="mt-5 inline-flex items-center gap-1.5 font-semibold text-brand-700 transition-colors group-hover:text-amber-700">
                  View capability
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* ---------------------------------------------------------- *
       * 4. PROOF BAND: projects
       * ---------------------------------------------------------- */}
      <Section dark grid>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            dark
            eyebrow="Evidence"
            title="Work we can point to"
            lead="Case studies with client, sector, location and measurable outcome. This is what procurement asks for first, and what the previous site had none of."
          />
          <Button to="/projects" variant="onDark" className="shrink-0">
            All projects
          </Button>
        </div>

        <RevealGroup className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            {
              label: 'Mining: contract support',
              src: '/images/generated/crushing-screening.webp',
              alt: 'Mobile crushing and screening plant processing aggregate in a quarry',
            },
            {
              label: 'Civils: bulk earthworks',
              src: '/images/generated/plant-hire-earthworks.webp',
              alt: 'Blue excavator and loader carrying out bulk earthworks',
            },
            {
              label: 'Industrial: plant rebuild',
              src: '/images/generated/machine-rebuild.webp',
              alt: 'Technicians rebuilding a large wheel loader in a workshop',
            },
          ].map((project) => (
            <RevealItem key={project.label}>
              <div className="rounded-lg border border-white/10 bg-white/[0.03] p-6">
                <SiteImage
                  ratio="aspect-[16/10]"
                  src={project.src}
                  alt={project.alt}
                />
                <p className="mt-5 text-micro font-semibold uppercase tracking-[0.12em] text-brand-300">
                  {project.label}
                </p>
                <p className="mt-2 text-surface-200/70">
                  Client, location, scope and outcome metric to be supplied. Minimum six case
                  studies with written client permission before launch.
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* ---------------------------------------------------------- *
       * 5. INDUSTRIES
       * ---------------------------------------------------------- */}
      <Section className="bg-surface-50">
        <SectionHeading
          eyebrow="Who we work with"
          title="Sectors we operate in"
        />
        <RevealGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.map((ind) => (
            <RevealItem key={ind.name}>
              <div className="h-full rounded-lg border-l-2 border-brand-600 bg-white p-6">
                <h3 className="text-h4 font-semibold">{ind.name}</h3>
                <p className="mt-2.5 text-small text-steel-600">{ind.body}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* ---------------------------------------------------------- *
       * 6. SAFETY
       * ---------------------------------------------------------- */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Safety"
              title="Safety is a procurement gate, not a value statement"
              lead="Mining clients cannot appoint a contractor without a safety record, a SHEQ position and a safety file. The previous site published none of these, which is a disqualifying gap."
            />
            <p className="mt-6 max-w-prose text-steel-600">
              This section is built to hold real data: incident statistics with the period they
              cover, SHEQ certification with issuing body and expiry, and a downloadable safety
              file. Until Phatsema supplies them, it stays marked rather than filled.
            </p>
            <div className="mt-8">
              <Button to="/procurement" variant="tertiary">
                <Download className="h-5 w-5" aria-hidden="true" />
                Procurement pack
              </Button>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <EvidenceSlot ratio="aspect-square" label="LTIFR / DIFR" note="Statistic and reporting period" />
              <EvidenceSlot ratio="aspect-square" label="SHEQ certification" note="Issuing body and expiry date" />
              <EvidenceSlot ratio="aspect-square" label="Safety file" note="Downloadable PDF" />
              <EvidenceSlot ratio="aspect-square" label="B-BBEE certificate" note="Agency and validity period" />
            </div>
          </div>
        </div>
      </Section>

      {/* ---------------------------------------------------------- *
       * 7. FOOTPRINT
       * ---------------------------------------------------------- */}
      <Section dark grid>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              dark
              eyebrow="Where we operate"
              title="Brits, and across the region"
              lead="Headquartered at 7 Prins Street, Brits, with stated operations in four neighbouring countries."
            />
            <p className="mt-6 text-small text-surface-200/70">
              Cross-border capability is a genuine differentiator for regional contracts. Project
              or entity evidence for each country to be confirmed before publication.
            </p>
          </div>
          <div className="lg:col-span-7">
            <RevealGroup className="grid gap-3 sm:grid-cols-2">
              {COUNTRIES.map((c, i) => (
                <RevealItem key={c}>
                  <div className="flex items-center justify-between rounded-md border border-white/10 bg-white/[0.03] px-5 py-4">
                    <span className="font-display font-semibold text-white">{c}</span>
                    <span className="font-mono text-micro text-brand-300">
                      {i === 0 ? 'HQ: Brits' : 'To confirm'}
                    </span>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </Section>

      {/* ---------------------------------------------------------- *
       * 8. FINAL CTA
       * ---------------------------------------------------------- */}
      <Section className="bg-surface-50">
        <div className="rounded-lg border border-surface-200 bg-white p-8 md:p-14">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2
                className="text-ink-900"
                style={{ fontSize: 'clamp(1.75rem, 1.1rem + 2.2vw, 2.5rem)', lineHeight: 1.15 }}
              >
                Tell us what you need on site.
              </h2>
              <p className="mt-5 max-w-prose text-lead text-steel-600">
                Four short steps cover service, location and dates, scope, and your details. Or call
                and speak to someone directly. Whichever is faster for you.
              </p>
            </div>
            <div className="flex flex-col gap-3 lg:col-span-5">
              <Button to="/quote" size="lg">
                Request a Quote
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Button>
              <Button href={COMPANY.phoneHref} variant="secondary" size="lg">
                <Phone className="h-5 w-5" aria-hidden="true" />
                {COMPANY.phone}
              </Button>
              <Button href={COMPANY.whatsapp} variant="tertiary" size="lg">
                WhatsApp us
              </Button>
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}
