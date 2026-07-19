# Phatsema Projects & Supplies — Website Design Specification

**Version:** 1.0
**Date:** 19 July 2026
**Status:** Design specification for approval — precedes build
**Companion document:** `phatsema-website-discovery-audit.md` (findings this specification responds to)

---

## 1. How to use this document

This is the end-to-end design specification for the new Phatsema Projects & Supplies website. It is written to be handed directly to a designer and a developer, and to be approved by Phatsema before either starts.

**What it contains:** strategic foundation, information architecture, a complete design token set, a component library specification with interaction states, page-by-page blueprints, the conversion architecture, content model, accessibility specification, SEO and AI-search strategy, performance budgets, and delivery phasing.

**What it deliberately does not contain:** finished visual mock-ups or production code. Those are the next two stages. This document defines *what the site must be and how it must behave* precisely enough that both can proceed without re-litigating decisions.

**A note on colour values.** Every colour pair in this document has been programmatically verified against WCAG 2.2 contrast requirements. Measured ratios are stated inline. Where a tempting combination fails, it is documented as a prohibition rather than left to be discovered later.

**A note on evidence.** The audit's central finding was that Phatsema asserts credibility rather than demonstrating it. This specification is therefore built around an **evidence system** — specifications, projects, certifications, safety data. Wherever this document specifies a content slot, that slot must be filled with something real supplied by Phatsema. Where Phatsema cannot supply it, the section should be cut rather than filled with placeholder claims. **Design must not be used to make thin content look substantial.**

---

## 2. Strategic foundation

### 2.1 The problem this design solves

The audit established four commercial failures. Every decision in this document traces back to one of them.

| Failure | Evidence from audit | Design response |
|---|---|---|
| **No working enquiry path** | Broken hero `mailto` on all 13 pages; service CTAs to a foreign domain; zero `tel:` links; a 3-field unprotected form | A quote engine as the site's spine, with three persistent contact modes on every page (§12) |
| **No evidence of anything** | No named client, case study, specification, certification or safety statistic anywhere | An evidence system: equipment specs, project records, credentials hub, safety data (§13) |
| **Nine indistinguishable service pages** | One template, generic virtue bullets, no technical depth outside Steel Services | A service page architecture built to hold technical data as a first-class citizen (§11.2) |
| **Reads as a small supplier** | Divi template, stock plus WhatsApp imagery, inconsistent buttons, broken heading hierarchy | A design system with enforced consistency and a defined "premium industrial" register (§7–10) |

### 2.2 Positioning the design must express

**Phatsema is a multi-disciplinary industrial contractor with nineteen years of operating history, nine integrated service lines, Level 1 B-BBEE status, and cross-border capability — that a mine can trust with a critical rebuild.**

The site must feel like it belongs to a company that already operates at that level. Not aspirational, not "up-and-coming" — established.

### 2.3 Experience principles

These are the tie-breakers. When a design decision is contested, resolve it against these in order.

**1. Evidence over adjectives.**
Every claim earns its place by being supported. "Extensive fleet" is replaced by a fleet count. "OEM-level standards" is replaced by a named standard. If a section cannot be evidenced, it does not ship. This principle overrides visual preference.

**2. The buyer is busy and sceptical.**
Industrial procurement decision-makers scan. They are looking for disqualifying information as much as qualifying information. Put the specification, the capacity, the certification and the contact route where they can be found in seconds — not behind a scroll narrative.

**3. Every page is an entry page.**
Search and AI assistants will land visitors deep in the site. Every page must independently establish who Phatsema is, prove relevance, and offer a route to enquiry. No page may depend on the homepage having been seen.

**4. Contact is never more than one action away.**
Call, WhatsApp and Request a Quote are persistent, on every page, on every breakpoint. This directly reverses the audit's most damaging finding.

**5. Restraint reads as competence.**
In heavy industry, visual noise signals inexperience. Motion is functional, never decorative. Whitespace and typographic confidence do the work that effects would do on a consumer site.

**6. The team must be able to maintain it.**
The current site has an expired vacancy and content that never renders. A beautiful site that Phatsema cannot update is a failure regardless of how it launches. Editability is an acceptance criterion, not a nice-to-have.

### 2.4 What is explicitly preserved

The audit found genuine assets. The redesign carries them forward and does not relitigate them.

- **The logo mark and wordmark.** Works at small sizes, appropriate to sector.
- **The navy/steel palette.** Correct register; extended into a full accessible system rather than replaced.
- **The geometric watermark motif.** Retained as a restrained brand device.
- **"Engineering Africa's Future, One Project at a Time."** A strong, ownable positioning line — promoted from an illegible eyebrow to a primary role.
- **The nine-service architecture.** Genuinely differentiating; kept and made navigable.
- **The CSI content.** The most authentic material on the site; elevated rather than replaced.
- **The Steel Services machinery-list pattern.** The best content model on the site; generalised to every service.
- **The WhatsApp channel.** Regionally correct; made a first-class conversion mode.

---

## 3. Audiences and modes

The audit profiled eight visitor types. For design purposes they collapse into **three modes**, each needing a different path through the same content.

### Mode A — Specify and buy *(procurement manager, project manager, plant manager)*

Wants: does Phatsema have the machine/service, at the capacity I need, available where I am, and can I transact with them?
Needs: specifications, fleet data, geographic coverage, compliance documents, a quote route.
Entry: usually a service or equipment page from search.
Design implication: **specification and quote must be reachable without returning to the homepage.**

### Mode B — Qualify the supplier *(procurement, engineering manager, risk/SHEQ reviewer)*

Wants: is this company safe, certified, solvent, proven, and onboardable as a vendor?
Needs: safety record, SHEQ certification, B-BBEE certificate, registration documents, project evidence, references.
Entry: About, Safety, Procurement, or a case study.
Design implication: **a dedicated credentials and procurement hub, with everything downloadable in one place.**

### Mode C — Relate to the organisation *(candidate, community stakeholder, journalist, partner)*

Wants: what is this company like, is it hiring, what does it do in the community?
Needs: careers with live roles and a real application, CSI with impact data, leadership, news.
Entry: Careers, Community, social referral.
Design implication: **these are not afterthought pages; they carry the human dimension of the brand.**

### The primary journey

```
LAND (any page, likely deep from search or AI answer)
  ↓  ≤5s   Who, what sector, where, one proof signal
ORIENT
  ↓  ≤30s  Find the service or machine; see specs, capacity, coverage
QUALIFY
  ↓  ≤2m   Case study, safety credential, certification removes risk
TRUST
  ↓        Service-aware quote, pre-filled with context; Call / WhatsApp equally available
ACT
  ↓        Progressive multi-step capture, no wall of fields
QUALIFY THE LEAD
  ↓        On-screen confirmation + reference number + stated SLA + email acknowledgement
CONFIRM
  ↓        Routed to the correct service owner; tracked to outcome
FOLLOW UP
```

Steps *Qualify*, *Trust*, *Qualify the lead*, *Confirm* and *Follow up* do not exist on the current site. They are the substance of this project.

---

## 4. Information architecture

Per decision taken at briefing: **`phatsemamining.co.za` is retired and consolidated into a single site.** Mining becomes both a service line and an industry vertical. This resolves the three-domain confusion documented in the audit (`phatsema.co.za`, `phatsemamining.co.za`, `phatsema-mining.co.za`) and consolidates all search authority onto one domain.

### 4.1 Sitemap

