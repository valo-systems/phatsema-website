# Phatsema Projects & Supplies: website build

React + TypeScript + Vite + Tailwind + Framer Motion.
Implements `../phatsema-website-design-specification.md`.

## Run it

```bash
cd site
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs to dist/
npm run preview  # serve the production build
```

The production build also opens directly from the filesystem: it uses
`HashRouter` and relative asset paths, so `dist/index.html` works over `file://`
with no server.

## What is built

| Route | State |
|---|---|
| `/` | Complete: all 8 homepage sections |
| `/services` | Complete: real hub page (the old "Solutions" was a dead `#` link) |
| `/services/:slug` | Complete template × 10 services; Steel Fabrication has a live spec table |
| `/quote` | Complete: 4-step progressive form, validation, confirmation, reference number |
| `/contact` | Complete: tappable NAP, single source of truth |
| `/equipment`, `/projects`, `/about`, `/procurement`, `/careers`, `/community` | Structure built, awaiting client content |

## Design tokens

Colour is derived from the **actual logo**, not the old site's CSS. The mark's
blue sampled to `#0060A8`, considerably brighter than the previous site's
`#1C2B52`. Every pair used in the UI is contrast-verified:

| Pair | Ratio | Grade |
|---|---|---|
| white on `ink-950` `#060F1C` | 19.22 | AAA |
| white on `brand-700` `#004884` | 9.29 | AAA |
| `ink-950` on `amber-500` `#F5A623`: **primary button** | 9.48 | AAA |
| `steel-600` `#3A4A61` on white: body secondary | 9.01 | AAA |
| `brand-700` on white: links | 9.29 | AAA |

**Prohibition:** `amber-500` as text on white is **2.03: fail**. Amber is a
surface colour only. Use `amber-700` (5.02) for amber-coloured text.

## Motion

Restrained and functional. The governing rule, from the audit:

> **Content is never hidden pending animation.**

The previous site had two Steel Services cards permanently stuck at
`opacity: 0` because a scroll-reveal never fired: published content no
visitor could see. So `src/lib/motion.tsx` never authors opacity below `0.4`,
uses `once: true` with an early trigger margin, and returns unwrapped elements
entirely when `prefers-reduced-motion` is set. If JS fails, the DOM renders at
full opacity.

## Verification

`31/31` automated checks pass (`node /tmp/verify.mjs`: script logic reproduced
below in summary). Confirmed in the build output:

- Zoom **not** disabled: viewport meta clean (old site: WCAG 1.4.4 failure)
- `<main>` landmark, skip link, `lang="en-ZA"`, `robots: index, follow`
- Zero broken mailto links; `tel:` links throughout
- No `outline: none`; `:focus-visible` rings present
- `prefers-reduced-motion` block present
- Mobile toggle is a `<button>`; mega-menu has `aria-expanded` / `aria-haspopup`; Escape closes and restores focus
- Form: `type="email"`, `type="tel"`, `aria-invalid`, `aria-describedby`, polite live region, persistent `<label htmlFor>`
- Spec table is a semantic `<table>` with `<caption>` and `scope="col"`
- 44px minimum touch targets; 60px mobile action bar
- All ten services in the footer (old site listed seven of nine)

**Bundle:** CSS 26.5 KB / 5.7 KB gzip · JS 357 KB / 111 KB gzip. Both inside the
spec's budgets (50 KB CSS, 150 KB JS).

## Known deviations from the specification

Deliberate, and each needs closing before production:

1. **Fonts load from Google Fonts.** Spec §7.3 requires self-hosting: external
   loading adds a critical-path dependency and a POPIA consideration around IP
   transfer. Self-host Archivo + Inter as WOFF2 before launch.
2. **`HashRouter`, not `BrowserRouter`.** Chosen so the build opens over
   `file://` for review. Production should move to Next.js per spec §18, which
   also brings SSR, image optimisation and structured metadata.
3. **The quote form does not transmit.** Needs backend routing by service line,
   invisible CAPTCHA + honeypot + rate limiting, virus-scanned uploads and
   POPIA-compliant retention.
4. **No structured data yet.** Spec §14.2 requires Organization, LocalBusiness,
   Service, JobPosting, BreadcrumbList, FAQPage.
5. **No photography.** Only brand assets were supplied. Every image position is
   a labelled `EvidenceSlot` rather than stock imagery: per spec §13, a marked
   gap is more credible than a generic filler.

## The content dependency

`EvidenceSlot` components mark every place real content is required. They are
deliberately visible, not hidden. The site cannot launch until Phatsema supplies:

- Fleet inventory with specifications: **critical path for `/equipment`**
- 6+ case studies with written client permission: **critical path for `/projects`**
- B-BBEE certificate (agency + expiry), tax clearance, insurance, SHEQ docs
- Safety statistics with reporting period
- Verified figures for the four homepage counters: the current `598` and `100+`
  are carried over unverified and are rendered with a visible "to verify" marker
- Professional photography

Statistics render as plain text with a qualifier line, never as animated
count-ups: so they are present for crawlers, AI extractors and no-JS users.
