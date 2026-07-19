import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

/* ------------------------------------------------------------------ *
 * Button
 * Every variant meets WCAG AA. The primary pairing (ink-950 on
 * amber-500) measures 9.48:1: AAA.
 * Minimum touch target is 44px in all sizes. The audit found 43 of 46
 * interactive elements on the old site below 44px, 15 below even 24px.
 * ------------------------------------------------------------------ */

type Variant = 'primary' | 'secondary' | 'tertiary' | 'ghost' | 'onDark'
type Size = 'sm' | 'md' | 'lg'

const VARIANTS: Record<Variant, string> = {
  primary:
    'bg-amber-500 text-ink-950 hover:bg-amber-600 active:scale-[0.98] shadow-sm hover:shadow-md',
  secondary: 'bg-ink-900 text-white hover:bg-ink-800 active:scale-[0.98]',
  tertiary:
    'bg-transparent text-ink-900 border border-steel-500 hover:bg-surface-50 active:scale-[0.98]',
  ghost: 'bg-transparent text-brand-700 hover:text-brand-600 hover:underline underline-offset-4',
  onDark: 'bg-white text-ink-950 hover:bg-surface-100 active:scale-[0.98]',
}

const SIZES: Record<Size, string> = {
  sm: 'min-h-[44px] px-4 text-small',
  md: 'min-h-[48px] px-6 text-body',
  lg: 'min-h-[56px] px-8 text-body',
}

type ButtonProps = {
  children: ReactNode
  variant?: Variant
  size?: Size
  to?: string
  href?: string
  onClick?: () => void
  type?: 'button' | 'submit'
  className?: string
  disabled?: boolean
  ariaLabel?: string
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  onClick,
  type = 'button',
  className = '',
  disabled,
  ariaLabel,
}: ButtonProps) {
  const base = `inline-flex items-center justify-center gap-2 rounded-md font-semibold
    transition-all duration-150 ease-out
    disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100
    ${VARIANTS[variant]} ${SIZES[size]} ${className}`

  // Elements that navigate are links. Elements that act are buttons.
  // Never a div or span: the old mobile menu toggle was a <span>.
  if (to) return <Link to={to} className={base} aria-label={ariaLabel}>{children}</Link>
  if (href) return <a href={href} className={base} aria-label={ariaLabel}>{children}</a>
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={base} aria-label={ariaLabel}>
      {children}
    </button>
  )
}

/* ------------------------------------------------------------------ *
 * Section shell
 * ------------------------------------------------------------------ */

