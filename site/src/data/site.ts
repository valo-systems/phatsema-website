/**
 * Single source of truth for site content.
 *
 * Everything here is either (a) taken verbatim from the existing
 * phatsema.com site, or (b) clearly marked as requiring verification.
 * No client, certification, project or statistic has been invented.
 */

export const COMPANY = {
  name: 'Phatsema Projects & Supplies',
  short: 'Phatsema',
  positioning: 'Engineering Africa’s Future, One Project at a Time.',
  founded: 2007,
  // Existing site publishes 012 023 1470 as the switchboard.
  phone: '012 023 1470',
  phoneHref: 'tel:+27120231470',
  email: 'info@phatsema.co.za',
  // WhatsApp: existing site lists Lebo on +27 82 813 3562.
  whatsapp: 'https://wa.me/27828133562',
  mapsHref: 'https://maps.app.goo.gl/aNDHyabDFnQ3na4L7',
  mapEmbedHref: 'https://www.google.com/maps?q=-25.6432692,27.7959026&z=17&output=embed',
  address: {
    street: '7 Prins Street',
    area: 'Brits',
    city: 'Brits',
    province: 'North West',
    postalCode: '0250',
    plusCode: '9Q4W+M9 Brits',
    country: 'South Africa',
  },
} as const

export type Service = {
  slug: string
  name: string
  short: string
  summary: string
  glance: { label: string; value: string }[]
  capabilities: { title: string; body: string }[]
  specs?: { caption: string; columns: string[]; rows: string[][] }
}

export const SERVICE_IMAGES: Record<string, { src: string; alt: string }> = {
  'plant-hire': {
    src: '/images/generated/plant-hire-earthworks.webp',
    alt: 'Blue excavator and loader carrying out bulk earthworks on a South African civil site',
  },
  'material-handling': {
    src: '/images/generated/material-handling.webp',
    alt: 'Telehandler lifting industrial materials under the direction of a site spotter',
  },
  'loading-haulage': {
    src: '/images/generated/plant-hire-earthworks.webp',
    alt: 'Heavy plant loading material during a coordinated earthworks operation',
  },
  'lowbed-transport': {
    src: '/images/generated/lowbed-haulage.webp',
    alt: 'Lowbed truck transporting a secured excavator on a South African industrial route',
  },
  'crushing-screening': {
    src: '/images/generated/crushing-screening.webp',
    alt: 'Mobile crushing and screening equipment processing aggregate in a quarry',
  },
  'machine-rebuilding': {
    src: '/images/generated/machine-rebuild.webp',
    alt: 'Technicians rebuilding a large wheel loader in a heavy-equipment workshop',
  },
  'steel-fabrication': {
    src: '/images/generated/steel-fabrication.webp',
    alt: 'Artisans welding and measuring a structural steel assembly in a fabrication workshop',
  },
  'projects-supplies': {
    src: '/images/generated/steel-fabrication.webp',
    alt: 'Locally fabricated structural steel equipment taking shape in a workshop',
  },
  mining: {
    src: '/images/generated/phatsema-hero.webp',
    alt: 'Site supervisor overseeing a blue hydraulic excavator at an open-pit mine',
  },
  'engineering-4ir': {
    src: '/images/generated/engineering-4ir.webp',
    alt: 'Industrial automation engineer commissioning a sensor system with a rugged tablet',
  },
}

/**
 * Ten service lines: the nine from the existing site plus Mining,
 * consolidated in from the retired phatsemamining.co.za per the
 * decision recorded in the design specification (§4).
 *
 * Copy is tightened from the existing site. Specification tables are
 * populated ONLY where the existing site published real figures:
 * Steel Services is the one page that did.
 */
