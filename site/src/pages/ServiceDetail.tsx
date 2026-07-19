import { Link, useParams, Navigate } from 'react-router-dom'
import { ArrowRight, Download, Phone } from 'lucide-react'
import { Button, EvidenceSlot, Section, SectionHeading, SiteImage, SpecTable } from '../components/ui'
import { Reveal, RevealGroup, RevealItem } from '../lib/motion'
import { COMPANY, SERVICES, SERVICE_IMAGES } from '../data/site'

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = SERVICES.find((s) => s.slug === slug)
  if (!service) return <Navigate to="/services" replace />
  const visual = SERVICE_IMAGES[service.slug]

  const related = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3)

  return (
    <>
      {/* Breadcrumb: the previous site had none anywhere. */}
      <div className="bg-ink-950 pt-20 lg:pt-24">
        <div className="container-page">
          <nav aria-label="Breadcrumb" className="py-5">
            <ol className="flex flex-wrap items-center gap-2 text-small text-surface-200/70">
              <li><Link to="/" className="hover:text-amber-500">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link to="/services" className="hover:text-amber-500">Services</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white">{service.name}</li>
            </ol>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden bg-ink-950">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid opacity-60" />
        <div className="container-page relative py-14 lg:py-20">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Reveal>
                <h1
                  className="text-white"
                  style={{ fontSize: 'clamp(2rem, 1.2rem + 3.4vw, 3.5rem)', lineHeight: 1.08, letterSpacing: '-0.02em' }}
                >
                  {service.name}
                </h1>
              </Reveal>
              <Reveal delay={0.05}>
                <p className="mt-6 max-w-2xl text-lead text-surface-200">{service.summary}</p>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <Button to={`/quote?service=${service.slug}`} size="lg">
                    Request a quote for {service.name}
                    <ArrowRight className="h-5 w-5" aria-hidden="true" />
                  </Button>
                  <Button href={COMPANY.phoneHref} variant="onDark" size="lg">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                    Call
                  </Button>
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-5">
              <Reveal delay={0.15}>
                <SiteImage
                  ratio="aspect-[4/3]"
                  src={visual.src}
                  alt={visual.alt}
                  eager
                />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* At a glance: serves both a scanning buyer and an AI extractor. */}
      <section className="border-b border-surface-200 bg-surface-50">
        <div className="container-page">
          <dl className="grid divide-y divide-surface-200 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {service.glance.map((g) => (
              <div key={g.label} className="px-0 py-6 sm:px-6 lg:first:pl-0">
                <dt className="text-micro font-semibold uppercase tracking-[0.12em] text-steel-500">
                  {g.label}
                </dt>
                <dd className="mt-1.5 font-display text-h4 font-semibold text-ink-900">{g.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Capabilities */}
      <Section>
        <SectionHeading eyebrow="Capability" title="What this service covers" />
        <RevealGroup className="mt-12 grid gap-6 md:grid-cols-2">
          {service.capabilities.map((c) => (
            <RevealItem key={c.title}>
              <div className="h-full rounded-lg border border-surface-200 bg-white p-7">
                <h3 className="text-h4 font-semibold text-ink-900">{c.title}</h3>
                <p className="mt-3 text-steel-600">{c.body}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* Specifications: the signature credibility component */}
      <Section className="bg-surface-50">
        <SectionHeading
          eyebrow="Specifications"
          title="Capacity and equipment"
          lead={
            service.specs
              ? 'Published capacities. A buyer can size their job against these figures before making contact.'
              : 'This table holds the equipment and capacity data for this service. Populating it is the single biggest credibility improvement available to Phatsema.'
          }
        />
        <Reveal>
          <div className="mt-10">
            {service.specs ? (
              <>
                <SpecTable {...service.specs} />
                <div className="mt-6">
                  <Button variant="tertiary">
                    <Download className="h-5 w-5" aria-hidden="true" />
                    Download spec sheet (PDF)
                  </Button>
                </div>
              </>
            ) : (
              <EvidenceSlot
                ratio="aspect-[16/6]"
                label="Specification table: data required"
                note="Machine, capacity, throughput or dimension data to be supplied by Phatsema."
              />
            )}
          </div>
        </Reveal>
      </Section>

      {/* Safety */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Safety & compliance" title="Standards applied to this service" />
          </div>
          <div className="lg:col-span-7">
            <EvidenceSlot ratio="aspect-[16/7]" label="Safety standards and certifications" note="Applicable standards, procedures and certification for this service line." />
          </div>
        </div>
      </Section>

      {/* Quote CTA */}
      <Section dark grid>
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-white" style={{ fontSize: 'clamp(1.75rem, 1.1rem + 2.2vw, 2.5rem)', lineHeight: 1.15 }}>
              Need {service.name.toLowerCase()}?
            </h2>
            <p className="mt-5 max-w-prose text-lead text-surface-200">
              The quote form arrives pre-filled with this service, so you only answer what is
              specific to your job.
            </p>
          </div>
          <div className="flex flex-col gap-3 lg:col-span-5">
            <Button to={`/quote?service=${service.slug}`} size="lg">
              Request a Quote
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Button>
            <Button href={COMPANY.whatsapp} variant="onDark" size="lg">
              WhatsApp us
            </Button>
          </div>
        </div>
      </Section>

      {/* Related: genuinely complementary, and never off-site. */}
      <Section className="bg-surface-50">
        <SectionHeading eyebrow="Related" title="Services that work alongside this" />
        <RevealGroup className="mt-12 grid gap-6 md:grid-cols-3">
          {related.map((r) => (
            <RevealItem key={r.slug}>
              <Link
                to={`/services/${r.slug}`}
                className="group flex h-full flex-col rounded-lg border border-surface-200 bg-white p-7 transition-all hover:-translate-y-0.5 hover:border-brand-400 hover:shadow-md"
              >
                <h3 className="text-h4 font-semibold group-hover:text-brand-700">{r.name}</h3>
                <p className="mt-3 flex-1 text-steel-600">{r.short}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 font-semibold text-brand-700">
                  View capability
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>
    </>
  )
}
