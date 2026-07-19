import { Link } from 'react-router-dom'
import { ArrowRight, Phone } from 'lucide-react'
import { Button, EvidenceSlot, Section, SectionHeading, SiteImage } from '../components/ui'
import { Reveal, RevealGroup, RevealItem } from '../lib/motion'
import { COMPANY, SERVICES } from '../data/site'

/** Shared page shell for routes built to structure, pending content. */
function PageShell({
  eyebrow, title, lead, children,
}: {
  eyebrow: string; title: string; lead: string; children?: React.ReactNode
}) {
  return (
    <>
      <section className="relative overflow-hidden bg-ink-950 pt-20 lg:pt-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid opacity-60" />
        <div className="container-page relative py-16 lg:py-24">
          <Reveal>
            <p className="text-micro font-semibold uppercase tracking-[0.16em] text-amber-500">{eyebrow}</p>
            <h1 className="mt-5 max-w-4xl text-white" style={{ fontSize: 'clamp(2rem,1.2rem+3.4vw,3.5rem)', lineHeight: 1.08, letterSpacing: '-0.02em' }}>
              {title}
            </h1>
            <p className="mt-6 max-w-2xl text-lead text-surface-200">{lead}</p>
          </Reveal>
        </div>
      </section>
      {children}
      <Section dark grid>
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-white" style={{ fontSize: 'clamp(1.75rem,1.1rem+2.2vw,2.5rem)', lineHeight: 1.15 }}>
              Tell us what you need on site.
            </h2>
          </div>
          <div className="flex flex-col gap-3 lg:col-span-5">
            <Button to="/quote" size="lg">Request a Quote<ArrowRight className="h-5 w-5" aria-hidden="true" /></Button>
            <Button href={COMPANY.phoneHref} variant="onDark" size="lg"><Phone className="h-5 w-5" aria-hidden="true" />{COMPANY.phone}</Button>
          </div>
        </div>
      </Section>
    </>
  )
}

export function Services() {
  return (
    <PageShell
      eyebrow="Services"
      title="Ten service lines, one accountable contractor"
      lead="A real hub page. The previous site's Solutions menu was a dead link with no landing page, so there was nowhere to compare the offering."
    >
      <Section>
        <RevealGroup className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <RevealItem key={s.slug}>
              <Link to={`/services/${s.slug}`} className="group flex h-full flex-col rounded-lg border border-surface-200 bg-white p-7 transition-all hover:-translate-y-0.5 hover:border-brand-400 hover:shadow-md">
                <h2 className="text-h4 font-semibold group-hover:text-brand-700">{s.name}</h2>
                <p className="mt-3 flex-1 text-steel-600">{s.short}</p>
                <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-surface-200 pt-5">
                  {s.glance.slice(0, 2).map((g) => (
                    <li key={g.label} className="text-micro">
                      <span className="text-steel-500">{g.label}: </span>
                      <span className="font-mono font-medium text-ink-800">{g.value}</span>
                    </li>
                  ))}
                </ul>
                <span className="mt-5 inline-flex items-center gap-1.5 font-semibold text-brand-700">
                  View capability<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>
    </PageShell>
  )
}