```
HOME  /

ABOUT  /about
├── Our Story            /about/our-story
├── Leadership & Team    /about/leadership
├── Transformation & B-BBEE  /about/transformation
├── Safety & SHEQ        /about/safety              ★ NEW
└── Sustainability       /about/sustainability      ★ NEW

SERVICES  /services                                  ★ real hub page (was a dead "#" link)
├── Plant Hire                    /services/plant-hire
├── Material Handling             /services/material-handling      ★ separated
├── Loading & Haulage             /services/loading-haulage
├── Lowbed & Abnormal Load        /services/lowbed-transport
├── Crushing & Screening          /services/crushing-screening
├── Machine Rebuilding            /services/machine-rebuilding
├── Steel Services & Fabrication  /services/steel-fabrication
├── Projects & Supplies           /services/projects-supplies
├── Engineering for 4IR           /services/engineering-4ir
└── Mining Services               /services/mining                 ★ consolidated in

EQUIPMENT  /equipment                                ★ NEW
├── By category    /equipment/excavators, /loaders, /dozers, /forklifts, /trailers …
└── Item pages     /equipment/[category]/[machine-slug]

PROJECTS  /projects                                  ★ NEW
└── Case studies   /projects/[project-slug]

INDUSTRIES  /industries                              ★ NEW
├── Mining                  /industries/mining
├── Construction & Civils   /industries/construction
├── Infrastructure          /industries/infrastructure
└── Industrial & Manufacturing  /industries/industrial

COMMUNITY  /community                                (renamed from CSI)
├── Initiatives         /community/initiatives
├── Local employment    /community/local-employment
└── Partner with us     /community/partnerships

CAREERS  /careers                                    (renamed from "Career Page")
├── Vacancies       /careers/vacancies/[role-slug]
├── Life at Phatsema /careers/life-at-phatsema
└── Apprenticeships /careers/apprenticeships

NEWS & INSIGHTS  /news                               (renamed from "Newsletter")
└── Articles       /news/[article-slug]

PROCUREMENT  /procurement                            ★ NEW
├── Company credentials & registration
├── B-BBEE certificate · tax clearance · insurance
├── Safety file & SHEQ documentation
└── Company profile download

CONTACT  /contact
REQUEST A QUOTE  /quote                              ★ NEW — persistent CTA destination

LEGAL
├── Privacy Policy      /privacy-policy   (POPIA-compliant, correct entity)
├── Terms of Hire       /terms-of-hire    ★ NEW
└── Cookie Policy       /cookie-policy    ★ NEW
```

**Removed:** `/customer-references/` — POPIA exposure. Replaced by permissioned testimonials on `/projects` and contactable references inside the gated procurement pack.
**Consolidated:** `/yellow-machinery/` → `/equipment` and `/services/plant-hire`.

### 4.2 Redirect map (required at launch)

Preserving the existing pages' search equity is non-negotiable — service page metadata was one of the audit's genuine strengths.

| Old | New | Type |
|---|---|---|
| `/projects-supplies-2/` | `/services/projects-supplies` | 301 |
| `/plant-hire-material-handling-2/` | `/services/plant-hire` | 301 |
| `/engineering-for-4ir/` | `/services/engineering-4ir` | 301 |
| `/machine-rebuilding/` | `/services/machine-rebuilding` | 301 |
| `/crushing-screening/` | `/services/crushing-screening` | 301 |
| `/lowbed-hiring/` | `/services/lowbed-transport` | 301 |
| `/steel-services/` | `/services/steel-fabrication` | 301 |
| `/loading-haulage/` | `/services/loading-haulage` | 301 |
| `/yellow-machinery/` | `/equipment` | 301 |
| `/customer-references/` | `/projects` | 301 |
| `/career-page/` | `/careers` | 301 |
| `/csi/` | `/community` | 301 |
| `/newsletter/` | `/news` | 301 |
| `/about-us/` | `/about` | 301 |
| `/contact-us/` | `/contact` | 301 |
| `phatsemamining.co.za/*` | mapped equivalents on `phatsema.com` | 301, cross-domain |

### 4.3 Navigation specification

**Header — desktop.** Logo left. Primary nav centre: Services · Equipment · Projects · Industries · About · Careers · Community · Contact. Right: a phone link and a **Request a Quote** button (primary style, always visible).

- **Services** and **Equipment** open mega-menus. Both parents are **real, clickable links** to their hub pages — reversing the current dead `href="#"`.
- Mega-menus must be keyboard operable: `aria-expanded`, `aria-haspopup`, Escape to close, arrow-key traversal, focus trapped within while open.
- **News** and **Procurement** sit in a secondary utility row or the footer, not the primary nav — they serve narrower audiences.

**Header — mobile.** Logo, then a `<button>` (not a `<span>`) toggling a full-screen panel with accordion sections. The toggle carries `aria-label="Open menu"` / `"Close menu"` and `aria-expanded`.

**Sticky behaviour.** The header condenses on scroll from 96px to 64px (desktop) and 72px to 56px (mobile). The current 147px fixed header consumes roughly a fifth of a phone viewport — this must not recur.

**Mobile action bar.** Fixed to the viewport bottom on screens under 1024px: **Call · WhatsApp · Get a Quote**, three equal targets, each ≥56px tall. This is the single highest-impact conversion element in the design.

**Breadcrumbs.** On every page below the top level, with `BreadcrumbList` structured data.

**Footer.** Four columns — Services (**all ten**, correcting the current 7-of-9 omission), Company, Resources (Procurement, Downloads, News, Terms), Contact (full NAP, tappable phone, address, map link, hours). Social icons carry individual accessible names (`"Phatsema on LinkedIn"`), replacing the five identical "Follow" links.

---

## 5. Brand foundations

### 5.1 Positioning line

**"Engineering Africa's Future, One Project at a Time."**

Promoted from a near-illegible dark-navy eyebrow to a primary typographic element, always rendered at verified contrast. It may appear as an H1 companion, a section divider or a footer signature — never as low-contrast decoration.

### 5.2 Logo usage

| Context | Treatment |
|---|---|
| Light backgrounds | Full-colour mark, minimum width 140px |
| Navy backgrounds | White/reversed mark |
| Photography | Reversed mark, only over a scrim of ≥40% opacity |
| Minimum clear space | Equal to the height of the "P" on all sides |
| Favicon / app icon | Circular mark only, without wordmark |

The current logo is served at 553×207 and displayed at 230px. The new build serves an SVG.

### 5.3 Voice

**Direct, technical, confident, warm on human topics.**

| Do | Don't |
|---|---|
| "18 excavators, 20–45 tonne, available from Brits" | "Extensive fleet of quality machinery" |
| "Rebuilt to OEM specification, 12-month warranty" | "Restored to OEM-level standards" |
| "Level 1 B-BBEE, verified by [agency], valid to [date]" | "Proudly Level 1 B-BBEE" |
| "Founded 2007. Nineteen years in heavy industry." | "An up-and-coming company" |
| Warmth on CSI, careers and community | Corporate distance on human subjects |

**Spelling:** UK/South African English throughout — *optimise, specialised, minimising, organisation*. The current site mixes US and UK forms within single pages. One convention, enforced in the CMS style guide.

**Company name:** *Phatsema Projects & Supplies* on first use, *Phatsema* thereafter. Never "Phatsema Projects and Supplies" or "Phatsema Projects & supplies" — both currently appear.

---

## 6. Design register: what "premium industrial" means here

Adjectives are useless to a designer without constraints. This section makes the register operational.

**Premium industrial is:**

- **Typographically confident.** Large, tight, structural headings. The type does the work that ornament would do elsewhere.
- **Dense where it matters.** Specification tables, capacity figures and data sheets are designed as features, not squeezed in. A page that holds a lot of engineering data and still feels calm is the target.
- **Photographically real.** Actual Phatsema machines, sites, people and landscapes. No stock excavators. The audit found `pexels-*.jpg` files alongside WhatsApp exports — both are eliminated.
- **Restrained in colour.** Navy and steel do the structural work; amber appears sparingly and almost exclusively on actions. When everything is highlighted, nothing is.
- **Generous in whitespace.** Space signals confidence. Cramped layouts signal a company trying to fit everything in.
- **Fast.** Speed is a credibility signal in this sector. A 13.6 MB homepage video is not premium at any visual standard.

**Premium industrial is not:**

- Parallax, particle effects, cursor followers, or scroll-jacking.
- Full-screen video hero autoplay.
- Gradient meshes, glassmorphism, or decorative 3D.
- Animated counters as a substitute for evidence.
- Content that fades in on scroll — the audit confirmed two Steel Services cards that **never become visible at all** because the reveal animation fails. Content visibility must never depend on JavaScript.

**Reference register:** the visual seriousness of an equipment manufacturer's data sheet, combined with the human warmth of the CSI photography. Technical authority plus African industrial identity — not Silicon Valley SaaS, not construction-company-template.

---

## 7. Design tokens

All tokens are defined as CSS custom properties and mirrored in the Tailwind theme. **No hard-coded values anywhere in the codebase** — the audit found inconsistent buttons, spacing and type across the current site precisely because there was no token layer.

