import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Check, MessageCircle, Phone } from 'lucide-react'
import { Button } from '../components/ui'
import { COMPANY, SERVICES } from '../data/site'

/**
 * Four-step progressive quote engine.
 *
 * The audit's central finding: nine service pages, zero working enquiry
 * paths. This is the replacement.
 *
 * Twelve fields on one screen suppress completion; the same twelve across
 * four short steps do not. Every step keeps an "I'd rather talk to
 * someone" escape hatch, because a phone call is a perfectly good
 * conversion.
 */

type Data = {
  service: string
  equipment: string
  description: string
  location: string
  startDate: string
  duration: string
  crossBorder: string
  scope: string
  volume: string
  company: string
  name: string
  email: string
  phone: string
  role: string
  source: string
}

const EMPTY: Data = {
  service: '', equipment: '', description: '', location: '', startDate: '',
  duration: '', crossBorder: '', scope: '', volume: '', company: '',
  name: '', email: '', phone: '', role: '', source: '',
}

const STEPS = ['What you need', 'Where and when', 'Scope', 'About you']

export default function Quote() {
  const [params] = useSearchParams()
  const [step, setStep] = useState(0)
  const [data, setData] = useState<Data>(EMPTY)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)
  const [reference, setReference] = useState('')
  const headingRef = useRef<HTMLHeadingElement>(null)
  const reduced = useReducedMotion()

  // Pre-fill from the service page the visitor came from.
  useEffect(() => {
    const s = params.get('service')
    if (s && SERVICES.some((x) => x.slug === s)) {
      setData((d) => ({ ...d, service: s }))
    }
  }, [params])

  // Restore any in-progress draft (guards against accidental loss).
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem('phatsema-quote')
      if (saved) setData((d) => ({ ...JSON.parse(saved), ...(d.service ? { service: d.service } : {}) }))
    } catch { /* storage unavailable: proceed without draft restore */ }
  }, [])

  useEffect(() => {
    try { sessionStorage.setItem('phatsema-quote', JSON.stringify(data)) } catch { /* noop */ }
  }, [data])

  // Move focus to the step heading so screen-reader users are told the
  // view changed. WCAG 2.4.3.
  useEffect(() => {
    if (step > 0 || submitted) headingRef.current?.focus()
  }, [step, submitted])

  const set = (k: keyof Data) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setData((d) => ({ ...d, [k]: e.target.value }))
    setErrors((x) => { const n = { ...x }; delete n[k]; return n })
  }

  function validate(s: number) {
    const e: Record<string, string> = {}
    if (s === 0 && !data.service) e.service = 'Select the service you need.'
    if (s === 1) {
      if (!data.location.trim()) e.location = 'Enter the town or province where the work is.'
      if (!data.startDate) e.startDate = 'Enter an approximate start date.'
    }
    if (s === 3) {
      if (!data.name.trim()) e.name = 'Enter your name.'
      if (!data.email.trim()) e.email = 'Enter your email address.'
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) e.email = 'Enter a valid email address, for example name@company.co.za'
      if (!data.phone.trim()) e.phone = 'Enter a contact number.'
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function next() { if (validate(step)) setStep((s) => Math.min(s + 1, STEPS.length - 1)) }
  function back() { setErrors({}); setStep((s) => Math.max(s - 1, 0)) }

  function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate(3)) return
    // Reference number so the enquiry is traceable for both parties.
    const ref = `PQ-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`
    setReference(ref)
    setSubmitted(true)
    try { sessionStorage.removeItem('phatsema-quote') } catch { /* noop */ }
  }

  if (submitted) {
    return (
      <div className="bg-surface-50 pt-20 lg:pt-24">
        <div className="container-page py-20 lg:py-28">
          <div className="mx-auto max-w-2xl rounded-lg border border-surface-200 bg-white p-8 text-center md:p-14">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-success">
              <Check className="h-7 w-7 text-white" aria-hidden="true" />
            </div>
            <h1 ref={headingRef} tabIndex={-1} className="mt-7 text-h2 outline-none" style={{ fontSize: 'clamp(1.75rem,1.2rem+2vw,2.5rem)' }}>
              Request received
            </h1>
            <p className="mt-5 text-lead text-steel-600">
              Your reference is{' '}
              <span className="font-mono font-semibold text-ink-900">{reference}</span>. Quote
              requests are answered within one business day.
            </p>
            <p className="mt-4 text-small text-steel-500">
              A confirmation has been sent to {data.email || 'your email address'}. If your job is
              urgent, call rather than wait.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Button href={COMPANY.phoneHref} size="lg">
                <Phone className="h-5 w-5" aria-hidden="true" />
                {COMPANY.phone}
              </Button>
              <Button to="/" variant="tertiary" size="lg">Back to home</Button>
            </div>
            <p className="mt-8 border-t border-surface-200 pt-6 text-micro text-steel-500">
              Demonstration build. This form does not yet transmit. Production requires backend
              routing by service line, spam protection, virus-scanned uploads and POPIA-compliant
              retention, per specification §12.2.
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-surface-50 pt-20 lg:pt-24">
      <div className="container-page py-14 lg:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="text-micro font-semibold uppercase tracking-[0.14em] text-brand-700">
            Request a quote
          </p>
          <h1 ref={headingRef} tabIndex={-1} className="mt-3 outline-none" style={{ fontSize: 'clamp(2rem,1.3rem+2.6vw,3rem)', lineHeight: 1.1 }}>
            {STEPS[step]}
          </h1>

          {/* Progress */}
          <div className="mt-8">
            <div className="flex items-center justify-between text-micro font-semibold text-steel-500">
              <span>Step {step + 1} of {STEPS.length}</span>
              <span>{Math.round(((step + 1) / STEPS.length) * 100)}%</span>
            </div>
            <div
              className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-200"
              role="progressbar"
              aria-valuenow={step + 1}
              aria-valuemin={1}
              aria-valuemax={STEPS.length}
              aria-label="Quote request progress"
            >
              <motion.div
                className="h-full rounded-full bg-amber-500"
                initial={false}
                animate={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
                transition={reduced ? { duration: 0 } : { duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
          </div>

          <form onSubmit={submit} noValidate className="mt-10 rounded-lg border border-surface-200 bg-white p-6 md:p-9">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={reduced ? false : { opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduced ? undefined : { opacity: 0, x: -12 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6"
              >
                {step === 0 && (
                  <>
                    <Field label="Service required" name="service" error={errors.service} required>
                      <select id="service" value={data.service} onChange={set('service')} className={inputCls(!!errors.service)} aria-invalid={!!errors.service} aria-describedby={errors.service ? 'service-error' : undefined}>
                        <option value="">Select a service…</option>
                        {SERVICES.map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}
                      </select>
                    </Field>
                    <Field label="Equipment type" name="equipment" hint="If you already know what you need.">
                      <input id="equipment" type="text" value={data.equipment} onChange={set('equipment')} className={inputCls(false)} placeholder="e.g. 30-tonne excavator" />
                    </Field>
                    <Field label="Brief description" name="description">
                      <textarea id="description" rows={4} value={data.description} onChange={set('description')} className={inputCls(false)} placeholder="What are you trying to get done?" />
                    </Field>
                  </>
                )}

                {step === 1 && (
                  <>
                    <Field label="Project location" name="location" error={errors.location} required hint="Town and province.">
                      <input id="location" type="text" autoComplete="address-level2" value={data.location} onChange={set('location')} className={inputCls(!!errors.location)} aria-invalid={!!errors.location} aria-describedby={errors.location ? 'location-error' : undefined} placeholder="e.g. Rustenburg, North West" />
                    </Field>
                    <div className="grid gap-6 sm:grid-cols-2">
                      <Field label="Approximate start date" name="startDate" error={errors.startDate} required>
                        <input id="startDate" type="date" value={data.startDate} onChange={set('startDate')} className={inputCls(!!errors.startDate)} aria-invalid={!!errors.startDate} aria-describedby={errors.startDate ? 'startDate-error' : undefined} />
                      </Field>
                      <Field label="Expected duration" name="duration">
                        <input id="duration" type="text" value={data.duration} onChange={set('duration')} className={inputCls(false)} placeholder="e.g. 6 weeks" />
                      </Field>
                    </div>
                    <Field label="Cross-border movement" name="crossBorder">
                      <select id="crossBorder" value={data.crossBorder} onChange={set('crossBorder')} className={inputCls(false)}>
                        <option value="">Not sure</option>
                        <option value="no">No, within South Africa</option>
                        <option value="yes">Yes, cross-border</option>
                      </select>
                    </Field>
                  </>
                )}

                {step === 2 && (
                  <>
                    <Field label="Scope detail" name="scope" hint="Load dimensions, machine hours, material type or whatever is relevant.">
                      <textarea id="scope" rows={5} value={data.scope} onChange={set('scope')} className={inputCls(false)} />
                    </Field>
                    <Field label="Estimated volume or tonnage" name="volume">
                      <input id="volume" type="text" value={data.volume} onChange={set('volume')} className={inputCls(false)} placeholder="e.g. 12 000 t" />
                    </Field>
                    <div className="rounded-md border-2 border-dashed border-surface-200 bg-surface-50 p-7 text-center">
                      <p className="font-semibold text-ink-800">Supporting documents</p>
                      <p className="mx-auto mt-1.5 max-w-sm text-small text-steel-500">
                        Drawings, scopes of work or tender documents. PDF, DWG, JPG, PNG or XLSX,
                        up to 10 MB per file.
                      </p>
                      <p className="mt-3 text-micro text-steel-400">
                        Upload requires backend storage and virus scanning. This is not wired in this build.
                      </p>
                    </div>
                  </>
                )}

                {step === 3 && (
                  <>
                    <div className="grid gap-6 sm:grid-cols-2">
                      <Field label="Company name" name="company">
                        <input id="company" type="text" autoComplete="organization" value={data.company} onChange={set('company')} className={inputCls(false)} />
                      </Field>
                      <Field label="Your role" name="role">
                        <input id="role" type="text" autoComplete="organization-title" value={data.role} onChange={set('role')} className={inputCls(false)} />
                      </Field>
                    </div>
                    <Field label="Your name" name="name" error={errors.name} required>
                      <input id="name" type="text" autoComplete="name" value={data.name} onChange={set('name')} className={inputCls(!!errors.name)} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} />
                    </Field>
                    <div className="grid gap-6 sm:grid-cols-2">
                      {/* type="email": the previous form used type="text",
                          so no validation and the wrong mobile keyboard. */}
                      <Field label="Email address" name="email" error={errors.email} required>
                        <input id="email" type="email" autoComplete="email" value={data.email} onChange={set('email')} className={inputCls(!!errors.email)} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} />
                      </Field>
                      <Field label="Contact number" name="phone" error={errors.phone} required>
                        <input id="phone" type="tel" inputMode="tel" autoComplete="tel" value={data.phone} onChange={set('phone')} className={inputCls(!!errors.phone)} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'phone-error' : undefined} />
                      </Field>
                    </div>
                    <Field label="How did you find us?" name="source">
                      <select id="source" value={data.source} onChange={set('source')} className={inputCls(false)}>
                        <option value="">Select…</option>
                        <option>Google search</option>
                        <option>Referral</option>
                        <option>Social media</option>
                        <option>Existing relationship</option>
                        <option>Other</option>
                      </select>
                    </Field>
                  </>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Error summary: announced politely, not aggressively. */}
            <div aria-live="polite" className="sr-only">
              {Object.keys(errors).length > 0 &&
                `${Object.keys(errors).length} field${Object.keys(errors).length > 1 ? 's need' : ' needs'} attention.`}
            </div>

            <div className="mt-9 flex flex-col-reverse gap-3 border-t border-surface-200 pt-7 sm:flex-row sm:items-center sm:justify-between">
              {step > 0 ? (
                <Button variant="ghost" onClick={back}>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Back
                </Button>
              ) : <span />}

              {step < STEPS.length - 1 ? (
                <Button onClick={next} size="lg">
                  Continue
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Button>
              ) : (
                <Button type="submit" size="lg">
                  Submit request
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Button>
              )}
            </div>
          </form>

          {/* Escape hatch: present on every step. */}
          <div className="mt-8 rounded-lg border border-surface-200 bg-white p-6">
            <p className="font-semibold text-ink-900">Would you rather talk to someone?</p>
            <p className="mt-1.5 text-small text-steel-600">
              A two-minute call often beats a form. Both reach the same team.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Button href={COMPANY.phoneHref} variant="secondary">
                <Phone className="h-5 w-5" aria-hidden="true" />
                {COMPANY.phone}
              </Button>
              <Button href={COMPANY.whatsapp} variant="tertiary">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* --------------------------------------------------------------- */

function inputCls(error: boolean) {
  return `w-full min-h-[48px] rounded-md border bg-white px-4 py-3 text-body text-ink-900
    placeholder:text-steel-400 transition-colors
    ${error ? 'border-danger' : 'border-steel-500 hover:border-ink-800'}`
}

function Field({
  label, name, children, error, hint, required,
}: {
  label: string; name: string; children: React.ReactNode
  error?: string; hint?: string; required?: boolean
}) {
  return (
    <div>
      {/* Persistent visible label. The previous form was placeholder-only. */}
      <label htmlFor={name} className="block font-semibold text-ink-900">
        {label}
        {required && <span className="ml-1 text-danger" aria-hidden="true">*</span>}
        {required && <span className="sr-only"> (required)</span>}
      </label>
      {hint && <p className="mt-1 text-small text-steel-500">{hint}</p>}
      <div className="mt-2">{children}</div>
      {error && (
        <p id={`${name}-error`} className="mt-2 flex items-start gap-1.5 text-small font-medium text-danger">
          {/* Non-colour indicator alongside the colour. */}
          <span aria-hidden="true">⚠</span>
          {error}
        </p>
      )}
    </div>
  )
}