export const SERVICES: Service[] = [
  {
    slug: 'plant-hire',
    name: 'Plant Hire',
    short: 'Earthmoving and heavy machinery for hire, with or without operators.',
    summary:
      'Heavy-duty machinery for mining, civil construction and industrial sites. Available for long-term infrastructure programmes or short-notice breakdown cover, and maintained to manufacturer service intervals.',
    glance: [
      { label: 'Hire terms', value: 'Short & long term' },
      { label: 'Operators', value: 'Available on request' },
      { label: 'Base', value: 'Brits, North West' },
      { label: 'Support', value: 'On-site maintenance' },
    ],
    capabilities: [
      { title: 'Earthmoving fleet', body: 'Excavators, loaders, dozers and graders for bulk earthworks and site preparation.' },
      { title: 'Material handling', body: 'Forklifts and telehandlers for yard, warehouse and site logistics.' },
      { title: 'On-site support', body: 'Field service and preventative maintenance to keep hired plant productive.' },
      { title: 'Flexible terms', body: 'Daily, monthly and project-duration hire, with or without operators.' },
    ],
  },
  {
    slug: 'material-handling',
    name: 'Material Handling',
    short: 'Forklifts, telehandlers and site logistics equipment.',
    summary:
      'Equipment and support for moving material efficiently and safely around yards, warehouses and active sites.',
    glance: [
      { label: 'Equipment', value: 'Forklifts, telehandlers' },
      { label: 'Hire terms', value: 'Flexible' },
      { label: 'Operators', value: 'Certified, on request' },
      { label: 'Base', value: 'Brits, North West' },
    ],
    capabilities: [
      { title: 'Yard and warehouse', body: 'Counterbalance and reach equipment matched to load and aisle constraints.' },
      { title: 'Rough terrain', body: 'Telehandlers for uneven site conditions and elevated placement.' },
      { title: 'Operator supply', body: 'Certified operators supplied with the machine where required.' },
      { title: 'Maintenance', body: 'Servicing and repair to keep handling equipment available.' },
    ],
  },
  {
    slug: 'loading-haulage',
    name: 'Loading & Haulage',
    short: 'Optimised haul cycles through payload, routing and fleet coordination.',
    summary:
      'Loading and hauling are primary functions in mining. Under- and overloading, excessive wait times and slow cycle times all degrade production and profit. We address the whole cycle, not just the machine.',
    glance: [
      { label: 'Focus', value: 'Full haul cycle' },
      { label: 'Monitoring', value: 'Payload metrics' },
      { label: 'Planning', value: 'Haul route optimisation' },
      { label: 'Compliance', value: 'Mine plan aligned' },
    ],
    capabilities: [
      { title: 'Payload monitoring', body: 'Proper payload management ensures optimal truck capacity utilisation and reduces carry-back.' },
      { title: 'Cycle time reduction', body: 'Optimised haul routes and fleet management remove queueing and idle inefficiency.' },
      { title: 'Truck and shovel matching', body: 'Correctly matched loading and hauling units minimise wait time at both ends.' },
      { title: 'Operating cost control', body: 'Reduced fuel burn and lower wear-and-tear across the fleet.' },
    ],
  },
  {
    slug: 'lowbed-transport',
    name: 'Lowbed & Abnormal Load',
    short: 'Specialised trailers for plant machinery and abnormal loads.',
    summary:
      'Moving heavy, oversized equipment safely and legally with route planning, load securing and specialised trailers, locally and across borders.',
    glance: [
      { label: 'Coverage', value: 'Local & cross-border' },
      { label: 'Dispatch', value: '24/7 coordination' },
      { label: 'Compliance', value: 'Abnormal load permits' },
      { label: 'Insurance', value: 'Insured in transit' },
    ],
    capabilities: [
      { title: 'Specialised trailers', body: 'Lowbed configurations matched to plant dimensions and axle loading.' },
      { title: 'Route planning', body: 'Permit-compliant routing, escort coordination and clearance verification.' },
      { title: 'Load securing', body: 'Rigging and securing to transport safety standards.' },
      { title: 'Cross-border', body: 'Documentation and coordination for regional movements.' },
    ],
  },
  {
    slug: 'crushing-screening',
    name: 'Crushing & Screening',
    short: 'Mobile and fixed plants for bulk material processing.',
    summary:
      'Tailored crushing and screening for construction, civil engineering and mining, reducing, separating and grading bulk material on site to specification.',
    glance: [
      { label: 'Plant types', value: 'Mobile & fixed' },
      { label: 'Setup', value: 'Site analysis included' },
      { label: 'Output', value: 'Custom blend specs' },
      { label: 'Deployment', value: 'Remote-capable' },
    ],
    capabilities: [
      { title: 'Site analysis and setup', body: 'Assessment of material, throughput target and site constraints before plant selection.' },
      { title: 'Aggregate processing', body: 'Crushers and screens configured for the required grades and volumes.' },
      { title: 'Custom grading', body: 'Blend specifications matched to the client’s material requirement.' },
      { title: 'Portable deployment', body: 'Mobile units for remote or high-volume locations, reducing haulage cost.' },
    ],
  },
  {
    slug: 'machine-rebuilding',
    name: 'Machine Rebuilding',
    short: 'Component and full-machine rebuilds to OEM specification.',
    summary:
      'Heavy equipment does not always need replacing. A properly executed rebuild restores machine capability at a fraction of replacement cost and lead time.',
    glance: [
      { label: 'Standard', value: 'OEM specification' },
      { label: 'Scope', value: 'Component & full rebuild' },
      { label: 'Lead time', value: 'Shorter than new supply' },
      { label: 'Diagnostics', value: 'Full pre-strip assessment' },
    ],
    capabilities: [
      { title: 'Full diagnostics', body: 'Pre-strip assessment establishes true condition and scope before quoting.' },
      { title: 'Component restoration', body: 'Rebuild to original manufacturer tolerances and specification.' },
      { title: 'Cost-effective alternative', body: 'Materially lower capital outlay than equivalent new machinery.' },
      { title: 'Reliability and uptime', body: 'Restored availability and reduced unplanned downtime.' },
    ],
  },
  {
    slug: 'steel-fabrication',
    name: 'Steel Services & Fabrication',
    short: 'Precision cutting, forming and fabrication.',
    summary:
      'A fully equipped fabrication division delivering precision cutting, shaping and assembly for small components through to large structures, staffed by qualified artisans.',
    glance: [
      { label: 'Laser bed', value: '4m × 2m' },
      { label: 'Profile bed', value: '10m × 2m' },
      { label: 'Plasma bed', value: '10m × 2m' },
      { label: 'Press length', value: '5m' },
    ],
    capabilities: [
      { title: 'Laser cutting', body: 'Clean, accurate cutting to tight tolerances on sheet and plate.' },
      { title: 'Plasma & profile cutting', body: 'High-throughput cutting of heavy plate for structural components.' },
      { title: 'Bending & rolling', body: 'Press braking for accurate, repeatable bends; plate rolling for curved sections.' },
      { title: 'Fabrication & assembly', body: 'Assembly of complex structures, frames, chutes and site components.' },
    ],
    // These figures are published on the existing phatsema.com Steel
    // Services page: the only page that publishes real capacity data.
    specs: {
      caption: 'Steel division machinery and capacity',
      columns: ['Machine', 'Capacity / bed size', 'Typical application'],
      rows: [
        ['Laser cutter', '4 000 × 2 000 mm', 'Sheet and plate, tight tolerance'],
        ['Profile cutter', '10 000 × 2 000 mm', 'Long structural sections'],
        ['Plasma cutter', '10 000 × 2 000 mm', 'Heavy plate, structural components'],
        ['Bending press', '5 000 mm', 'Box sections, trays, supports'],
        ['Plate rollers', 'Heavy-duty', 'Curved sections, cylinders'],
        ['Bevelling machine', 'Not stated', 'Weld preparation'],
      ],
    },
  },
  {
    slug: 'projects-supplies',
    name: 'Projects & Supplies',
    short: 'Manufactured and repaired equipment for site productivity.',
    summary:
      'Manufacturing and supply of the equipment that keeps sites productive, built locally to withstand harsh industrial environments.',
    glance: [
      { label: 'Manufacture', value: 'Local' },
      { label: 'Lead times', value: 'Short' },
      { label: 'Repairs', value: 'Yellow plant buckets' },
      { label: 'Compliance', value: 'Engineering standards' },
    ],
    capabilities: [
      { title: 'Skip bins & chutes', body: 'Custom-built for material management, waste handling and loading efficiency.' },
      { title: 'Commercial & truck trailers', body: 'Heavy-duty trailers built for durability, safety and reliable logistics.' },
      { title: 'Yellow plant bucket repairs', body: 'Restoration and welding for loader and excavator buckets, extending equipment life.' },
      { title: 'HDPE pipe welding & supply', body: 'Strong, flexible pipe systems for water transport, slurry and industrial piping.' },
    ],
  },
  {
    slug: 'mining',
    name: 'Mining Services',
    short: 'Dust suppression, load and haul, and yellow machinery rental.',
    summary:
      'Contract mining support covering dust suppression, load and haul solutions, yellow machinery rental and prevention of spontaneous combustion.',
    glance: [
      { label: 'Dust control', value: 'Suppression programmes' },
      { label: 'Load & haul', value: 'Fleet and operators' },
      { label: 'Machinery', value: 'Yellow plant rental' },
      { label: 'Contract terms', value: 'From 12 months' },
    ],
    capabilities: [
      { title: 'Dust suppression', body: 'Suppression across haul roads, stockpiles and tips to manage airborne particulate.' },
      { title: 'Load and haul', body: 'Integrated loading and hauling with operators and supervision.' },
      { title: 'Yellow machinery rental', body: 'Excavators, backhoe loaders, dozers, skid-steers and trenchers.' },
      { title: 'Spontaneous combustion control', body: 'Preventative measures on stockpiles and coal handling.' },
    ],
  },
  {
    slug: 'engineering-4ir',
    name: 'Engineering for 4IR',
    short: 'Automation, monitoring and predictive maintenance.',
    summary:
      'Digital tooling and automation applied to industrial operations to reduce manual error, improve uptime and make machine condition visible.',
    glance: [
      { label: 'Automation', value: 'PLC-based' },
      { label: 'Monitoring', value: 'Sensor / IoT' },
      { label: 'Maintenance', value: 'Predictive' },
      { label: 'Reporting', value: 'Digital dashboards' },
    ],
    capabilities: [
      { title: 'Automation systems', body: 'Programmable logic controllers to reduce manual tasks and improve consistency.' },
      { title: 'Condition monitoring', body: 'Sensor-based monitoring of machine and process condition in real time.' },
      { title: 'Predictive maintenance', body: 'Analytics-led forecasting to intervene before failure.' },
      { title: 'Digital dashboards', body: 'Visual reporting for operational decisions and compliance tracking.' },
    ],
  },
]