### 7.1 Colour — core scales

Every value below has been contrast-tested. Measured ratios are stated.

**Navy (primary / brand)**

| Token | Hex | Use |
|---|---|---|
| `--navy-900` | `#0F1B33` | Deepest surfaces, footer, high-emphasis text on light |
| `--navy-800` | `#1C2B52` | **Brand primary** (existing palette), headers, dark sections |
| `--navy-700` | `#243766` | Raised dark surfaces, hover on dark |
| `--navy-600` | `#33477A` | Dark-surface borders, dividers |

**Slate (secondary text / UI)**

| Token | Hex | Use |
|---|---|---|
| `--slate-600` | `#3D4A66` | Secondary body text on light |
| `--slate-500` | `#55627D` | Tertiary text, input borders, captions |
| `--slate-400` | `#8A93A6` | Disabled text, decorative borders |

**Neutral surfaces**

| Token | Hex | Use |
|---|---|---|
| `--white` | `#FFFFFF` | Primary surface |
| `--grey-50` | `#F5F6F8` | Alternating section background |
| `--grey-100` | `#E8EAEE` | Cards on white, table header rows |
| `--grey-200` | `#D5D9E0` | Dividers, table borders |

**Amber (action / accent)**

| Token | Hex | Use |
|---|---|---|
| `--amber-500` | `#F5A623` | **Primary CTA surface**, focus ring on dark |
| `--amber-600` | `#F0900A` | CTA hover |
| `--amber-800` | `#B45309` | Amber *text* on light surfaces only |
| `--amber-300` | `#FFC65C` | Accent text on navy |

**Semantic**

| Token | Hex | Use |
|---|---|---|
| `--error` | `#B3261E` | Form errors, destructive states |
| `--success` | `#1B6B3A` | Confirmation, success states |
| `--warning` | `#8A5A00` | Cautions — amber-toned but text-safe on white (5.93, AA) |
| `--info` | `#1C2B52` | Informational (reuses navy-800) |

### 7.2 Verified contrast pairs

**Approved combinations** — safe to use anywhere.

| Foreground | Background | Ratio | Grade |
|---|---|---|---|
| `white` | `navy-900` | **17.14** | AAA |
| `white` | `navy-800` | **13.85** | AAA |
| `white` | `navy-700` | **11.58** | AAA |
| `navy-900` | `white` | **17.14** | AAA |
| `navy-800` | `white` | **13.85** | AAA |
| `navy-900` | `grey-50` | **15.85** | AAA |
| `navy-900` | `grey-100` | **14.23** | AAA |
| `slate-600` | `white` | **8.86** | AAA |
| `slate-500` | `white` | **6.12** | AA |
| **`navy-900`** | **`amber-500`** | **8.46** | **AAA — the primary button pairing** |
| `navy-900` | `amber-600` | 7.10 | AAA |
| `amber-500` | `navy-900` | 8.46 | AAA |
| `amber-300` | `navy-800` | 8.89 | AAA |
| `amber-800` | `white` | 5.02 | AA |
| `white` | `error` | 6.54 | AA |
| `error` | `white` | 6.54 | AA |
| `white` | `success` | 6.54 | AA |

**Prohibited combinations** — verified failures. Do not use.

| Combination | Ratio | Rule |
|---|---|---|
| `amber-500` text on `white` | **2.03 — FAIL** | **Amber is a surface colour, never text on light.** Use `amber-800` (5.02) for amber-coloured text. |
| `grey-200` borders used to convey state | 1.42 — FAIL against 3:1 | `grey-200` (`#D5D9E0`) is permitted **only** for purely decorative dividers, where WCAG 1.4.11 does not apply. Any border that conveys state or bounds a control — inputs, focus, selection, error — must use `slate-500` (6.12) or `slate-400` (3.09). |
| `navy-800` text over photography without a scrim | Variable | The audit confirmed the current hero eyebrow at `rgb(33,53,89)` over a dark sky is effectively illegible. **All text over imagery requires a scrim (§7.7).** |

### 7.3 Typography

**Typefaces.** Both self-hosted as WOFF2 with `font-display: swap`. The current site loads Google Fonts from an external origin, which adds a critical-path dependency and a POPIA consideration around IP transfer to a third party.

| Role | Typeface | Rationale | Fallback |
|---|---|---|---|
| Display & headings | **Archivo** (or Söhne Breit if licensed) | Grotesque with tight apertures and a condensed-capable width axis; reads structural and engineered rather than friendly | `system-ui, -apple-system, sans-serif` |
| Body & UI | **Inter** | Exceptional legibility at small sizes; designed for screen UI; wide language coverage | `system-ui, sans-serif` |
| Data & specifications | **JetBrains Mono** or Inter tabular figures | Tabular alignment for specification tables and capacity figures | `ui-monospace, monospace` |

Both primary faces are open-source, removing licensing risk and cost. Use variable font files to keep a single request per family.

**Type scale** — 1.250 (major third) on desktop, compressed to 1.200 on mobile.

| Token | Desktop | Mobile | Weight | Line height | Tracking | Use |
|---|---|---|---|---|---|---|
| `--text-display` | 72px | 40px | 700 | 1.05 | −0.02em | Homepage hero only |
| `--text-h1` | 56px | 34px | 700 | 1.10 | −0.02em | Page titles |
| `--text-h2` | 40px | 28px | 700 | 1.15 | −0.01em | Section headings |
| `--text-h3` | 30px | 24px | 600 | 1.25 | −0.01em | Sub-sections |
| `--text-h4` | 24px | 20px | 600 | 1.30 | 0 | Card titles |
| `--text-lead` | 20px | 18px | 400 | **1.60** | 0 | Intro paragraphs |
| `--text-body` | 17px | 17px | 400 | **1.60** | 0 | Body copy |
| `--text-small` | 15px | 15px | 400 | 1.50 | 0 | Captions, meta |
| `--text-micro` | 13px | 13px | 500 | 1.40 | 0.02em | Labels, eyebrows |
| `--text-data` | 16px | 15px | 500 | 1.40 | 0 | Spec tables (tabular figures) |

**Line-height is a hard requirement.** The current site sets 20px body text at 23.8px line height — a ratio of 1.19, which fails WCAG 1.4.12 and is genuinely tiring to read. Body and lead text use **1.6 minimum**.

**Heading hierarchy is a hard requirement.** Exactly one `<h1>` per page. No level may be skipped. The current homepage runs H4 → H1 → H2 → H6 with empty H2 elements. Enforce with a linting rule in CI.

**Measure.** Body copy is constrained to **65–75 characters** (`max-width: 68ch`). Full-bleed paragraph text is prohibited.

### 7.4 Spacing

8px base unit. All spacing uses these tokens.

| Token | Value | Use |
|---|---|---|
| `--space-1` | 4px | Icon-to-label gaps |
| `--space-2` | 8px | Tight internal padding |
| `--space-3` | 12px | Form field internal padding |
| `--space-4` | 16px | Default element gap |
| `--space-6` | 24px | Card padding |
| `--space-8` | 32px | Card padding (large), grid gutters |
| `--space-12` | 48px | Sub-section separation |
| `--space-16` | 64px | Section padding (mobile) |
| `--space-24` | 96px | Section padding (tablet) |
| `--space-32` | 128px | Section padding (desktop) |

**Section rhythm:** 128px vertical padding desktop, 96px tablet, 64px mobile. Consistent rhythm is what makes a long content site feel composed rather than assembled.

### 7.5 Layout and grid

| Breakpoint | Width | Columns | Gutter | Margin |
|---|---|---|---|---|
| `xs` | 0–479px | 4 | 16px | 20px |
| `sm` | 480–767px | 4 | 20px | 24px |
| `md` | 768–1023px | 8 | 24px | 32px |
| `lg` | 1024–1279px | 12 | 24px | 48px |
| `xl` | 1280–1679px | 12 | 32px | 64px |
| `2xl` | 1680px+ | 12 | 32px | auto (max container 1440px) |

**Container max-width:** 1440px. **Content max-width:** 1200px. **Prose max-width:** 68ch.

Design and test at **375, 768, 1024, 1440 and 1920px** minimum. The audit could not verify rendered mobile behaviour on the current site — this build requires a device-lab pass as an acceptance gate.