export function Equipment() {
  const categories = [
    { name: 'Excavators', src: '/images/generated/phatsema-hero.webp', alt: 'Large blue excavator working in an open-pit mine' },
    { name: 'Loaders', src: '/images/generated/plant-hire-earthworks.webp', alt: 'Wheel loader operating on a civil earthworks project' },
    { name: 'Dozers', src: '/images/generated/plant-hire-earthworks.webp', alt: 'Heavy earthmoving plant on a South African construction site' },
    { name: 'Graders', src: '/images/generated/plant-hire-earthworks.webp', alt: 'Bulk earthworks equipment preparing an infrastructure corridor' },
    { name: 'Forklifts', src: '/images/generated/material-handling.webp', alt: 'Material handling equipment lifting industrial supplies in a yard' },
    { name: 'Telehandlers', src: '/images/generated/material-handling.webp', alt: 'Blue rough-terrain telehandler carrying a palletised load' },
    { name: 'Tippers', src: '/images/generated/crushing-screening.webp', alt: 'Aggregate processing operation at a South African quarry' },
    { name: 'Lowbed trailers', src: '/images/generated/lowbed-haulage.webp', alt: 'Lowbed trailer transporting a secured excavator' },
  ]
  return (
    <PageShell
      eyebrow="Equipment"
      title="Fleet catalogue"
      lead="Filterable by category, capacity and availability, with a specification table and enquiry on every machine. This is the clearest competitive gap identified in the audit. Established competitors publish per-model data sheets; the previous site published none."
    >
      <Section>
        <SectionHeading eyebrow="Structure" title="Built and waiting on fleet data" lead="The catalogue is the critical-path content dependency. Each machine needs manufacturer, model, capacity, applications and a photograph." />
        <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <RevealItem key={category.name}>
              <div className="rounded-lg border border-surface-200 bg-white p-5">
                <SiteImage ratio="aspect-[4/3]" src={category.src} alt={category.alt} />
                <h2 className="mt-4 text-h4 font-semibold">{category.name}</h2>
                <p className="mt-1 text-small text-steel-500">Fleet specifications to be supplied</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>
    </PageShell>
  )
}

export function Projects() {
  const projects = [
    { src: '/images/generated/crushing-screening.webp', alt: 'Crushing and screening operation in a South African quarry', label: 'Mining support' },
    { src: '/images/generated/plant-hire-earthworks.webp', alt: 'Excavator and loader carrying out bulk earthworks', label: 'Bulk earthworks' },
    { src: '/images/generated/machine-rebuild.webp', alt: 'Heavy wheel loader undergoing a professional rebuild', label: 'Plant rebuild' },
    { src: '/images/generated/steel-fabrication.webp', alt: 'Structural steel fabrication in a working industrial shop', label: 'Steel fabrication' },
    { src: '/images/generated/lowbed-haulage.webp', alt: 'Lowbed truck transporting heavy plant', label: 'Abnormal load' },
    { src: '/images/generated/engineering-4ir.webp', alt: 'Engineer commissioning industrial automation equipment', label: 'Automation' },
  ]
  return (
    <PageShell
      eyebrow="Projects"
      title="Case studies"
      lead="Client, sector, location, challenge, approach and measurable outcome. Minimum six with written client permission before launch."
    >
      <Section>
        <RevealGroup className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <RevealItem key={project.label}>
              <div className="rounded-lg border border-surface-200 bg-white p-5">
                <SiteImage ratio="aspect-[16/10]" src={project.src} alt={project.alt} />
                <h2 className="mt-4 text-h4 font-semibold">{project.label}</h2>
                <p className="mt-1 text-small text-steel-500">Case-study facts and client permission required</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>
    </PageShell>
  )
}