export const INDUSTRIES = [
  { name: 'Mining', body: 'Contract support, plant, haulage and dust control for operating mines.' },
  { name: 'Construction & Civils', body: 'Earthmoving, material processing and site equipment for civil works.' },
  { name: 'Infrastructure', body: 'Plant, haulage and fabrication for infrastructure programmes.' },
  { name: 'Industrial & Manufacturing', body: 'Fabrication, rebuilds and material handling for industrial plants.' },
]

/**
 * Figures carried over from the existing site's About page counters.
 * The audit found none of them substantiated, and "18 years" contradicts
 * the stated 2007 founding date (19 years as at 2026).
 * They are rendered here with an explicit "to verify" marker so the
 * placeholder is visible rather than silently presented as fact.
 */
export const STATS = [
  { value: '2007', label: 'Founded', qualifier: 'Nineteen years in heavy industry', unverified: false },
  { value: 'Level 1', label: 'B-BBEE', qualifier: 'Certificate and verifying agency to be published', unverified: true },
  { value: '598', label: 'Projects completed', qualifier: 'Carried over from the previous site', unverified: true },
  { value: '100+', label: 'Employees', qualifier: 'Carried over from the previous site', unverified: true },
]

export const COUNTRIES = ['South Africa', 'Zambia', 'Zimbabwe', 'Mozambique', 'Namibia']