### 7.6 Radius, elevation, borders

| Token | Value | Use |
|---|---|---|
| `--radius-sm` | 4px | Inputs, tags, small controls |
| `--radius-md` | 8px | Cards, buttons |
| `--radius-lg` | 12px | Modals, large panels |
| `--radius-full` | 9999px | Pills, avatars |

Elevation is used sparingly — industrial design registers rely on structure, not float.

| Token | Value |
|---|---|
| `--shadow-sm` | `0 1px 2px rgba(15,27,51,0.06)` |
| `--shadow-md` | `0 4px 12px rgba(15,27,51,0.08)` |
| `--shadow-lg` | `0 12px 32px rgba(15,27,51,0.12)` |

**Borders:** `1px solid var(--grey-200)` for decorative dividers only (1.42 — below 3:1, therefore never used to convey state); `1px solid var(--slate-500)` for interactive elements and any border carrying meaning (6.12, comfortably above the 3:1 non-text requirement); `var(--slate-400)` where a lighter but still-compliant border is needed (3.09).

### 7.7 Image scrim (mandatory)

Any text placed over photography uses a defined scrim. This is a hard rule, not a preference — it is the direct fix for the audit's confirmed contrast failure on the hero eyebrow.

| Token | Value | Use |
|---|---|---|
| `--scrim-hero` | `linear-gradient(90deg, rgba(15,27,51,0.88) 0%, rgba(15,27,51,0.65) 55%, rgba(15,27,51,0.35) 100%)` | Hero text panels |
| `--scrim-card` | `linear-gradient(180deg, rgba(15,27,51,0) 40%, rgba(15,27,51,0.85) 100%)` | Text over card imagery |
| `--scrim-flat` | `rgba(15,27,51,0.72)` | Full-bleed overlays |

Contrast must be verified against the **darkest scrim point that text can occupy** — not against an average.

### 7.8 Motion