export function Section({
  children,
  className = '',
  dark = false,
  id,
  grid = false,
}: {
  children: ReactNode
  className?: string
  dark?: boolean
  id?: string
  grid?: boolean
}) {
  return (
    <section
      id={id}
      className={`section-y relative ${dark ? 'bg-ink-950 text-white on-dark' : ''} ${className}`}
    >
      {grid && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${dark ? 'bg-grid' : 'bg-grid-light'}`}
        />
      )}
      <div className="container-page relative">{children}</div>
    </section>
  )
}

/* ------------------------------------------------------------------ *
 * Section heading: eyebrow + title + optional lead
 * ------------------------------------------------------------------ */

export function SectionHeading({
  eyebrow,
  title,
  lead,
  dark = false,
  center = false,
  as: Tag = 'h2',
}: {
  eyebrow?: string
  title: string
  lead?: string
  dark?: boolean
  center?: boolean
  as?: 'h1' | 'h2' | 'h3'
}) {
  return (
    <div className={`max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && (
        <p
          className={`text-micro font-semibold uppercase tracking-[0.14em] ${
            dark ? 'text-brand-300' : 'text-brand-700'
          }`}
        >
          {eyebrow}
        </p>
      )}
      <Tag
        className={`mt-3 text-h2 md:text-h2 ${dark ? 'text-white' : 'text-ink-900'}`}
        style={{ fontSize: 'clamp(1.875rem, 1.2rem + 2.4vw, 2.5rem)' }}
      >
        {title}
      </Tag>
      <span className={`rule-accent mt-5 ${center ? 'mx-auto' : ''}`} />
      {lead && (
        <p
          className={`mt-6 max-w-prose text-lead ${
            dark ? 'text-surface-200' : 'text-steel-600'
          } ${center ? 'mx-auto' : ''}`}
        >
          {lead}
        </p>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * Stat: every figure carries a qualifier.
 * Spec §8.2: bare numbers are prohibited. Rendered server-side as plain
 * text; no count-up animation, so the value is present for crawlers,
 * AI extractors and users without JavaScript.
 * ------------------------------------------------------------------ */

export function Stat({
  value,
  label,
  qualifier,
  dark = false,
  unverified = false,
}: {
  value: string
  label: string
  qualifier: string
  dark?: boolean
  unverified?: boolean
}) {
  return (
    <div className={`border-t pt-5 ${dark ? 'border-white/20' : 'border-surface-200'}`}>
      <div
        className={`font-display text-[2.25rem] font-bold leading-none tracking-tight md:text-[2.75rem] ${
          dark ? 'text-white' : 'text-ink-900'
        }`}
      >
        {value}
      </div>
      <div className={`mt-2 font-semibold ${dark ? 'text-brand-300' : 'text-brand-700'}`}>
        {label}
      </div>
      <p className={`mt-1 text-small ${dark ? 'text-surface-200/80' : 'text-steel-500'}`}>
        {qualifier}
        {unverified && (
          <span
            className={`ml-1 font-medium ${dark ? 'text-amber-500' : 'text-amber-700'}`}
            title="This figure is carried over from the previous site and has not yet been substantiated by Phatsema."
          >
            (to verify)
          </span>
        )}
      </p>
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * Specification table: the signature credibility component.
 * Semantic <table> with caption and scoped headers. Scrolls within its
 * own container, never causing page overflow.
 * ------------------------------------------------------------------ */

export function SpecTable({
  caption,
  columns,
  rows,
}: {
  caption: string
  columns: string[]
  rows: string[][]
}) {
  return (
    <div className="overflow-hidden rounded-lg border border-surface-200">
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={caption}>
        <table className="w-full min-w-[640px] border-collapse text-left">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr className="bg-ink-900 text-white">
              {columns.map((c) => (
                <th
                  key={c}
                  scope="col"
                  className="whitespace-nowrap px-5 py-4 text-micro font-semibold uppercase tracking-[0.1em]"
                >
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="font-mono text-small tabular-nums">
            {rows.map((r, i) => (
              <tr key={i} className={i % 2 ? 'bg-surface-50' : 'bg-white'}>
                {r.map((cell, j) => (
                  <td
                    key={j}
                    className={`px-5 py-3.5 ${
                      j === 0 ? 'font-sans font-semibold text-ink-900' : 'text-steel-600'
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ *
 * Branded concept photography
 * Generated visuals are labelled until verified Phatsema photography
 * is supplied, so presentation never outruns evidence.
 * ------------------------------------------------------------------ */

export function SiteImage({
  src,
  alt,
  ratio = 'aspect-[4/3]',
  eager = false,
}: {
  src: string
  alt: string
  ratio?: string
  eager?: boolean
}) {
  return (
    <figure
      className={`${ratio} group relative w-full overflow-hidden rounded-md bg-ink-900 shadow-sm`}
    >
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/65 via-transparent to-transparent"
      />
      <figcaption className="absolute bottom-3 left-3 rounded-sm border border-white/15 bg-ink-950/80 px-2.5 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-white/75 backdrop-blur-sm">
        Concept visual
      </figcaption>
    </figure>
  )
}

/* ------------------------------------------------------------------ *
 * Evidence placeholder
 * Used wherever the design requires real content Phatsema has not yet
 * supplied. Spec §13: a section without evidence is marked, never
 * filled with an invented claim.
 * ------------------------------------------------------------------ */

export function EvidenceSlot({
  label,
  note,
  ratio = 'aspect-[4/3]',
  dark = false,
}: {
  label: string
  note?: string
  ratio?: string
  dark?: boolean
}) {
  return (
    <div
      className={`${ratio} flex w-full flex-col items-center justify-center rounded-md border-2 border-dashed p-6 text-center ${
        dark ? 'border-white/25 bg-white/[0.03]' : 'border-surface-200 bg-surface-50'
      }`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        className={`h-7 w-7 ${dark ? 'text-white/40' : 'text-steel-400'}`}
      >
        <path
          d="M3 16.5V5.25A1.5 1.5 0 014.5 3.75h15A1.5 1.5 0 0121 5.25v13.5a1.5 1.5 0 01-1.5 1.5h-15A1.5 1.5 0 013 18.75V16.5zm0 0l4.5-4.5 3.75 3.75L15.75 11l5.25 5.25"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <p className={`mt-3 text-small font-semibold ${dark ? 'text-white/80' : 'text-ink-800'}`}>
        {label}
      </p>
      {note && (
        <p className={`mt-1 max-w-[26ch] text-micro ${dark ? 'text-white/50' : 'text-steel-500'}`}>
          {note}
        </p>
      )}
    </div>
  )
}