export function About() {
  return (
    <PageShell
      eyebrow="About"
      title={`Founded in ${COMPANY.founded}. Built on plant, steel and people.`}
      lead="Phatsema began as a labour hire company and grew into a multi-disciplinary industrial contractor. That evolution is the most compelling thing about the business, and the previous site told it in one sentence."
    >
      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="Our story" title="From labour hire to ten service lines" />
            <div className="mt-8 max-w-prose space-y-5 text-steel-600">
              <p>
                Phatsema Projects &amp; Supplies is a Level 1 B-BBEE, 100% black-owned business
                headquartered in Brits, North West. Since {COMPANY.founded} it has grown from
                labour hire into plant hire, material handling, engineering, crushing and
                screening, steel fabrication and haulage.
              </p>
              <p>
                A milestone timeline belongs here, covering the founding, each service-line launch,
                cross-border expansion and major contracts, with dates Phatsema confirms.
              </p>
            </div>
          </div>
          <div className="lg:col-span-5">
            <SiteImage
              ratio="aspect-[4/3]"
              src="/images/generated/facility-team.webp"
              alt="Industrial operations team walking through a fabrication and heavy-equipment facility"
            />
          </div>
        </div>
      </Section>
      <Section className="bg-surface-50">
        <SectionHeading eyebrow="Leadership" title="Who runs the business" lead="One executive was shown on the previous site, with a statement written for the mining company. Clients want to know who runs operations, engineering and safety." />
        <RevealGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {['Chief Executive', 'Operations', 'Engineering', 'SHEQ'].map((r) => (
            <RevealItem key={r}>
              <div className="rounded-lg border border-surface-200 bg-white p-5">
                <EvidenceSlot ratio="aspect-[3/4]" label={r} note="Name, bio, portrait" />
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>
    </PageShell>
  )
}

export function Procurement() {
  const docs = ['Company registration', 'B-BBEE certificate', 'Tax clearance', 'Insurance certificates', 'SHEQ documentation', 'Safety file', 'Company profile', 'Banking details (on request)']
  return (
    <PageShell
      eyebrow="Procurement"
      title="Vendor information"
      lead="Everything a procurement department needs to onboard Phatsema as a supplier, in one place. The audit found this impossible to do from the previous site, arguably its single largest commercial gap."
    >
      <Section>
        <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {docs.map((d) => (
            <RevealItem key={d}>
              <div className="flex h-full flex-col justify-between rounded-lg border border-surface-200 bg-white p-6">
                <h2 className="font-display text-h4 font-semibold text-ink-900">{d}</h2>
                <p className="mt-3 text-small text-steel-500">Document to be supplied by Phatsema</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>
    </PageShell>
  )
}

export function Careers() {
  return (
    <PageShell
      eyebrow="Careers"
      title="Build your future with a team that keeps industry moving"
      lead="Live vacancies only, with structured applications, CV upload and automatic expiry. The previous site's sole listing had closed five days before the audit and applications were email-only."
    >
      <Section>
        <SectionHeading eyebrow="Open positions" title="No live vacancies at present" lead="When no role is open, the page offers a talent-pool registration rather than an expired listing." />
        <Reveal>
          <div className="mt-10 max-w-2xl rounded-lg border border-surface-200 bg-white p-8">
            <h3 className="text-h4 font-semibold">Register your interest</h3>
            <p className="mt-3 text-steel-600">
              Artisans, operators, maintenance planners and administrators. Preference is given to
              candidates from the local community and surrounding areas.
            </p>
            <div className="mt-7">
              <Button to="/contact">Submit your CV<ArrowRight className="h-5 w-5" aria-hidden="true" /></Button>
            </div>
          </div>
        </Reveal>
      </Section>
    </PageShell>
  )
}

export function Community() {
  const initiatives = [
    { t: '16 June Youth Day School Shoes Drive', d: 'June 2026', p: 'OG Molefe Foundation · Oratile Africa Foundation · Element Golf Academy' },
    { t: 'Chief Logistics Charity Golf Day', d: '8 May 2026', p: 'SANDF, Thaba Tshwane' },
    { t: 'Educational excursion for Seroopata Primary', d: '6 November 2025', p: 'Koplasing Petting Farm' },
    { t: "Vipers 7's Rugby sponsorship", d: '8 November 2025', p: "Harlequins 7's Tournament" },
    { t: 'Networking Golf Day', d: 'November 2025', p: 'In partnership with Liberty' },
  ]
  return (
    <PageShell
      eyebrow="Community"
      title="Corporate social investment"
      lead="Dated, specific, partner-named initiatives are the most authentic content on the previous site. They are restructured and quantified here, not rewritten."
    >
      <Section>
        <SectionHeading eyebrow="Initiatives" title="What we have supported" lead="Impact metrics such as beneficiary numbers, spend or in-kind value turn these stories into evidence a client's social-performance team can use." />
        <RevealGroup className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {initiatives.map((i) => (
            <RevealItem key={i.t}>
              <article className="flex h-full flex-col rounded-lg border border-surface-200 bg-white p-6">
                <p className="font-mono text-micro text-brand-700">{i.d}</p>
                <h3 className="mt-2 text-h4 font-semibold leading-snug">{i.t}</h3>
                <p className="mt-3 flex-1 text-small text-steel-600">{i.p}</p>
                <p className="mt-5 border-t border-surface-200 pt-4 text-micro text-amber-700">
                  Impact metric to be supplied
                </p>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>
    </PageShell>
  )
}

export function Contact() {
  return (
    <PageShell
      eyebrow="Contact"
      title="Get in touch"
      lead="One switchboard number, one email and one address. All are tappable. The previous site published three different phone numbers, two email addresses (one mistyped in its link), and no clickable phone link anywhere."
    >
      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="text-h3">Head office</h2>
            <dl className="mt-8 space-y-7">
              <div>
                <dt className="text-micro font-semibold uppercase tracking-[0.12em] text-steel-500">Phone</dt>
                <dd className="mt-1.5">
                  <a href={COMPANY.phoneHref} className="font-display text-h4 font-semibold text-brand-700 hover:text-amber-700">
                    {COMPANY.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-micro font-semibold uppercase tracking-[0.12em] text-steel-500">Email</dt>
                <dd className="mt-1.5">
                  <a href={`mailto:${COMPANY.email}`} className="font-semibold text-brand-700 hover:text-amber-700">
                    {COMPANY.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-micro font-semibold uppercase tracking-[0.12em] text-steel-500">Address</dt>
                <dd className="mt-1.5">
                  <a
                    href={COMPANY.mapsHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block text-steel-600 transition-colors hover:text-brand-700"
                  >
                    <address className="not-italic">
                      {COMPANY.address.street}<br />
                      {COMPANY.address.city}, {COMPANY.address.postalCode}<br />
                      {COMPANY.address.province}, {COMPANY.address.country}<br />
                      <span className="font-mono text-small text-brand-700">{COMPANY.address.plusCode}</span>
                    </address>
                  </a>
                </dd>
              </div>
            </dl>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href={COMPANY.phoneHref}><Phone className="h-5 w-5" aria-hidden="true" />Call</Button>
              <Button href={COMPANY.whatsapp} variant="tertiary">WhatsApp</Button>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-lg border border-surface-200 bg-surface-50 shadow-sm">
              <div className="aspect-[16/10] w-full">
                <iframe
                  title="Map showing Phatsema Projects and Supplies at 7 Prins Street, Brits"
                  src={COMPANY.mapEmbedHref}
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <div className="flex flex-col gap-3 border-t border-surface-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-small text-steel-600">
                  7 Prins Street, Brits, 0250 · {COMPANY.address.plusCode}
                </p>
                <Button href={COMPANY.mapsHref} variant="tertiary" size="sm">
                  Open in Google Maps
                </Button>
              </div>
            </div>
            <div className="mt-6 rounded-lg border border-surface-200 bg-surface-50 p-6">
              <p className="font-semibold text-ink-900">Looking for a quote?</p>
              <p className="mt-1.5 text-small text-steel-600">
                The quote form captures service, location, dates and scope, so we can price without
                a discovery call first.
              </p>
              <div className="mt-5">
                <Button to="/quote">Request a Quote<ArrowRight className="h-5 w-5" aria-hidden="true" /></Button>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </PageShell>
  )
}

export function NotFound() {
  return (
    <PageShell eyebrow="404" title="That page has moved" lead="The site was restructured. Try services, equipment or contact, or search from the homepage.">
      <Section>
        <div className="flex flex-wrap gap-3">
          <Button to="/services">All services</Button>
          <Button to="/equipment" variant="tertiary">Equipment</Button>
          <Button to="/contact" variant="tertiary">Contact</Button>
        </div>
      </Section>
    </PageShell>
  )
}