| Token | Value | Use |
|---|---|---|
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Entrances |
| `--ease-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | State transitions |
| `--duration-fast` | 150ms | Hover, focus |
| `--duration-base` | 250ms | Dropdowns, accordions |
| `--duration-slow` | 400ms | Panels, modals |

**Rules:**

1. **Content is never hidden pending animation.** All content renders at full opacity by default; motion may only enhance an already-visible element. This is non-negotiable — the audit confirmed two Steel Services cards permanently stuck at `opacity: 0`.
2. Motion is limited to opacity and 2D transforms (GPU-composited).
3. `prefers-reduced-motion: reduce` disables all non-essential motion via a single global rule.
4. No scroll-jacking, parallax or scroll-driven video.
5. Maximum one animated element per viewport at a time.

---

## 8. Component library

Every component is specified with all interaction states. **Built on headless accessible primitives (Radix UI or React Aria) plus custom styling** — this directly resolves the keyboard and ARIA failures the audit found inherited from Divi.

### 8.1 Button

| Variant | Surface | Text | Border | Use |
|---|---|---|---|---|
| **Primary** | `amber-500` | `navy-900` (8.46 AAA) | none | Request a Quote — one per view |
| **Secondary** | `navy-800` | `white` (13.85 AAA) | none | Supporting actions |
| **Tertiary** | transparent | `navy-800` | `1px slate-500` | Low-emphasis |
| **Ghost** | transparent | `navy-800` | none | Inline, tertiary |
| **On-dark** | `white` | `navy-900` | none | On navy sections |

**States:** default · hover (surface darkens one step, `--duration-fast`) · active (scale 0.98) · focus-visible (3px ring, `navy-900` on light / `amber-500` on dark, 2px offset) · disabled (`grey-200` surface, `slate-400` text, `cursor: not-allowed`) · loading (spinner replaces label, width preserved, `aria-busy="true"`).

**Sizing:** sm 40px · md 48px · lg 56px. **Minimum touch target 44×44px in all cases.** The audit found 43 of 46 interactive elements below 44px and 15 below the WCAG 2.2 SC 2.5.8 minimum of 24px. Enforce in the component, not per-instance.

Buttons that navigate are `<a>`; buttons that act are `<button>`. Never a `<div>` or `<span>` — the current mobile menu toggle is a `<span>`.

### 8.2 Card

| Type | Contents | Behaviour |
|---|---|---|
| **Service** | Photograph, title, one-line capability, 3 key facts, link | Whole card clickable; image scales 1.03 on hover |
| **Equipment** | Photograph, name, 4 key specs, availability, "Enquire" | Specs always visible — never behind a hover |
| **Project** | Photograph, client (if permissioned), sector, location, outcome metric | Links to full case study |
| **Stat** | Figure, label, **source/qualifier line** | Renders server-side; no count-up animation |
| **Person** | Portrait, name, role, LinkedIn | For leadership |
| **Initiative** | Photograph, date, title, impact metric, partners | For Community |

**Stat card rule:** every statistic carries a qualifier — *"598 projects completed (2007–2026)"*, *"Level 1 B-BBEE, verified by [agency], valid to [date]"*. Bare numbers are prohibited. This responds directly to the audit's finding that the current counters (18 / 598 / 1K+ / 100+) are unsupported, JavaScript-dependent, and internally contradictory.

### 8.3 Specification table

The signature component of this design — the thing that makes the site technically credible.

- Tabular figures, right-aligned numerics, left-aligned labels.
- Zebra striping using `grey-50`.
- Sticky header row on scroll.
- Horizontally scrollable on mobile **within its own container** — never causing page overflow — with a visible scroll affordance.
- Semantic `<table>` with `<caption>`, `<thead>`, `<th scope>`. Never a `<div>` grid.
- Units always stated in the column header, never repeated per cell.
- Every table offers a "Download spec sheet (PDF)" action.

### 8.4 Form controls

- **Persistent visible labels above every field.** Placeholder-only labelling is prohibited — the current contact form relies on it.
- Correct input types: `type="email"`, `type="tel"`, `inputmode="numeric"` where applicable. The current email field is `type="text"`.
- Required fields marked visually **and** with `required` / `aria-required`.
- Errors: inline, below the field, `--error` text plus a non-colour icon, `aria-describedby` linked, `aria-invalid="true"`. Announced via a polite live region. Never colour alone.
- Field height 48px minimum; touch target 44px minimum.
- Focus: 3px `navy-900` ring, 2px offset.
- **Autofill support** via correct `autocomplete` attributes — WCAG 2.2 SC 3.3.7 (Redundant Entry) requires not asking twice for information already provided.
- File upload: drag-and-drop plus button, accepted formats and max size stated **before** selection, per-file progress, removable.

### 8.5 Navigation components

**Mega-menu:** `aria-expanded`, `aria-haspopup="true"`, Escape closes and returns focus to trigger, arrow-key traversal, focus visible throughout, opens on hover *and* click on desktop, click-only on touch. Parent link is always independently clickable.

**Mobile menu:** `<button>` toggle with `aria-label` and `aria-expanded`; full-screen panel; focus trapped while open; body scroll locked; Escape closes; accordion sub-sections.

**Breadcrumbs:** `<nav aria-label="Breadcrumb">` with an ordered list and `BreadcrumbList` structured data; current page marked `aria-current="page"`.

**Mobile action bar:** fixed bottom, <1024px, three equal targets ≥56px — Call (`tel:`), WhatsApp, Get a Quote. Respects safe-area insets. Hidden when a modal or the mobile menu is open.

### 8.6 Media components

**Image:** always `next/image` with explicit `width`/`height` (preventing layout shift), AVIF with WebP fallback, `srcset` across breakpoints, `loading="lazy"` except the LCP image, meaningful `alt` (decorative images `alt=""`), `--radius-md`.

**Video:** poster frame always; **never autoplay**; explicit play affordance; captions required; loads only on interaction. Self-hosted files must not exceed **2 MB** — the current homepage video is 13.6 MB.

**Gallery:** grid with consistent aspect ratios; lightbox keyboard-navigable with focus trap and Escape; lazy-loaded beyond the first row.

### 8.7 Trust components

**Credential strip:** horizontal row of certification and accreditation marks with names and validity dates. Appears on Home, Services hub, Procurement.

**Testimonial:** quote, attributed name, role, **company**, optional logo, linked case study. Only permissioned quotes — the current `/customer-references/` page publishes three individuals' personal mobile numbers with no company names and is being removed.

**Download card:** document title, format, file size, one-line description, download action. Optionally gated by an email capture for the full company profile.

---

## 9. Photography and art direction

The audit found the current site mixing licensed stock (`pexels-*.jpg`) with WhatsApp exports — including the CEO portrait and all CSI photography. Both are eliminated.

### Required commission

| Category | Requirement |
|---|---|
| **Equipment** | Every catalogue machine, three-quarter view, consistent angle and lighting, clean or neutral background |
| **Operations** | Real Phatsema crews working, correct PPE visible in every frame — this is itself a safety signal |
| **Projects** | Each case study: wide establishing shot, detail shot, and a completion shot |
| **Facility** | The Brits workshop, steel division, machinery, yard |
| **Leadership** | Consistent environmental portraits — same lighting, same treatment, shot on site rather than in a studio |
| **Community** | Higher-resolution CSI photography going forward; existing WhatsApp images retained only where irreplaceable, and never used as hero imagery |

### Treatment

- Natural light; South African landscape and sky where possible.
- Slightly cool grade to sit with the navy palette; contrast raised modestly; saturation restrained.
- **PPE compliance in every operational frame — no exceptions.** A single image of an unhelmeted worker undermines an entire safety page.
- Aspect ratios: 16:9 hero, 4:3 cards, 3:2 gallery, 1:1 equipment thumbnails.
- Faces of identifiable individuals require consent on file (POPIA).

**Interim position:** if commissioned photography is not available at launch, ship fewer images at higher quality rather than filling every slot with stock. Empty is more credible than generic.

### Iconography

A single consistent line-icon set, 1.5px stroke, 24px grid — either Lucide or a custom industrial set. Icons are **functional, not decorative**: each must communicate a distinct meaning. The current site repeats one generic tick across every feature block on six pages, which conveys nothing.

---

## 10. Content model

Structured content is what makes the site maintainable, consistent and machine-readable. Each type is defined once in the CMS and rendered by one template — preventing the drift that produced identical Plasma/Profile descriptions and transposed Bending/Rolling copy on the current site.

### Service

`title` · `slug` · `shortDescription` (max 160 chars, reused in cards and meta) · `heroImage` · `overview` (rich text) · `capabilities[]` (title, description, icon) · `specifications[]` (label, value, unit) · `equipment[]` (relation) · `industriesServed[]` (relation) · `safetyStandards[]` · `certifications[]` (relation) · `geographicCoverage[]` · `relatedProjects[]` (relation) · `faqs[]` (question, answer) · `capabilityStatement` (PDF) · `seo{title, description, ogImage}`

### Equipment

`name` · `slug` · `category` · `manufacturer` · `model` · `images[]` · `specifications[]` (label, value, unit, group) · `applications[]` · `availability` (enum) · `operatorIncluded` (bool) · `relatedServices[]` · `specSheet` (PDF) · `seo{}`

### Project / Case study

`title` · `slug` · `client` · `clientPermissioned` (bool) · `sector` · `location` · `duration` · `servicesUsed[]` (relation) · `equipmentUsed[]` (relation) · `challenge` · `solution` · `outcome` · `outcomeMetrics[]` (label, value) · `images[]` (before/during/after) · `testimonial` (relation) · `seo{}`

### Certification

`name` · `issuingBody` · `certificateNumber` · `issueDate` · `expiryDate` · `document` (PDF) · `logo`

Expiry dates drive automatic flagging in the CMS — the current site's expired vacancy is exactly the failure mode this prevents.

### Vacancy

`title` · `slug` · `location` · `contractType` · `closingDate` · `requirements[]` · `duties[]` · `applicationInstructions` · `localPreference` (bool) · `status` (auto-derives from `closingDate`)

### Initiative (Community)

`title` · `date` · `partners[]` · `description` · `impactMetrics[]` (label, value) · `images[]`

### Team member

`name` · `role` · `bio` · `portrait` · `linkedIn` · `order`

---

## 11. Page blueprints

Section order is prescriptive. Each section states its purpose and its evidence requirement.

### 11.1 Homepage `/`

| # | Section | Contents | Evidence required |
|---|---|---|---|
| 1 | **Hero** | Positioning line as eyebrow (verified contrast over scrim); H1 stating what Phatsema does; 2-line supporting copy naming sectors and geography; primary CTA *Request a Quote*; secondary *Call*; real operations photography | Real Phatsema imagery |
| 2 | **Credential strip** | Level 1 B-BBEE (certificate-linked) · years operating · employees · countries · safety metric | **All four figures must be verifiable** |
| 3 | **Services grid** | 10 cards: photograph, title, one-line capability, 3 key facts | One real photograph per service |
| 4 | **Proof band** | 3 featured projects: client (if permissioned), sector, location, outcome metric | Minimum 3 real case studies |
| 5 | **Equipment teaser** | 4–6 machine categories with counts, linking to catalogue | Real fleet data |
| 6 | **Safety** | Safety position, SHEQ certification, one headline metric | Real safety data or the section is cut |
| 7 | **Transformation** | B-BBEE, ownership, local employment, link to Community | Certificate |
| 8 | **Geographic footprint** | Map: Brits HQ, coverage, cross-border countries | Confirmed operating countries only |
| 9 | **Testimonial** | One permissioned client quote with company attribution | Written permission |
| 10 | **Final CTA** | Quote · Call · WhatsApp · Download company profile | Company profile PDF |
| 11 | **Footer** | Full IA, complete NAP, all ten services | — |

**The homepage must answer, within one viewport:** who Phatsema is · which sectors · what services · where · one reason to trust · what to do next. The audit found the current homepage answering only the first three.

### 11.2 Service page `/services/[slug]`

| # | Section | Contents |
|---|---|---|
| 1 | Breadcrumb | Home › Services › [Service] |
| 2 | Hero | Service name (H1), one-paragraph plain-language definition, *Request a Quote for [Service]*, hero image |
| 3 | At a glance | 4–6 key facts: capacity, coverage, availability, lead time |
| 4 | What we do | Capabilities with real descriptions — no generic virtue bullets |
| 5 | **Specifications** | Full technical table, generalising the Steel Services model to every service |
| 6 | Equipment used | Cards linking to the catalogue |
| 7 | Industries served | Links to industry pages |
| 8 | Safety & compliance | Standards, certifications, procedures for this service |
| 9 | Projects | 2–3 relevant case studies |
| 10 | Coverage | Geographic availability including cross-border |
| 11 | FAQs | 5–8 real buyer questions (`FAQPage` schema) |
| 12 | Download | Capability statement PDF for this service |
| 13 | **Quote CTA** | Service-aware form, pre-filled with this service |
| 14 | Related services | 3 genuinely complementary services — not arbitrary, and never off-site |

**This structure applies to all ten services.** Where a service genuinely differs — Loading & Haulage is problem-led and works well that way — sections may be reordered, but 5, 8, 11 and 13 are mandatory everywhere.

### 11.3 Equipment catalogue `/equipment` and `/equipment/[category]/[machine]`

**Catalogue:** filter sidebar (category, capacity range, application, availability, operator included); card grid; sort; result count; filters reflected in the URL for shareability and indexability; empty state offering a "tell us what you need" enquiry.

**Machine page:** image gallery · name, manufacturer, model · **full specification table** · applications · availability · operator option · downloadable spec sheet · **enquiry form pre-filled with this machine** · related equipment · services using it.

### 11.4 Projects `/projects` and `/projects/[slug]`

**Index:** filter by service, sector, location; card grid; featured project.
**Case study:** hero image · client, sector, location, duration · **The challenge** · **Our approach** · **The outcome** with metrics · services and equipment used (linked) · image gallery including before/after · testimonial · CTA *"Have a similar project?"*.

### 11.5 About `/about` + sub-pages

Story with a milestone timeline (2007 → today) · leadership grid · values with real explanations (not five bare one-word headings) · transformation and B-BBEE with certificate · **Safety & SHEQ** with policy, statistics, certifications, safety file download · sustainability with policy and measurement.

### 11.6 Procurement `/procurement` ★ highest-value new page

Everything a vendor-onboarding process needs, in one place: company registration and legal entity details · B-BBEE certificate with verification agency and expiry · tax clearance · insurance certificates · SHEQ documentation and safety file · banking details (on request) · company profile PDF · supplier registration enquiry form · named procurement contact.

The audit found a procurement manager cannot begin vendor onboarding from the current site at all. This page is the single clearest gap between Phatsema and its established competitors.

### 11.7 Careers `/careers`

Employer-brand hero · **live vacancies only** (auto-expiring, with `JobPosting` schema) · full role detail · **application form with CV upload and automated acknowledgement** · life at Phatsema · apprenticeships and training · local employment commitment (the existing CLO/ward-letter guidance is good practice and is retained) · talent-pool registration when no roles are open.

### 11.8 Community `/community`

Impact summary with aggregate metrics · filterable initiative cards (dated, partner-named, with impact figures) · local employment and skills development · **partnership enquiry form** · downloadable social-performance summary for clients' SLP teams.

The existing CSI content is the most authentic material on the site. It is restructured, quantified and given a CTA — not rewritten.

### 11.9 Contact `/contact`

Multiple contact modes as equal options · **tappable phone numbers** · WhatsApp · department and named contacts · 24/7 operational line (if genuinely staffed) · general enquiry form · map with directions and gate/delivery instructions · office hours · full address.

**One authoritative NAP.** The audit found three different phone numbers across the site with no explanation. One switchboard number plus clearly labelled department contacts.

### 11.10 Quote `/quote` — see §12

---

## 12. Conversion architecture

The commercial core of the project. The audit's finding was blunt: **nine service pages, zero working enquiry paths.**

### 12.1 Persistent conversion layer

Present on every page, every breakpoint:

- **Header:** *Request a Quote* (primary button) + tappable phone.
- **Mobile (<1024px):** fixed bottom bar — Call · WhatsApp · Get a Quote.
- **Every service page:** service-aware quote CTA at section 13, plus a mid-page inline CTA on long pages.
- **Every equipment page:** machine-specific enquiry.
- **Footer:** full contact block with tappable numbers.

**Every phone number sitewide is a `tel:` link.** Zero currently exist.

### 12.2 The quote engine

A four-step progressive form. Twelve fields on one screen suppress completion; the same twelve across four short steps do not.

**Step 1 — What do you need?**
Service required (pre-filled from context) · equipment type (conditional) · brief description.

**Step 2 — Where and when?**
Project location (town/province) · start date · duration · cross-border (yes/no, conditional).

**Step 3 — Scope** *(conditional on service)*
Material type and estimated volume (crushing, screening, haulage) · load dimensions and mass (lowbed) · drawing upload (steel, projects) · machine hours and condition (rebuilding) · operator required (plant hire).

**Step 4 — About you**
Company name · contact name · email · phone · role · supporting documents · how you found us.

**Rules:**
- Progress indicator throughout; back navigation preserves entered data.
- **"I'd rather talk to someone"** escape hatch to Call/WhatsApp on every step.
- Auto-save to session storage against accidental loss.
- Spam protection: invisible CAPTCHA plus honeypot plus server-side rate limiting. The current form has none.
- File upload: PDF, DWG, JPG, PNG, XLSX; 10 MB per file; virus-scanned; POPIA-compliant retention.
- Full keyboard operability and screen-reader support.

**On submission:**
1. On-screen confirmation with a **reference number**.
2. Immediate email acknowledgement stating the response SLA.
3. Internal routing to the correct service owner.
4. CRM record with full context and source attribution.
5. Analytics conversion event with service, source and value band.

### 12.3 Secondary conversion paths

| Path | Purpose | Capture |
|---|---|---|
| Company profile download | Procurement's most-requested document | Email + company (gated) |
| Service capability statements | Service-specific qualification | Email (gated) |
| Equipment spec sheets | Technical evaluation | Ungated — build trust |
| Newsletter | Nurture | Email, POPIA consent |
| Career application | Recruitment | Full application + CV |
| Partnership enquiry | Community | Organisation + proposal |
| WhatsApp | Immediate, low-friction | Direct conversation |

**Rationale on gating:** spec sheets stay ungated because technical buyers resent gates on data they need to evaluate fit, and ungated specs are also what AI search engines cite (§14.3). The company profile is gated because a download signals genuine procurement intent worth capturing.

### 12.4 Response commitments

Publish and honour: quote requests within 1 business day · general enquiries within 1 business day · urgent breakdown support via the 24/7 line · career applications acknowledged immediately, outcome within 14 days.

**Only publish an SLA Phatsema will meet.** An unmet published commitment is worse than none.

---

## 13. The evidence system

The audit's core finding restated: Phatsema asserts credibility and never demonstrates it. This section defines what must be gathered. **It is the critical path of the whole project** — design and build can proceed in parallel, but the site cannot launch without this content.

| Evidence | Required for | Owner | Status |
|---|---|---|---|
| B-BBEE certificate (agency, number, expiry) | Home, About, Procurement | Phatsema | **To supply** |
| Company registration and tax clearance | Procurement | Phatsema | **To supply** |
| Insurance certificates | Procurement | Phatsema | **To supply** |
| SHEQ certification | Safety, Procurement | Phatsema | **To confirm exists** |
| Safety statistics (LTIFR/DIFR, period) | Home, Safety, Services | Phatsema | **To confirm exists** |
| Fleet inventory with specifications | Equipment catalogue | Phatsema | **Critical path** |
| 6–10 case studies with client permission | Projects, Services | Phatsema + agency | **Critical path** |
| Verified statistics (projects, clients, employees, years) | Home, About | Phatsema | **To verify — current figures contradict** |
| Client testimonials with permission | Home, Projects | Phatsema | **To supply** |
| Operating countries with evidence | Home, About | Phatsema | **To confirm** |
| Leadership details and portraits | About | Phatsema | **To supply** |
| Professional photography | Sitewide | Commission | **To commission** |
| Company profile PDF | Procurement, Home | Agency + Phatsema | **To produce** |

**Design rule:** where evidence cannot be supplied, the section is removed — not filled with a claim. A shorter, wholly credible site outperforms a longer one carrying unsupported assertions. The audit found "1K+ Happy Clients" on a company of roughly 100 employees; that figure invites scepticism about every other number on the page.

---

## 14. SEO and search visibility

### 14.1 Immediate corrections carried into the build

- **Remove the sitewide `nofollow`.** Every main page currently carries `nofollow, noarchive, index` — suppressing the site's own internal link equity. New default: `index, follow`.
- **Add `Sitemap:` to `robots.txt`.** Currently absent.
- **Unique title and meta description per page.** Home, About and Customer References currently share one title; CSI, Privacy and the blog post have empty descriptions.
- **`lang="en-ZA"`**, not `en-US`.
- **Full 301 redirect map** (§4.2), including cross-domain from the retired mining site.

### 14.2 Structured data

The current site has one JSON-LD block. Required:

| Schema | Where |
|---|---|
| `Organization` | Sitewide, with `sameAs` social profiles |
| `LocalBusiness` | Contact — full NAP, hours, geo, service area |
| `Service` | Each service page |
| `Product` / `Offer` | Each equipment page |
| `BreadcrumbList` | Every page below top level |
| `JobPosting` | Every vacancy — unlocks Google Jobs for artisan recruitment |
| `FAQPage` | Service page FAQs |
| `Article` | News posts |
| `ImageObject` | Project and equipment imagery |

### 14.3 AI search and answer-engine visibility

By 2026 a meaningful share of B2B supplier discovery begins in an AI assistant rather than a results page. Being *cited* matters alongside being *ranked*. What earns citation is specific, extractable, attributable fact — which is exactly what the audit found missing.

**Design and content implications:**

- **Specifications in semantic HTML tables**, not images or `<div>` grids. Machine-extractable data is citable data.
- **A clear factual answer near the top of each page** — the "at a glance" block on service pages serves both a scanning human and an extracting model.
- **FAQ sections written as genuine question-and-answer pairs** using the language buyers actually use.
- **Entity clarity:** consistent company name, address and identifiers sitewide, reinforced by `Organization` schema. The current three-domain, three-phone-number inconsistency actively confuses entity resolution.
- **Ungated technical data.** Content behind a form cannot be cited. This is the strongest argument for keeping spec sheets open.
- **Explicit, dated, attributed claims.** "Level 1 B-BBEE, verified by [agency], valid to [date]" is citable; "proudly Level 1 B-BBEE" is not.
- **`llms.txt`** at the root summarising the site's structure and key facts for model consumption — low cost, emerging convention.
- Crawler access permitted in `robots.txt` unless Phatsema decides otherwise; **note that `noarchive` currently set sitewide works against citation** and should be removed unless deliberate.

### 14.4 Content and keyword architecture

One page owns one intent. No two pages compete — the current site has `/yellow-machinery/` competing with Plant Hire for equipment-hire queries.

| Intent | Owner |
|---|---|
| Plant hire South Africa | `/services/plant-hire` |
| Mining equipment hire | `/industries/mining` + `/equipment` |
| Lowbed / abnormal load transport | `/services/lowbed-transport` |
| Crushing and screening services | `/services/crushing-screening` |
| Machine rebuilding | `/services/machine-rebuilding` |
| Steel fabrication | `/services/steel-fabrication` |
| Material handling | `/services/material-handling` |
| Loading and haulage | `/services/loading-haulage` |
| Engineering / 4IR | `/services/engineering-4ir` |
| **Industrial services Brits / North West** | **New local page — currently no owner** |
| Individual machine types | `/equipment/[category]/[machine]` |

**No search-volume figures are quoted.** No keyword research tool was available for the audit, and none should be cited in a client proposal without one. Keyword research is a Phase 2 task.

### 14.5 Local SEO

Consistent NAP sitewide (one address, one primary number) · `LocalBusiness` schema · embedded map · Google Business Profile claimed, linked and populated · a dedicated Brits/North West service-area page · location signals in metadata.

---

## 15. Accessibility specification

**Target: WCAG 2.2 Level AA, fully.** The audit confirmed 9 Level A and 8 Level AA failures on the current site, most inherited from Divi. Accessibility is an acceptance criterion, not a review stage.

### 15.1 Requirements

| Area | Requirement | Fixes audit finding |
|---|---|---|
| **Zoom** | No `maximum-scale`, no `user-scalable=0`; usable to 400% zoom | Zoom currently disabled sitewide (1.4.4) |
| **Contrast** | All pairs verified; scrims mandatory over imagery | Hero eyebrow illegible (1.4.3) |
| **Text spacing** | Body line-height ≥1.6; layout survives user overrides | Current ratio 1.19 (1.4.12) |
| **Landmarks** | `<header>`, `<nav>`, `<main>`, `<footer>` on every page | No `<main>` anywhere (4.1.2) |
| **Headings** | One H1, no skipped levels, no empty headings | H4→H1→H2→H6 with empty H2s (1.3.1) |
| **Keyboard** | Everything operable; logical order; no traps | Dropdown and mobile menu inoperable (2.1.1) |
| **Focus visible** | 3px ring, 2px offset, never suppressed | 10 `outline:none` rules (2.4.7) |
| **Focus not obscured** | Sticky header must not cover the focused element | New — WCAG 2.2 SC 2.4.11 |
| **Target size** | 44×44px minimum (exceeds the 24px SC 2.5.8 floor) | 15 targets below 24px (2.5.8) |
| **Link purpose** | Descriptive accessible names | Five identical "Follow" links (2.4.4) |
| **Skip link** | Skip to main content, first in tab order | None present (2.4.1) |
| **Alt text** | Meaningful on informative images; `alt=""` on decorative | Filenames used as `title`; CSS backgrounds carry none (1.1.1) |
| **Form labels** | Persistent visible labels | Placeholder-only (3.3.2) |
| **Error handling** | Inline, linked, announced, non-colour-dependent | No validation at all (3.3.1) |
| **Redundant entry** | Don't re-ask for data already given | New — WCAG 2.2 SC 3.3.7 |
| **Motion** | `prefers-reduced-motion` honoured; content never hidden pending animation | Content stuck at `opacity: 0` (1.3.1) |
| **Language** | `lang="en-ZA"` | Currently `en-US` (3.1.1) |

### 15.2 Testing gates

Automated (axe-core in CI, blocking) · manual keyboard traversal of every template · screen-reader testing (NVDA/Windows, VoiceOver/macOS+iOS) · 400% zoom · 200% text-only · `prefers-reduced-motion` · `prefers-contrast: more` · real-device testing at 375/768/1024/1440px.

**No page ships with a known Level A or AA failure.**

---

## 16. Performance specification

### 16.1 Core Web Vitals targets

| Metric | Target | Current site |
|---|---|---|
| **LCP** | < 2.0s (mobile 4G) | Not measured; 13.6 MB video + ~1.3s TTFB make this very unlikely |
| **INP** | < 200ms | Not measured |
| **CLS** | < 0.1 | Not measured; no explicit image dimensions |
| **TTFB** | < 500ms | **~1,300ms confirmed** |
| **FCP** | < 1.5s | — |

### 16.2 Budgets (enforced in CI — build fails on breach)

| Resource | Budget | Current |
|---|---|---|
| HTML | < 30 KB | — |
| CSS | **< 50 KB** | **~1,222 KB decoded** |
| JavaScript (initial) | **< 150 KB** | **~579 KB** |
| Fonts | < 100 KB (2 variable, self-hosted) | External Google Fonts |
| LCP image | < 150 KB | — |
| Total page (initial) | **< 800 KB** | — |
| Self-hosted video | **< 2 MB** | **13.6 MB confirmed** |
| Requests (initial) | < 40 | 31 |

### 16.3 Techniques

Static generation for all content pages; ISR for frequently updated types · AVIF/WebP with `srcset` and explicit dimensions · lazy-load everything below the fold except the LCP image · self-hosted variable fonts, `font-display: swap`, preloaded · route-based code splitting · CDN with edge caching · **no third-party script before consent** — the current homepage loads a YouTube iframe and external Google Fonts before any consent step · video poster-first, loaded on interaction.

### 16.4 Security and privacy

HTTPS with HSTS · full header set (CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy) — **currently unverified and requires audit** · form CAPTCHA, honeypot and rate limiting · virus scanning on uploads · POPIA-compliant cookie consent with granular control · privacy-respecting analytics · POPIA-compliant data retention on CVs and quote attachments.

---

## 17. Measurement

**Install analytics on the current site before the rebuild begins.** The audit could not positively identify any analytics. Without a baseline, the rebuild's value cannot be demonstrated — and the argument for the investment rests on being able to show the difference.

**Primary conversion metrics:** quote requests (by service, by source) · phone taps · WhatsApp initiations · company profile downloads · spec sheet downloads · career applications.

**Quality metrics:** quote-form completion rate by step (identifies drop-off) · lead-to-qualified-lead ratio · time to first response · enquiry-to-quote and quote-to-win conversion.

**Experience metrics:** Core Web Vitals field data · bounce rate by template · scroll depth on service pages · internal search terms (surfacing unmet demand) · device and network split.

**Reporting:** monthly dashboard covering enquiry volume and quality by service and channel, with year-on-year comparison once a baseline exists.

---

## 18. Governance and maintainability

The most likely failure mode is not technical. It is delivering a site so developer-dependent that CSI stories stop being posted and vacancies expire unnoticed — **which has already happened on the current site.**

**Requirements:**

- Every content type in §10 is editable by a non-technical user without developer involvement.
- Vacancies expire automatically from `closingDate`.
- Certificates flag in the CMS 60 days before expiry.
- Image upload handles optimisation and format conversion automatically.
- Preview before publish on every content type.
- A written style guide embedded in CMS field help (spelling convention, company-name usage, claim substantiation rule).
- **Acceptance test: a named Phatsema staff member independently publishes a vacancy, a CSI initiative and a case study — unaided — before launch sign-off.**

**Ownership:** a named content owner at Phatsema; quarterly content review; annual certificate and credential refresh; monthly analytics review.

---

## 19. Delivery phases

| Phase | Scope | Dependency |
|---|---|---|
| **0 — Stop the leak** *(days)* | Fix broken `mailto` links; add `tel:` links; unpublish `/customer-references/`; remove the expired vacancy; correct the sitewide `nofollow`; compress the homepage video; install analytics | None — do immediately on the current site |
| **1 — Foundation** | Design system, tokens, component library, IA sign-off, content model, CMS setup | Phase 0 |
| **2 — Evidence gathering** | Fleet data, case studies, certifications, safety data, statistics verification, photography commission | **Phatsema-dependent — critical path, start in parallel with Phase 1** |
| **3 — Core build** | Home, Services (×10), Equipment catalogue, Quote engine, Contact | Phases 1 & 2 |
| **4 — Depth** | Projects, Industries, About suite, Safety, Procurement | Phase 3 |
| **5 — Human** | Careers with applications, Community, News | Phase 4 |
| **6 — Launch** | Redirects, structured data, accessibility audit, performance validation, CMS training, cutover | All |
| **7 — Optimise** | Keyword research, content expansion, conversion testing, quarterly review | Post-launch |

**Phase 2 is the risk.** Design and build can proceed on schedule; the site cannot launch without evidence. Begin gathering it at kickoff, not at build completion. Assemble a beautiful site with nothing real to put in it and the project fails at the last step.

---

## 20. Acceptance criteria

The build is complete when all of the following are true.

**Conversion**
☐ Every phone number sitewide is a working `tel:` link
☐ Zero broken or misrouted `mailto` links
☐ Quote engine functional, spam-protected, routing correctly, with reference numbers
☐ Mobile action bar present on all pages below 1024px
☐ Confirmation and email acknowledgement working with a stated SLA
☐ Analytics recording all conversion events with source attribution

**Evidence**
☐ Every published statistic is verifiable and carries a qualifier
☐ B-BBEE certificate published with agency and expiry
☐ Minimum 6 case studies live with client permission on file
☐ Equipment catalogue populated with real specifications
☐ Procurement pack complete and downloadable
☐ No unsupported claim anywhere on the site

**Accessibility**
☐ Zero axe-core violations across all templates
☐ WCAG 2.2 AA verified by manual audit
☐ Full keyboard operability on every template
☐ Screen-reader tested on NVDA and VoiceOver
☐ Zoom to 400% usable
☐ All contrast pairs verified against the token table

**Performance**
☐ All Core Web Vitals targets met on mobile 4G
☐ All resource budgets met, enforced in CI
☐ No self-hosted video above 2 MB
☐ Security headers implemented and verified

**SEO**
☐ Full 301 redirect map live and tested, including cross-domain
☐ Unique title and meta description on every page
☐ Structured data validated for all specified types
☐ `robots.txt` with sitemap directive; XML sitemap complete
☐ Zero orphaned indexable pages
☐ `index, follow` sitewide

**Maintainability**
☐ Every content type editable without a developer
☐ Vacancies auto-expire; certificates flag before expiry
☐ A Phatsema staff member has independently published three content items unaided
☐ Style guide embedded in the CMS

---

## 21. Open decisions

These require Phatsema input before or during Phase 1. Several are carried forward from the audit and remain unresolved.

1. **Is `info@phatsema-mining.co.za` monitored?** If not, service-page enquiries have been vanishing entirely — which changes the business case materially.
2. **Can the four headline statistics be substantiated?** 598 projects, 1K+ clients, 100+ employees, 18 years. The "1K+" figure appears erroneous, and "18 years" contradicts the stated 2007 founding.
3. **Is the B-BBEE certificate current and publishable?**
4. **Does usable fleet data exist internally?** This is the critical-path dependency for the equipment catalogue.
5. **Are there safety statistics and SHEQ certifications to publish?** If not, the Safety page must be scoped down honestly rather than padded.
6. **Which clients will consent to being named?**
7. **Confirm the mining consolidation.** This specification assumes retirement of `phatsemamining.co.za`; the redirect strategy depends on it.
8. **How mature is the 4IR capability?** The audit found the biggest claim on the thinnest page. Substantiate or reposition.
9. **Is there capacity to publish regularly?** Determines whether News is an editorial platform or a light updates feed.
10. **Who owns content day to day?**
11. **Existing professional photography, or commission?** Meaningful budget line.
12. **What response SLA will Phatsema actually meet?** Only publish a commitment that will be honoured.
13. **Is hire pricing ever transactable online, or is enquiry-to-quote the permanent model?** This specification assumes the latter.

---

## Appendix A — Design decision rationale

**Why amber as the action colour.** The existing palette is entirely navy and steel — monochromatic and low in hierarchy, which is part of why the current site's CTAs disappear. Amber is drawn from the sector's own visual language (plant machinery, hi-vis, hazard marking), sits complementary to navy, and — critically — `navy-900` on `amber-500` measures **8.46:1**, comfortably AAA. It gives the site a single unambiguous "this is the action" signal.

**Why amber is restricted to surfaces.** `amber-500` as text on white measures **2.03:1** — a clear failure. Rather than leave this to be discovered mid-build, it is documented as a prohibition with `amber-800` (5.02:1) specified as the compliant alternative for amber-coloured text.

**Why the type scale tops out at 72px.** Larger display type reads as consumer marketing. 72px is confident without theatrical — the register of an equipment manufacturer's brochure, not a startup landing page.

**Why no count-up animation on statistics.** Three reasons: the current implementation renders blank until scroll animation fires; JavaScript-dependent content is invisible to crawlers and AI extractors; and animated numbers imply the number is the point, when the *qualifier* is the point. "598 projects completed (2007–2026)" persuades; "598" counting up does not.

**Why spec sheets are ungated.** Technical buyers resent gates on evaluation data, ungated specs earn AI-search citation, and the gate belongs on the company profile — where a download genuinely signals procurement intent.

**Why content must never be hidden pending animation.** Not a stylistic position. The audit confirmed two Steel Services cards permanently stuck at `opacity: 0`, invisible to every visitor. Published content that cannot be seen is the most avoidable failure on the current site.

---

## Appendix B — Audit finding coverage

Every Critical and High finding from the discovery audit, mapped to its response here.

| Audit finding | Response |
|---|---|
| Broken hero `mailto` on 13 pages | §12.1 persistent conversion layer; Phase 0 |
| Service CTAs to foreign domain | §12.1; §21 open decision 1 |
| Broken footer email link | §12.1; Phase 0 |
| Zero `tel:` links | §12.1; §20 acceptance |
| `/customer-references/` privacy exposure | §4.1 removed; §8.7 permissioned testimonials |
| Zoom disabled sitewide | §15.1 |
| Sitewide `nofollow` | §14.1 |
| No form spam protection | §12.2 |
| Expired vacancy | §10 auto-expiry; §18 |
| Spelling errors | §5.3 voice; §18 style guide in CMS |
| Privacy Policy names wrong entity | §4.1 legal section |
| Yellow Machinery orphan | §4.1 consolidated; §4.2 redirect |
| 13.6 MB video | §16.2 budget; §8.6 |
| Analytics possibly absent | §17; Phase 0 |
| Unsupported statistics | §8.2 stat card rule; §13 |
| B-BBEE unevidenced | §11.1, §11.6, §13 |
| No safety content | §11.5 Safety page; §13 |
| No case studies | §11.4; §13 |
| No procurement documentation | §11.6 |
| No equipment specifications | §11.3; §8.3 |
| CEO copy describes wrong business | §5.3; §11.5 |
| No company profile download | §12.3; §13 |
| CSI no metrics or CTA | §11.8 |
| 4IR thinnest vs biggest claim | §21 open decision 8 |
| Three phone numbers | §11.9 single NAP |
| Generic virtue bullets | §2.3 principle 1; §11.2 |
| No local landing page | §14.4 |
| Contact form no qualification | §12.2 quote engine |
| "Solutions" dead link | §4.3 real hub page |
| Menus keyboard-inaccessible | §8.5; §15.1 |
| Focus outlines suppressed | §8.1; §15.1 |
| No `<main>`; broken headings | §15.1 |
| Tap targets below minimum | §8.1; §7.5 |
| Hero eyebrow illegible | §7.7 mandatory scrim |
| No breadcrumbs | §4.3; §8.5 |
| Footer lists 7 of 9 services | §4.3 all ten |
| Careers email-only | §11.7 |
| No `JobPosting` schema | §14.2 |
| Cookies without consent | §16.4 |
| Content stuck at `opacity: 0` | §7.8 rule 1; Appendix A |
| Mobile behaviour unverified | §7.5 device-lab acceptance gate |
| Heavy CSS/JS | §16.2 budgets |
| ~1,300ms TTFB | §16.1, §16.3 |
| Security headers unverified | §16.4 |
