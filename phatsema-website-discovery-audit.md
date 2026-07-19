# Phatsema Projects & Supplies — Website Review & Modernisation Discovery

**Site audited:** https://phatsema.com/
**Date of audit:** 19 July 2026
**Phase:** Research, discovery and planning only. No redesign, no code, no implementation.
**Platform detected:** WordPress 7.0.2 running the Divi theme/builder (Elegant Themes), version 2.5.63 assets.

### How to read this document

Every finding is marked as one of:

- **[Confirmed]** — directly observed on the live site, with the evidence quoted.
- **[Assumption]** — a reasonable inference that has *not* been verified and must be checked with Phatsema before it appears in a client-facing proposal.

Nothing in this document invents a client, a certification, a project or a statistic. Where the site makes a claim we cannot verify, it is flagged as a claim to be substantiated by Phatsema — not repeated as fact.

---

## 1. Executive summary

Phatsema Projects & Supplies is, on the evidence of its own copy, a substantial operator: founded 2007, Level 1 B-BBEE, 100% black-owned, headquartered in Brits with a stated footprint into Zambia, Zimbabwe, Mozambique and Namibia, running nine service lines from steel fabrication to 4IR engineering. The website does not carry that weight. It reads as a competent small-business template that happens to describe a large industrial company.

The single most damaging discovery is not visual. **The primary call-to-action button on every page of the website is a broken email link.** The hero button labelled "Get In contact" points to `mailto:infophatsema.co.za` — the `@` is missing. A procurement manager who clicks it gets an error or an empty compose window, and leaves. This has been live long enough to appear on all thirteen public pages. Alongside it, the footer's second email link points to `mailto:ebo@phatsema.co.za` while displaying `lebo@phatsema.co.za`, and every service page's secondary CTA sends enquiries to `info@phatsema-mining.co.za` — a *different company's domain*. The phone number is never a clickable `tel:` link anywhere on the site, so mobile visitors cannot tap to call.

The net effect: **a site with nine service pages has, in practice, one working enquiry path** — a three-field contact form with no required fields, no spam protection, and no way to indicate which service, machine or location the enquiry concerns. For a business whose deals are equipment hire and project contracts, this is the entire commercial problem in one sentence.

Beyond conversion, three structural issues stand out.

**Credibility is asserted, never evidenced.** The About page counters claim 598 completed projects and "1K+" happy clients. There is not one named client, one case study, one project photograph with a location, one certification logo, one safety statistic or one downloadable company profile anywhere on the site. Meanwhile an orphaned page at `/customer-references/` — reachable via the XML sitemap but absent from navigation — publishes three individuals' personal mobile numbers with no company names and no context. That page is a POPIA exposure and a credibility liability at the same time.

**The service pages do not sell.** Nine pages share one template: a hero, four or six unillustrated bullet cards, an autoplaying WhatsApp-sourced video, an optional "Why Work With Phatsema" strip of generic virtues, and a related-services carousel. No equipment specifications. No fleet list. No tonnages, capacities, reach or model names — with one honourable exception, Steel Services, which lists actual machinery ("Laser 4M X 2M BED", "Bending Press 5M LONG") and is by some distance the most credible page on the site. That page shows what the others should look like.

**Content quality undermines technical authority.** The About page contains "tailored to their **nees**" and "committed to a **zero-hars** environment". The Careers page advertises "Qualified Mechanics **posistion**" for a role that closed on 14 July 2026 — five days before this audit. The Privacy Policy refers to "Phatsema Mining" twice on a Phatsema Projects & Supplies website and lists a third, different phone number. On Steel Services, Plasma Cutting and Profile Cutting carry word-for-word identical descriptions, and the Bending and Rolling descriptions are swapped. For a company asking a mine to trust it with a rebuild contract, these details read as carelessness.

**What should be preserved.** The brand mark and navy/steel palette are appropriate and should not be discarded. The nine-service architecture is genuinely differentiating and correct. The CSI page has real, dated, specific, warmly written stories with named partners — it is the most authentic content on the site and deserves better presentation, not replacement. Steel Services' machinery list is the right model. The WhatsApp floating widget is a smart, regionally appropriate conversion channel. The mission and vision statements are serviceable. The Careers page structure (requirements, duties, how to apply, local-community preference) is sound and shows real HR process.

**Our recommendation.** There is a strong case for a full rebuild, but the case must be made on business grounds rather than on the age of the technology. Two things should happen in sequence. First, an urgent patch on the existing WordPress site — fix the broken mailto links, add `tel:` links, take down or repurpose `/customer-references/`, correct the typos and remove the expired vacancy. That is a few hours of work and it stops active revenue leakage immediately. Second, a properly scoped rebuild whose central purpose is not aesthetics but **evidence**: equipment specifications, project case studies, certifications, safety record, and a service-aware quote-request workflow. A React/Next.js stack is well suited to this, and section 18 sets out which parts of it are genuinely warranted and which would be adopted for their own sake.

**A note on scope.** The "Mining" item in the main navigation points off-site to `phatsemamining.co.za`. Phatsema has indicated this is an older site and it has been excluded from the audit. Its presence in the navigation is nevertheless treated here as an information-architecture and brand-coherence finding, because visitors experience it as part of this website.

---

## 2. Existing website sitemap

Discovered by crawling the primary navigation, the Solutions dropdown, all footer links, in-page CTAs, related-service cards, and by parsing `https://phatsema.com/sitemaps.xml` (which redirects from `/sitemap.xml`).

**Total public pages: 13 on phatsema.com** (11 in navigation, 2 orphaned), plus 1 blog post and 1 off-site domain linked from the main menu.

| # | Page | URL | Primary purpose | Intended audience | In nav? | In sitemap? |
|---|------|-----|-----------------|-------------------|---------|-------------|
| 1 | Home | `/` | Introduce the company and route to services | All visitors | Yes | Yes |
| 2 | About Us | `/about-us/` | Establish history, values, scale, leadership | Procurement, partners, candidates | Yes | Yes |
| 3 | Projects & Supplies | `/projects-supplies-2/` | Manufacturing & supply offering | Mining/construction buyers | Yes (Solutions) | Yes |
| 4 | Engineering for 4IR | `/engineering-for-4ir/` | Automation/IoT offering | Engineering managers | Yes (Solutions) | Yes |
| 5 | Machine Rebuilding | `/machine-rebuilding/` | Equipment refurbishment offering | Plant/maintenance managers | Yes (Solutions) | Yes |
| 6 | Crushing & Screening | `/crushing-screening/` | Material processing offering | Mining/civils | Yes (Solutions) | Yes |
| 7 | Mining | `https://phatsemamining.co.za/` | **Off-site** — separate legacy domain | Mining clients | Yes (Solutions) | No (external) |
| 8 | Lowbed Hiring | `/lowbed-hiring/` | Abnormal-load transport offering | Logistics/plant managers | Yes (Solutions) | Yes |
| 9 | Steel Services | `/steel-services/` | Fabrication offering | Engineering/projects buyers | Yes (Solutions) | Yes |
| 10 | Plant Hire & Material Handling | `/plant-hire-material-handling-2/` | Equipment hire offering | Site/project managers | Yes (Solutions) | Yes |
| 11 | Loading & Haulage | `/loading-haulage/` | Haul-cycle services offering | Mine operations managers | Yes (Solutions) | Yes |
| 12 | Career Page | `/career-page/` | Advertise vacancies | Job seekers | Yes | Yes |
| 13 | CSI | `/csi/` | Community investment record | Community, clients, SLP stakeholders | Yes | Yes |
| 14 | Newsletter | `/newsletter/` | Blog/news index | Clients, industry | Yes | Yes |
| 15 | Contact Us | `/contact-us/` | Capture enquiries | All | Yes | Yes |
| 16 | Privacy Policy | `/privacy-policy/` | Legal/POPIA notice | All | Footer only | Yes |
| 17 | **Customer References** | `/customer-references/` | **Orphaned** — three personal phone numbers | Unclear | **No** | **Yes** |
| 18 | **Yellow Machinery** | `/yellow-machinery/` | **Orphaned** — Phatsema *Mining* branded page | Unclear | **No** | **Yes** |
| 19 | Networking Event post | `/2025/04/11/what-a-night.../` | Single blog post, Apr 2025 | Industry | Via Newsletter | Yes |

### Per-page detail

**Home** — Main sections: hero with headline and intro paragraph; "Services" grid of 8 text-only cards; Our Mission; Our Vision; a self-hosted MP4; an embedded YouTube video; footer. Primary CTA: "Get In contact" (**broken mailto**). Links to: all 8 on-site service pages, About, Contact, Newsletter, Privacy Policy, 5 social profiles. Missing: statistics, client logos, project portfolio, testimonials, safety messaging, geographic map, downloadable profile.

**About Us** — Main sections: hero; Our Values (one dense paragraph plus five one-word headings — Respect, Accountability, Innovation, Safety, Efficiency — with no accompanying text); two company-overview paragraphs; "Our Story" MP4; four animated counters (18 / 598 / 1K+ / 100+); "Meet our CEO" with photo, LinkedIn link and a four-paragraph statement. Primary CTA: "Get In contact" (**broken mailto**). Missing: full leadership team, timeline, certifications, B-BBEE certificate, accreditations, offices/branches.

**Contact Us** — Main sections: hero; a 3-field contact form (Name, Email Address, Message); phone, email and physical address blocks. Address given as *14 Prins Street, Brits Industrial, Brits, North West, South Africa*. Primary CTA: form Submit. Missing: map embed, `tel:` link, department routing, hours, service selector, file upload, response-time commitment.

**Career Page** — Main sections: hero; "Open Positions" / "Current opportunities"; one vacancy (Qualified Mechanics, Brits, Fixed Contract, **Closing: 14 July 2026 — expired**), with Requirements, General Duties, and How to apply. Primary CTA: "Apply for this role" → `mailto:hr@phatsema.co.za`. Missing: application form, employer-brand content, benefits, culture, training/apprenticeship pathway.

**CSI** — Main sections: "Corporate Social Investment" heading followed by six dated initiatives — 16 June Youth Day School Shoes Drive (with OG Molefe Foundation, Oratile Africa Foundation, Element Golf Academy); Chief Logistics Charity Golf Day (8 May 2026, SANDF, Thaba Tshwane); Educational Excursion (6 Nov 2025, Seroopata Primary School, Koplasing Petting Farm); Vipers 7's Rugby sponsorship (8 Nov 2025); a second Koplasing excursion write-up; Networking Golf Day with Liberty. Each is followed by a grid of WhatsApp-export photographs. **No CTA at all.** Meta description is **empty**; page title is the bare default "CSI - Phatsema Projects & Supplies".

**Newsletter** — A standard WordPress blog index containing exactly **one** post, from 11 April 2025, filed under "Uncategorized", authored by "Janine". No newsletter sign-up form despite the page name. Primary CTA: none.

**Privacy Policy** — Nine numbered sections, effective 24 February 2025. Refers to "**Phatsema Mining**" in sections 2 and 4. Contact block gives `tshepiso@phatsema.co.za` and **+27 82 851 9051** — a third phone number not used elsewhere on the site. Empty meta description.

**Customer References (orphaned)** — Contains only a heading "References" and three entries: *Bertus Van Der Merwe – Group COO, 082 467 2146*; *Leo Erlank – HOC, 082 633 5317*; *Eugene Viljoen – Group Legal, 063 751 0720*. No company names, no testimonial text, no context. Indexable. Duplicate meta title shared with Home and About.

**Yellow Machinery (orphaned)** — A **Phatsema Mining**-branded page on the Projects & Supplies domain. Tagline "Dust? Not on my shift!". Equipment offerings (Excavators, Backhoe Loaders, Bulldozers, Skid-Steer Loaders, Trenchers), Industries We Serve, Why Rent, a YouTube embed, and "Minimum contract term of 12 months". All CTAs point to `info@phatsema-mining.co.za`. Carries *Phatsema Mining*'s Facebook and LinkedIn links, not the parent company's. Indexable.

### Confirmed link and content defects

| Defect | Location | Evidence |
|---|---|---|
| Hero CTA missing `@` | **All 13 pages** | `href="mailto:infophatsema.co.za"` |
| Footer email link missing `l` | **All 13 pages** | Displays `lebo@phatsema.co.za`, links to `mailto:ebo@phatsema.co.za` |
| Service CTA points to a different domain | 6 service pages + Yellow Machinery | `mailto:info@phatsema-mining.co.za` |
| Zero clickable phone links | **Entire site** | 0 elements matching `a[href^="tel:"]` |
| Footer service list incomplete | **All pages** | Lists 7 of 9 services; omits Loading & Haulage and Mining |
| "Solutions" menu parent is a dead link | **All pages** | `<a href="#">` |
| Expired vacancy still published | Career Page | "Closing: 14 July 2026"; audit date 19 July 2026 |
| Duplicate meta title | Home, About, Customer References | All three use *"Phatsema Projects & Supplies – Engineering Africa's Future, One Project at a Time"* |
| Legacy `-2` URL slugs | 2 service pages | `/projects-supplies-2/`, `/plant-hire-material-handling-2/` |
| Empty meta descriptions | CSI, Privacy Policy, blog post | `meta-description:` blank |

---

## 3. Overall strengths

These are real and should survive any redesign.

1. **A genuinely differentiated service portfolio.** Nine integrated service lines — from steel fabrication through machine rebuilding to haulage — is a credible full-lifecycle industrial offering. Most competitors do one or two. This is the strategic asset and the site is right to lead with it.
2. **Clear, confident brand positioning.** "Engineering Africa's Future, One Project at a Time" is a good line: ambitious, regionally rooted, not generic. The 100% black-owned, Level 1 B-BBEE positioning is stated early and consistently — commercially essential in South African procurement.
3. **The CSI page is the site's most authentic content.** Six dated, specific initiatives with named partners, named schools, named individuals and real photographs. It reads like a company that actually does this work rather than one performing it. This is a substantial credibility asset that is currently buried and poorly presented.
4. **Steel Services demonstrates the right pattern.** It is the only page that lists actual equipment with actual dimensions — laser 4m × 2m bed, profile 10m × 2m bed, plasma 10m × 2m bed, plate rollers, 5m bending press, bevelling machine. A fabrication buyer can size their job against that. Every other service page should be rebuilt to this standard.
5. **Sensible, appropriate visual identity.** The navy/steel palette, the logo mark and the geometric watermark are professional and correct for the sector. The problem is application and consistency, not the identity itself.
6. **WhatsApp as a conversion channel.** A floating WhatsApp widget is exactly right for the South African industrial market, where a great deal of B2B enquiry genuinely starts there. It should be kept and made more prominent.
7. **Well-structured careers content.** The vacancy format — requirements, general duties, how to apply, plus an explicit local-community preference with CLO/ward-letter guidance — reflects real HR process and genuine SLP commitment. Worth keeping and systematising.
8. **The 4IR positioning is a differentiator.** Very few mid-size South African plant-hire and industrial-services firms position on automation, IoT and predictive maintenance. It is under-evidenced but strategically smart.
9. **Consistent, complete on-page metadata across service pages.** Every service page has a hand-written, distinct, benefit-led meta title and description. This is better than most sites of this type and should be carried forward.
10. **A real physical address and an established company history.** 14 Prins Street, Brits Industrial, and a 2007 founding date are concrete anchors that many competitors' sites lack.

---

## 4. Overall weaknesses

Ordered by commercial damage, not by ease of fixing.

1. **The primary conversion path is broken sitewide.** Broken hero mailto, broken footer mailto, service CTAs routed to another company's domain, and no tappable phone number. Enquiries are being lost right now.
2. **No evidence of anything.** No named clients, no case studies, no project photography with locations, no certifications, no safety statistics, no fleet list, no downloadable capability statement. The site asks to be believed rather than showing why it should be.
3. **Nine service pages that are difficult to distinguish.** Same template, same generic virtue bullets, minimal technical specificity. A procurement manager cannot determine capability, capacity or fit from any of them except Steel Services.
4. **Two orphaned pages, one of them a privacy exposure.** `/customer-references/` publishes three people's personal mobile numbers, indexable, with no company names — a POPIA risk and a credibility problem. `/yellow-machinery/` is a competitor-branded relic on the wrong domain.
5. **Brand incoherence between Projects and Mining.** Three domain variants in play — `phatsema.co.za` (email), `phatsemamining.co.za` (nav link), `phatsema-mining.co.za` (service-page CTAs) — plus a Mining-branded page on the Projects site and Mining social links in the footer of that page.
6. **Content errors that undercut technical authority.** "nees", "zero-hars", "posistion", "aBout Phatsema", duplicated and swapped service descriptions, an expired vacancy, a Privacy Policy naming the wrong company.
7. **Serious accessibility failures.** Zoom is disabled sitewide via the viewport meta tag; the dropdown menu and mobile menu toggle are not keyboard- or screen-reader-accessible; heading order jumps from H1 to H6; no `<main>` landmark; ten CSS rules suppress focus outlines.
8. **Heavy, unoptimised media.** A **13.6 MB** self-hosted MP4 on the homepage, JPEGs at 320–383 KB served without modern formats, roughly 1.2 MB of decoded CSS across six files, and a ~1.3 s server response time.
9. **Search visibility is actively suppressed.** Every main page carries `nofollow` in its robots meta tag, `robots.txt` contains no sitemap reference, and there is minimal structured data.
10. **Contradictory contact information.** Three different phone numbers across the site with no explanation of which is which, and two email addresses of which one is mistyped.
11. **Thin and stale content shells.** "Newsletter" contains one post from April 2025 and no sign-up form. Careers has one expired role. Neither justifies its place in the primary navigation as currently populated.
12. **No procurement-facing information whatsoever.** Nothing on vendor registration, company registration number, tax clearance, insurance, safety files, SHEQ policy or supplier onboarding — the exact documents a mine's procurement department needs before it can transact.

---

## 5. Page-by-page audit

Each page below follows the required structure: **Page purpose → What works well → What needs improvement → Recommended direction** (with problem, why it matters, proposed improvement, expected benefit and priority).

### 5.1 Homepage — `/`

**Page purpose.** Establish who Phatsema is within seconds, communicate the breadth of the nine service lines, build enough confidence to make a visitor either explore a service or make contact. The expected action is either clicking into a service or clicking "Get In contact".

**What works well.**
- The hero headline pairing — the "Engineering Africa's Future" eyebrow above the company name — establishes ambition and identity immediately.
- The intro paragraph does a lot of efficient work: plant hire, material handling, engineering, industrial services, 100% black-owned, Level 1 B-BBEE, headquartered in Brits. A visitor knows the essentials in one sentence.
- The eight-card services grid gives an honest picture of breadth, and each card's description is written in benefit terms rather than jargon.
- The hero photography — heavy yellow plant against a dramatic sky — is sector-appropriate and reasonably arresting.
- Mission and Vision statements are present, specific about sectors (mining, construction, civil works, engineering) and about Africa.

**What needs improvement.**
- *Visual hierarchy.* The eyebrow line is set in dark navy (`rgb(33, 53, 89)`) at 16px over a dark sky photograph — it is close to illegible. The H1 is 56px white and reads well, but the hierarchy between eyebrow, H1 and body is not doing its job.
- *Calls to action.* The one hero CTA is `mailto:infophatsema.co.za` — **broken**. There is no phone CTA, no quote CTA, no WhatsApp CTA in the hero. The eight "Learn More" links are the only working conversion paths above the footer.
- *Content clarity and repetition.* The card copy is duplicated verbatim on the service pages and again in the related-services carousels, so the same eight paragraphs appear many times across the site.
- *Missing sections.* No statistics, no client or partner logos, no project portfolio, no testimonials, no safety messaging, no explicit geographic footprint, no accreditations, no downloadable profile. Every one of these is standard on a credible industrial site.
- *Heading structure.* The order runs H4 → H1 → H2 → H6, skipping H3 and H5 entirely, and two H2 elements are empty.
- *Imagery.* The service cards carry no images at all; the section reads as a wall of text. Elsewhere the site relies on stock photography (`pexels-*.jpg` filenames) alongside WhatsApp exports.
- *Performance.* The self-hosted homepage MP4 is 13.6 MB. A YouTube iframe loads on the same page.
- *Footer.* The "Products & offerings" column lists only 7 of the 9 services and the right-hand region is visually empty.

**Recommended direction.**

| # | Problem | Why it matters | Proposed improvement | Expected benefit | Priority |
|---|---------|----------------|----------------------|------------------|----------|
| H1 | Hero CTA is a broken mailto | The main conversion button on the site's most-visited page does nothing | Replace with a working primary action ("Request a Quote") plus secondary tappable phone and WhatsApp actions | Recovers enquiries currently lost at the first click | **Critical** |
| H2 | Eyebrow text is illegible against the hero photo | The positioning line — the strongest strategic message — is not read | Light type over a darkened image overlay, with contrast verified to WCAG AA | The brand promise actually lands | **High** |
| H3 | No proof anywhere on the homepage | Procurement managers scan for evidence of scale and reliability before reading anything else | Add a validated stats band, client/sector logos (with permission), 3–4 project cards, and a safety statement | Moves the site from claiming competence to demonstrating it | **Critical** |
| H4 | Service cards are text-only and repeat page copy | Nine identical-looking text blocks are hard to scan and hard to differentiate | Give each card a real project photograph from that service line and a one-line capability statement distinct from the page intro | Faster service discovery, less repetition | **High** |
| H5 | 13.6 MB homepage video | Punishes mobile visitors on metered data — a large share of the SA industrial audience | Compress and serve a poster-image-first player, or move to a hosted stream loaded on interaction | Materially faster load, lower bounce | **High** |
| H6 | Heading order skips levels; empty H2s | Screen-reader navigation and search parsing both degrade | Rebuild with a strict H1 → H2 → H3 outline and remove empty headings | Accessibility and SEO improvement | **Medium** |
| H7 | Footer service list is incomplete | Two service lines are invisible from the footer of every page | List all nine, or reorganise into a service mega-menu | Complete service discovery | **Medium** |

### 5.2 About Us — `/about-us/`

**Page purpose.** Convert curiosity into confidence: prove longevity, transformation credentials, scale, values and leadership.

**What works well.**
- The founding narrative is genuinely compelling — "began as a labour hire company and has since evolved into a multi-disciplinary industry leader" is a real, specific, differentiating story.
- Level 1 B-BBEE and 100% black ownership are stated plainly and early.
- The international footprint claim — Zambia, Zimbabwe, Mozambique, Namibia — is a strong differentiator for cross-border contracts.
- Naming the CEO, showing a photograph and linking a LinkedIn profile is more transparency than many competitors offer.
- The five values (Respect, Accountability, Innovation, Safety, Efficiency) are the right values for the sector.

**What needs improvement.**
- *Grammar and spelling.* "tailored to their **nees**" (needs) and "committed to a **zero-hars** environment" (zero-harm). The page heading is styled "**aBout** Phatsema Projects & supplies". On a page whose entire job is establishing credibility, these are costly.
- *Layout of the values section.* The values narrative is a single unbroken 90-word paragraph set in heading-level markup, followed by five bare one-word headings with no supporting text. The result reads as unfinished.
- *Unsupported statistics.* The counters render 18 / 598 / 1K+ / 100+ via JavaScript. **[Confirmed]** the values are present in the page markup and animate on scroll. **[Confirmed]** none is substantiated anywhere on the site. **[Confirmed]** "18 Years Established" contradicts "Established in 2007", which would be 19 years as at 2026.
- *Unverifiable "1K+ Happy Clients".* For a company of ~100 employees in heavy industry, a thousand-plus clients is implausible on its face and invites scepticism about the other three figures. **[Assumption]** that this number is a placeholder or a miscount rather than a deliberate claim — must be checked with Phatsema.
- *The CEO statement describes a different business.* It refers throughout to "an up-and-coming dust control and project and supplies **mining** company" — language carried over from Phatsema Mining. On a Projects & Supplies page it reads as copy-paste.
- *"Up-and-coming" undercuts the positioning.* A company founded in 2007 with an international footprint should not describe itself as up-and-coming.
- *Missing leadership depth.* One executive is shown. No operations director, no SHEQ manager, no engineering lead — the people a client actually deals with.
- *No certification evidence.* Level 1 B-BBEE is claimed but no certificate, verification agency or expiry date is shown. No ISO, no SHEQ accreditation, no professional body membership.
- *Image weight.* The CEO photograph is a 960×1280 WhatsApp export displayed at 320×427 — roughly three times the required resolution, and stylistically inconsistent with a corporate portrait.

**Recommended direction.**

| # | Problem | Why it matters | Proposed improvement | Expected benefit | Priority |
|---|---------|----------------|----------------------|------------------|----------|
| A1 | Spelling errors on the credibility page | Directly signals lack of care to the exact audience being courted | Full copy-edit; "nees" → "needs", "zero-hars" → "zero-harm", fix heading casing | Removes an unforced credibility loss | **Critical** |
| A2 | Statistics are unsupported and internally contradictory | Unverifiable numbers reduce trust in every other claim | Confirm each figure with Phatsema; publish only what can be stood behind; correct the years figure against the 2007 founding date | Defensible, more persuasive proof | **Critical** |
| A3 | B-BBEE Level 1 claimed without evidence | The single most commercially valuable credential is unsubstantiated | Display the certificate, verification agency and validity period; offer a PDF download | Directly supports procurement qualification | **Critical** |
| A4 | CEO statement is written for the mining business | Reads as recycled and confuses the two entities | Rewrite for Projects & Supplies; remove "up-and-coming" | Coherent, confident leadership voice | **High** |
| A5 | Values section is an unformatted block | The values do not register | Give each value its own short paragraph explaining how it shows up operationally | Values become meaningful rather than decorative | **High** |
| A6 | Only one leader shown | Clients want to know who runs operations and safety | Add a leadership section covering operations, engineering, SHEQ and commercial | Depth of management confidence | **Medium** |
| A7 | No company timeline | The 2007→today evolution is the best story and it is told in one sentence | Add a milestone timeline: founding, service-line launches, cross-border expansion, major contracts | Turns longevity into narrative proof | **Medium** |

### 5.3 Contact Us — `/contact-us/`

**Page purpose.** Capture an enquiry, or give a visitor a fast alternative route to a human.

**What works well.**
- The page exists, is easy to find in the primary navigation, and is not cluttered.
- All three core contact modes are present in principle — phone, email, physical address.
- The physical address is specific and real: 14 Prins Street, Brits Industrial.
- The "Let's Build Together" meta title is warm and on-brand.

**What needs improvement.**
- *Form design.* Three fields only — Name, Email Address, Message. **[Confirmed]** none carries a `required` attribute; the email field is `type="text"` rather than `type="email"`, so no browser validation or mobile email keyboard; there is **no CAPTCHA, honeypot or other spam protection** in the markup.
- *No enquiry qualification.* The form cannot capture which service, which equipment, which site, which dates, what duration or what volume. Every enquiry arrives as undifferentiated free text and requires a full qualifying call.
- *No file upload.* Clients cannot attach a scope of work, drawing, or tender document.
- *Phone is not clickable.* "012 023 1470" is plain text. **[Confirmed]** zero `tel:` links exist anywhere on the site.
- *No map.* **[Confirmed]** there is no iframe or map embed. For a site visit to a Brits industrial address, this matters.
- *Contradictory contact details.* The header and this page give 012 023 1470; the footer gives Lebo on +27 82 813 3562; the Privacy Policy gives +27 82 851 9051. Three numbers, no explanation.
- *"We Are open 24 hours"* in the footer is not credible for an office line and conflicts with a switchboard number.
- *No response commitment.* Nothing tells the visitor when they will hear back.
- *No department routing.* Sales, HR, accounts, procurement and site enquiries all land in one inbox.

**Recommended direction.**

| # | Problem | Why it matters | Proposed improvement | Expected benefit | Priority |
|---|---------|----------------|----------------------|------------------|----------|
| C1 | Phone number is not tappable | Mobile visitors — likely the majority — cannot call in one action | `tel:` links on every phone number sitewide, plus a sticky mobile call bar | Immediate lift in phone enquiries | **Critical** |
| C2 | Form has no spam protection | Unprotected WordPress forms attract heavy spam; real enquiries get lost in it | Add invisible CAPTCHA or honeypot plus server-side rate limiting | Protects the only working enquiry channel | **Critical** |
| C3 | Form captures no qualifying information | Sales cannot prioritise or route; every lead costs a discovery call | Rebuild as a service-aware quote request — service, equipment type, site location, dates, duration, volume, company, contact, attachments | Higher-quality leads, faster quoting | **Critical** |
| C4 | No field validation | Mistyped emails mean unreachable leads | `type="email"`, required attributes, inline accessible error messages | Fewer lost enquiries | **High** |
| C5 | Three contradictory phone numbers | Visitors do not know who to call; looks disorganised | Publish one switchboard number plus clearly labelled department or named contacts | Clarity and professionalism | **High** |
| C6 | No map or directions | Site visits and deliveries are harder to arrange | Embed a map with directions and delivery/gate instructions | Practical usefulness | **Medium** |
| C7 | No response-time commitment | Uncertainty suppresses form submissions | State a response SLA and honour it | Higher form completion | **Medium** |

### 5.4 Career Page — `/career-page/`

**Page purpose.** Attract and receive applications from skilled trades and professional staff, and demonstrate local-community commitment.

**What works well.**
- The vacancy format is thorough and professional: role, location, contract type, closing date, detailed requirements, general duties, and application instructions.
- The local-community preference — with explicit guidance about CLO letters, ward confirmation and local unemployment forums — is genuine SLP practice and reflects well on the company.
- The 14-day feedback statement, while blunt, sets an honest expectation.
- The meta description and keywords are well targeted for South African mining job searches.
- The hero line — "Build your future with a team that keeps industry moving" — is good employer-brand writing.

**What needs improvement.**
- *The only advertised role has expired.* "Closing: 14 July 2026", five days before this audit. A careers page whose sole listing is closed suggests either no hiring or an unmaintained site.
- *Spelling.* "Qualified Mechanics **posistion**" in the application instructions.
- *Truncated requirement.* "Must have served a full apprenticeship and registered as a qualified" — the sentence runs into the next bullet and reads as broken.
- *No application form.* Applications go to `hr@phatsema.co.za` by email only. No structured capture, no CV upload, no acknowledgement.
- *No employer-brand content.* Nothing on culture, training, apprenticeships, benefits, career progression or life at Phatsema — the things that attract scarce artisan skills.
- *The broken hero mailto appears here too*, so the page's most prominent button is dead.
- *"Career Page" is an awkward navigation label.* "Careers" is standard.
- *No structured data.* No `JobPosting` schema, so vacancies cannot surface in Google Jobs — a significant missed channel for exactly this audience.

**Recommended direction.**

| # | Problem | Why it matters | Proposed improvement | Expected benefit | Priority |
|---|---------|----------------|----------------------|------------------|----------|
| K1 | Expired vacancy is the only listing | Signals a dormant company to candidates and clients alike | Remove or refresh immediately; add an "Apply speculatively" route when no roles are open | Page always has a purpose | **Critical** |
| K2 | Email-only applications | No tracking, no acknowledgement, high drop-off | Structured application form with CV upload and automated acknowledgement | More and better-tracked applications | **High** |
| K3 | No `JobPosting` structured data | Invisible to Google Jobs, the primary channel for artisan recruitment | Emit `JobPosting` schema per vacancy | Free, well-targeted candidate reach | **High** |
| K4 | No employer-brand content | Scarce artisan skills choose on more than the job spec | Add culture, training, apprenticeship and progression content | Better-quality applications | **Medium** |
| K5 | Typos and a truncated requirement | Undermines the professionalism of the hiring process | Copy-edit and complete the requirement sentence | Credible employer presentation | **Medium** |

### 5.5 CSI — `/csi/`

**Page purpose.** Evidence community investment for community stakeholders, clients evaluating social performance, and mining clients with SLP obligations.

**What works well.**
- This is the most authentic content on the website. Six initiatives, each dated, each naming real partners: OG Molefe Foundation, Oratile Africa Foundation, Element Golf Academy at Steyn City, Seroopata Primary School in Majakaneng, Koplasing Petting Farm and Mr Tshepo Modise, the Vipers 7's rugby team, Liberty.
- The writing is warm, specific and human — "For many, it was their first experience visiting a farm".
- The range shows breadth: education, sport, defence-community support, youth development, business networking.
- The photography, though technically poor, is unmistakably real.
- Content is recent and being maintained — the most recent entry is dated June 2026.

**What needs improvement.**
- *Presentation buries the substance.* Long unbroken prose blocks alternate with grids of small WhatsApp thumbnails (225×300 and 300×225). There is no summary, no impact metrics, no filtering, no chronology, no visual hierarchy.
- *No impact quantification.* How many learners received shoes? How many children on the excursions? What was sponsored? Numbers would transform these stories into procurement-grade social-performance evidence.
- *No CTA whatsoever.* The page ends. Community organisations cannot propose partnerships; clients cannot request a social-performance summary.
- *Empty meta description and a bare default title* — "CSI - Phatsema Projects & Supplies" tells a search user nothing.
- *No connection to the commercial proposition.* CSI is presented as separate from the business, when for mining clients it is directly relevant to SLP compliance and preferential procurement scoring.
- *Image quality.* WhatsApp compression artefacts and inconsistent aspect ratios throughout.
- *Two near-duplicate stories.* Both Koplasing Petting Farm excursions are written up at length with heavily overlapping content.

**Recommended direction.**

| # | Problem | Why it matters | Proposed improvement | Expected benefit | Priority |
|---|---------|----------------|----------------------|------------------|----------|
| S1 | No impact metrics | Anecdote is not evidence for procurement or SLP reporting | Add beneficiary numbers, spend or in-kind value, and reach per initiative | CSI becomes usable procurement evidence | **High** |
| S2 | No commercial connection | Misses the link to preferential procurement and SLP scoring | Frame CSI alongside B-BBEE and transformation credentials; offer a downloadable social-performance summary | Supports tender qualification | **High** |
| S3 | Poor presentation of strong content | The best content on the site is the hardest to read | Restructure as filterable, dated initiative cards with a proper gallery | Content becomes scannable and shareable | **High** |
| S4 | Empty meta description, generic title | Invisible in search for community and transformation queries | Write descriptive title and meta description | Search visibility for CSI/transformation terms | **Medium** |
| S5 | No CTA | Partnership opportunities are lost | Add a partnership/proposal enquiry route | New community and client relationships | **Medium** |
| S6 | Low-quality WhatsApp imagery | Undercuts otherwise excellent content | Source higher-resolution originals; standardise crops | Professional presentation | **Medium** |

### 5.6 Newsletter — `/newsletter/`

**Page purpose.** Nominally a news/insight hub. In practice a WordPress blog index.

**What works well.**
- The single post is well written, warm and genuinely on-brand — "just the right sprinkle of mining humour" — with a forward-looking close ("Next stop: Mpumalanga").
- The featured image and title link work correctly.
- The concept — an industry newsletter — is strategically sound for a company positioning on 4IR and thought leadership.

**What needs improvement.**
- *One post, from April 2025.* Fifteen months stale at the time of audit. An empty news section is worse than no news section: it signals dormancy.
- *No sign-up form.* The page is called "Newsletter" but there is no way to subscribe — the meta description promises "Get the latest mining industry news, trends, and insights with Phatsema newsletter" and the page cannot deliver on it.
- *"Uncategorized".* The only post is filed under the WordPress default category, visible to visitors.
- *Author shown as "Janine"* with no surname, role or bio, linking to a bare WordPress author archive.
- *Comments are enabled* on a B2B industrial site, including a "save my name, email and website" checkbox — a spam vector and a POPIA consideration with no visible moderation policy.
- *Empty meta description on the post itself*, and the Newsletter index's `og:url` points to the site root rather than the page.
- *Mining-focused content on the Projects & Supplies site*, continuing the brand blur.

**Recommended direction.**

| # | Problem | Why it matters | Proposed improvement | Expected benefit | Priority |
|---|---------|----------------|----------------------|------------------|----------|
| N1 | One post, 15 months old | Signals an inactive company | Either commit to a realistic publishing cadence or replace with a lighter "News & Updates" feed drawn from CSI and project milestones | Site reads as active | **High** |
| N2 | No subscription mechanism on a page called Newsletter | The page cannot do what its name promises | Add a sign-up form with POPIA-compliant consent, or rename the section | Builds a marketing list; removes the contradiction | **High** |
| N3 | Comments enabled with data-storing checkbox | Spam exposure and a POPIA question | Disable comments on a B2B site | Reduced moderation burden and risk | **Medium** |
| N4 | "Uncategorized" and anonymous authorship | Reads as unconfigured | Real categories; named authors with roles | Editorial credibility | **Low** |

### 5.7 Privacy Policy — `/privacy-policy/`

**Page purpose.** Meet POPIA and general privacy-disclosure obligations.

**What works well.**
- It exists, is dated (24 February 2025), and covers the expected ground across nine sections.
- Data-subject rights — access, correction, deletion, opt-out — are stated in plain language.
- A named contact for privacy queries is provided.
- Third-party sharing and children's privacy are both addressed.

**What needs improvement.**
- *It names the wrong company.* Sections 2 and 4 refer to "**Phatsema Mining**" on the Phatsema Projects & Supplies website. In a legal document this is a material defect.
- *A third phone number appears here* — +27 82 851 9051 — used nowhere else on the site.
- *No POPIA-specific compliance content.* No mention of the Act, no Information Officer designation, no lawful basis for processing, no retention periods, no cross-border transfer provisions — despite the company stating operations in four other countries.
- *Cookies are asserted but not managed.* The policy says cookies are used; **[Confirmed]** there is no consent banner or cookie-preference mechanism on the site.
- *No data-breach notification procedure.*
- *Empty meta description* and a bare default title.
- *A single link in the footer* is the only route to the page.
- **[Assumption]** that this text was adapted from a template used for the Mining entity — the "Phatsema Mining" references strongly suggest so, but this should be confirmed.

**Recommended direction.**

| # | Problem | Why it matters | Proposed improvement | Expected benefit | Priority |
|---|---------|----------------|----------------------|------------------|----------|
| P1 | Policy names the wrong legal entity | A privacy notice naming a different company may not be enforceable and looks careless | Correct all entity references; legal review | Legal defensibility | **Critical** |
| P2 | No POPIA-specific provisions | POPIA is the governing statute and it is not mentioned | Add Information Officer, lawful basis, retention, cross-border transfer and breach-notification sections | Regulatory compliance | **High** |
| P3 | Cookies claimed but not managed | Inconsistency between stated and actual practice | Implement a consent mechanism, or amend the policy to reflect reality | Compliance and consistency | **High** |
| P4 | Third phone number introduced | Compounds sitewide contact confusion | Align with the single published contact structure | Consistency | **Medium** |

### 5.8 Customer References — `/customer-references/` (orphaned)

**Page purpose.** Apparently intended as trade or client references. As published it functions as a contact list.

**What works well.**
- The intent — providing referenceable contacts — is commercially sound for tender processes.
- The individuals are named with senior job titles (Group COO, HOC, Group Legal), which implies real relationships.

**What needs improvement.**
- *It publishes three individuals' personal mobile numbers on a public, indexable page.* **[Confirmed]** the page is absent from all navigation but present in `page-sitemap1.xml`, so it is discoverable by search engines. **[Assumption]** that these individuals have not consented to public publication of their personal numbers — this must be verified urgently, because if they have not, this is a POPIA contravention as well as a relationship risk.
- *No company names.* Three names, three titles, three numbers. Nobody can tell which organisations these references represent, which destroys their value as references.
- *No testimonial content.* Not one sentence about what Phatsema did or how it performed.
- *Orphaned but indexable* — the worst combination: no traffic benefit, full exposure.
- *Duplicate meta title* shared with Home and About Us.

**Recommended direction.**

| # | Problem | Why it matters | Proposed improvement | Expected benefit | Priority |
|---|---------|----------------|----------------------|------------------|----------|
| R1 | Personal mobile numbers published publicly | POPIA exposure and a serious relationship risk with senior contacts | **Take the page down or `noindex` it today**, pending consent verification | Removes legal and relationship exposure | **Critical** |
| R2 | References without companies or testimonials | Provides no credibility value in exchange for the risk it carries | Replace with permissioned, written testimonials attributed to company and role; hold contact details in a gated tender pack | Real credibility, no exposure | **High** |

### 5.9 Yellow Machinery — `/yellow-machinery/` (orphaned)

**Page purpose.** Originally a Phatsema Mining equipment-rental page. It now sits, unlinked, on the Projects & Supplies domain.

**What works well.**
- Ironically, this is one of the more *complete* service pages on the domain: it names five specific equipment types with clear use-case descriptions, lists four industries served, and states a concrete commercial term ("Minimum contract term of 12 months").
- The equipment descriptions are practical and specific — "Trenchers: designed for digging narrow and deep trenches for utility and pipeline installations".
- The structure — Equipment Offerings → Industries We Serve → Why Rent → CTA — is a good template.

**What needs improvement.**
- *Wrong brand entirely.* Titled "Reliable Yellow Machinery Rentals | **Phatsema Mining**", opening with the Mining tagline "Dust? Not on my shift!", carrying *Phatsema Mining*'s Facebook and LinkedIn links rather than the parent's.
- *All CTAs route to `info@phatsema-mining.co.za`* — a third domain variant, distinct from both `phatsema.co.za` (used for email elsewhere) and `phatsemamining.co.za` (the nav link).
- *Orphaned but indexable*, so a search visitor can land on a Mining-branded page on the Projects domain with no navigation context.
- *Overlaps heavily with Plant Hire & Material Handling*, creating internal keyword competition on exactly the terms Phatsema most wants to rank for.

**Recommended direction.**

| # | Problem | Why it matters | Proposed improvement | Expected benefit | Priority |
|---|---------|----------------|----------------------|------------------|----------|
| Y1 | Mining-branded page live on the Projects domain | Brand confusion for anyone arriving from search | Redirect to Plant Hire & Material Handling, or migrate the good content across and remove | Coherent brand experience | **High** |
| Y2 | Duplicate targeting against Plant Hire | Two pages competing for the same equipment-hire queries | Consolidate; keep the equipment-type detail, which is better here than on the live page | Stronger single ranking page | **High** |
| Y3 | CTAs to a third domain | Enquiries routed away from the business | Route to the Projects & Supplies quote workflow | Enquiries reach the right inbox | **Critical** |

---

## 6. Service-page comparison

All nine service lines assessed against the same criteria. **Y** = adequately addressed, **P** = partially, **N** = absent.

| Criterion | Projects & Supplies | 4IR | Machine Rebuilding | Crushing & Screening | Lowbed | Steel Services | Plant Hire | Loading & Haulage | Mining (off-site) |
|---|---|---|---|---|---|---|---|---|---|
| Offering clearly explained | Y | P | Y | Y | Y | **Y** | P | Y | — |
| Who the service is for | P | P | P | Y | Y | P | Y | Y | — |
| Problems it solves | P | Y | **Y** | P | P | P | P | **Y** | — |
| Equipment / capability named | P | N | N | P | P | **Y** | P | N | — |
| **Specifications given** | N | N | N | N | N | **Y** | N | N | — |
| Outcomes / benefits explained | P | Y | **Y** | Y | Y | P | P | Y | — |
| Supporting evidence | N | N | N | N | N | N | N | N | — |
| Project photography | N | N | N | N | N | N | N | N | — |
| Case studies | N | N | N | N | N | N | N | N | — |
| Safety standards | P | N | P | P | P | N | P | N | — |
| Certifications | N | N | N | N | N | N | N | N | — |
| Geographic availability | N | N | N | P | **Y** | N | P | N | — |
| Working enquiry path | **N** | **N** | **N** | **N** | **N** | **N** | **N** | **N** | — |
| Distinct from sibling pages | P | Y | Y | Y | Y | **Y** | P | **Y** | — |
| Downloadable spec sheet | N | N | N | N | N | N | N | N | — |

### What this table shows

**Nine service pages. Zero working enquiry paths.** Every one carries the broken `mailto:infophatsema.co.za` hero button, and six carry a secondary "Get in contact with us" button pointing to `info@phatsema-mining.co.za`. Loading & Haulage has *no* secondary CTA at all. A visitor who reaches the bottom of a service page — the highest-intent moment on the entire site — has nowhere to go.

**Zero pages carry evidence.** No project photographs identified by site or client, no case studies, no certifications, no before-and-after imagery. Across all nine.

**Steel Services is the outlier and the model.** It is the only page naming actual equipment with actual capacities. A fabrication buyer can immediately establish whether their 8-metre plate job is feasible. Every other page should be rebuilt to this standard.

**Loading & Haulage is the best-written page.** It opens by naming the client's actual problems — "Under and overloading, under and over digging, excessive wait times, and slow cycle times can all impact the haulage cycle and negatively affect your production and profits" — before offering solutions. That is how an operations manager thinks. It is also the only page with genuinely distinctive structure, though it is inconsistent with its siblings in lacking a "Why Work With Phatsema" block.

**Engineering for 4IR is the thinnest relative to its ambition.** Four bullet cards — Automation Systems, IoT Integration, Predictive Maintenance, Digital Dashboards — with one line each. No platforms, no protocols, no integrations, no reference implementations, no team credentials. The site claims capability in the most technically demanding service line and provides the least technical evidence for it. **[Assumption]** that this capability is more developed than the page suggests — needs confirmation, because if it is not, the claim should be softened rather than expanded.

**Confirmed content defects within the service pages:**

- **Steel Services:** "Plasma Cutting — Best suited for structural beams, supports, and base plates" and "Profile Cutting — Best suited for structural beams, supports, and base plates" are word-for-word identical.
- **Steel Services:** the Bending and Rolling descriptions are transposed. Bending reads "Heavy-duty rollers accommodate thick materials"; Rolling reads "Accurate, consistent bends for box sections, trays, and supports".
- **Crushing & Screening:** its "Related Services" carousel links off-site to `phatsemamining.co.za`, sending a warm visitor away from the site.
- **Plant Hire & Material Handling:** two of the three related-service cards use the identical image file `pexels-kelly-1179532-6595788.jpg`.
- **Machine Rebuilding:** claims "Up to 50% cost savings vs. new machines" with no substantiation. **[Assumption]** this is based on real project data — if so it is a strong claim worth evidencing with an example; if not it should be removed.

### Recommended additions across all service pages

Each of these is currently absent everywhere and each is standard on credible competitor sites: equipment specifications and capacities; fleet inventory with counts and models; industries served with named sectors; project photography with location and scope; two to three case studies per service; before-and-after imagery for rebuild and repair work; technical capability statements; safety standards and incident record; certifications and accreditations; geographic availability including cross-border; downloadable spec sheets and a company profile; and a service-specific quote request form.

---

## 7. Brand and credibility assessment

Assessed against the ten attributes Phatsema needs to project.

| Attribute | Current strength | Assessment |
|---|---|---|
| **Established** | Weak–Moderate | "Established in 2007" and "18 Years" are stated, but the two contradict each other and no milestones, projects or client history substantiate the claim. |
| **Reliable** | Weak | Reliability is asserted repeatedly ("Reliable Machinery, Always Ready to Work") and evidenced nowhere. No uptime data, no fleet availability, no repeat-client evidence. |
| **Technically capable** | Weak–Moderate | Steel Services proves capability convincingly. The other eight pages assert it. The 4IR page claims the most and shows the least. |
| **Safety-conscious** | Weak | Safety is a stated value and appears as scattered bullets ("Safety-first operations with experienced teams"). No safety policy, no LTIFR or DIFR statistics, no SHEQ certification, no safety file, no named safety officer. For mining procurement this is a disqualifying gap. |
| **Professionally managed** | Weak | One executive shown, with a statement written for a different company. No management structure, no governance, no board. Undermined further by sitewide typos and broken links. |
| **Modern** | Weak | Divi template on WordPress, WhatsApp-sourced media, stock photography, no interactivity beyond a three-field form. The 4IR positioning is contradicted by the site's own execution. |
| **African** | Moderate–Strong | Genuinely good. "Engineering Africa's Future", the Brits headquarters, the four-country footprint, local-community hiring preference and the CSI work together create authentic regional identity. **This is the strongest dimension and should be amplified.** |
| **Industrial** | Moderate | Photography and terminology are appropriate. Undercut by the absence of specifications, tonnages and technical depth. |
| **Environmentally responsible** | Weak | Mentioned in passing — "minimizing environmental impact", "environmentally friendly" — with no policy, no measurement, no rehabilitation work, no dust-suppression evidence despite this being described as a core competency. |
| **Ready for major contracts** | **Very weak** | No tender documentation, no company registration number, no tax clearance, no insurance, no B-BBEE certificate, no safety file, no supplier registration information. A procurement officer cannot begin a vendor-onboarding process from this site. |

### Presentation of specific credibility elements

| Element | Present? | Assessment |
|---|---|---|
| Company history | Partial | One sentence. The 2007 labour-hire-to-multidisciplinary story is excellent and undersold. |
| Leadership | Partial | CEO only, with off-brand copy and a WhatsApp portrait. |
| Level 1 B-BBEE | Claimed, unevidenced | Stated on Home and About. No certificate, agency or expiry. **The most commercially valuable credential on the site is the least substantiated.** |
| Black ownership | Claimed | "100% black-owned" stated clearly and consistently. Appropriate. |
| International footprint | Claimed, unevidenced | Zambia, Zimbabwe, Mozambique, Namibia named once on About. No projects, offices, contacts or map. |
| Completed projects | **Unsupported statistic** | "598" via an animated counter. No project list, no portfolio, no single named project anywhere on the site. |
| Employee numbers | **Unsupported statistic** | "100+" via counter. No team content to corroborate. |
| Client relationships | **Absent** | Not one client is named anywhere. The nearest thing is the orphaned references page, which names individuals but not companies. |
| Accreditations | **Absent** | None shown. |
| Safety record | **Absent** | No statistics, no certification, no policy. |
| Operational capabilities | Partial | Only Steel Services quantifies capability. |
| Community initiatives | **Strong** | The CSI page is genuine, dated, specific and partner-named. The best credibility asset on the site. |
| Contact information | **Inconsistent** | Three phone numbers, two email addresses (one mistyped), one physical address, no map. |

### Claims requiring substantiation before reuse in a proposal

Each of the following is asserted on the current site without support. None should be repeated in a redesign until Phatsema provides evidence:

1. "598 Completed Projects"
2. "1K+ Happy Clients" — implausible for the stated employee count; likely erroneous
3. "100+ Employees"
4. "18 Years Established" — contradicts the 2007 founding date
5. "Level 1 B-BBEE" — needs certificate and validity date
6. "Up to 50% cost savings vs. new machines" (Machine Rebuilding)
7. "OEM-level standards" — needs to be defined; is there OEM authorisation?
8. "restore machinery to OEM-level standards" combined with "Compliance with engineering and safety standards" — which standards?
9. International footprint in four countries — needs project or entity evidence
10. "trusted across Southern Africa" (Lowbed Hiring)
11. "24/7 dispatch coordination" — needs an operational contact to support it
12. "Time-efficient and insured logistics" — insurance details needed
13. "We Are open 24 hours" — conflicts with an office switchboard number

---

## 8. Content and messaging findings

### Confirmed spelling and grammar errors

| Error | Page | Correct form |
|---|---|---|
| "tailored to their **nees**" | About Us | needs |
| "committed to a zero-**hars** environment" | About Us | zero-harm |
| "Qualified Mechanics **posistion**" | Career Page | position |
| "**aBout** Phatsema Projects & supplies" | About Us (H1) | About |
| "Phatsema Projects & **supplies**" | Homepage (H1) | Supplies |
| "**our** Values", "**our** services" | About, several service pages | Inconsistent sentence-case headings |
| "Plant **hire** & Material **handling**" | Footer (all pages) | Inconsistent with nav capitalisation |
| "long- lasting relationships" | Homepage vision | Stray space after hyphen |
| "Must have served a full apprenticeship and registered as a qualified" | Career Page | Sentence truncated mid-clause |
| Mixed US/UK spelling | Sitewide | "optimize"/"optimise", "specialized"/"specialised", "minimizing"/"minimising" appear interchangeably, sometimes on the same page |

### Confirmed duplication and inconsistency

- **Identical service descriptions.** Steel Services: Plasma Cutting and Profile Cutting share the identical sentence "Best suited for structural beams, supports, and base plates."
- **Transposed descriptions.** Steel Services: Bending is described using rolling language and Rolling using bending language.
- **Wrong company named in legal copy.** Privacy Policy refers to "Phatsema Mining" twice.
- **Wrong company described in the CEO statement.** The About page CEO text describes "a dust control and project and supplies mining company".
- **Company name rendered inconsistently.** "Phatsema Projects & Supplies", "Phatsema Projects and Supplies", "Phatsema Projects & supplies" and "Phatsema" all appear, sometimes within a single page.
- **Service names inconsistent between navigation and footer.** Nav: "Plant Hire & Material Handling"; footer: "Plant hire & Material handling". Nav: "Engineering for 4IR"; footer: "Engineering For 4IR".
- **Card copy duplicated three times.** The eight service descriptions appear on the homepage grid, again as the service page intro, and again in every related-services carousel across the site.
- **Three phone numbers, no explanation.** 012 023 1470 / +27 82 813 3562 / +27 82 851 9051.
- **Three domain variants.** `phatsema.co.za`, `phatsemamining.co.za`, `phatsema-mining.co.za`.

### Representative weak messaging, with direction

Per the brief, this is a diagnosis rather than a rewrite. Three examples showing the pattern and the fix.

**Example 1 — generic virtue bullets.** Current, from Plant Hire & Material Handling: *"Reliable Machinery, Always Ready to Work / Local Presence, Fast Turnaround / Skilled Operators & Technicians / All-In-One Support."*

The problem is that every competitor could publish these four lines unchanged. They carry no information. **Direction:** replace generic virtue with verifiable specificity — fleet size and composition, average machine age, availability commitment, maintenance regime, operator certification, response time to breakdown, service radius from Brits. The reader should finish the section knowing something they could not have guessed.

**Example 2 — capability claimed without substance.** Current, from Engineering for 4IR: *"Automation Systems — Smart, programmable logic controllers (PLCs) that reduce manual tasks and boost accuracy."*

One sentence for the most technically demanding service Phatsema offers. An engineering manager evaluating an automation partner needs to know which PLC platforms, which SCADA systems, which protocols, what integration experience, what the team's qualifications are, and what has actually been delivered. **Direction:** name platforms and standards, describe at least one real implementation, and state team credentials — or, if the capability is less mature than the page implies, reposition it honestly as an emerging offering. Overclaiming here is more dangerous than underclaiming.

**Example 3 — headline that describes the company rather than addressing the client.** Current homepage H1: *"Phatsema Projects & supplies"*, under the eyebrow "Engineering Africa's Future, One Project at a Time."

The company name is not a headline; it is already in the logo directly above. The valuable line — the positioning statement — is demoted to an eyebrow and rendered nearly invisible against the photo. **Direction:** promote the positioning line to H1 and add a supporting sub-headline that names the sectors served, the geography and the scale of capability. The visitor should learn what Phatsema does for whom, where, before scrolling.

### Where the copy should go overall

**More concise** — the About values paragraph and the longer CSI entries would gain from being roughly half their current length. **More technically credible** — specifications, capacities, standards and model names instead of adjectives. **More client-focused** — Loading & Haulage already does this, opening with the client's problem; every other page opens by talking about Phatsema. **More confident** — remove "up-and-coming"; a 2007 company with a four-country footprint should not apologise for its scale. **More specific** — replace "wide range", "extensive fleet" and "various aggregates" with counts, types and grades. **Easier to scan** — decision-makers skim; the site needs summary boxes, spec tables and clear subheadings rather than prose blocks. **Better aligned to industrial buyers** — lead with capability, capacity, compliance, safety and availability, in that order.

---

## 9. User journey findings

Eight visitor types, each assessed on what they want, whether they can get it, where they stall, what is missing, and where the site should be steering them.

### 9.1 Mining company procurement manager

**Looking for:** vendor credentials, B-BBEE certificate and level, company registration and tax clearance, safety record and SHEQ certification, insurance, equipment list with capacities, evidence of comparable work, referenceable clients, and a route into supplier registration.

**Can they find it?** Almost none of it. B-BBEE Level 1 is claimed on two pages with no certificate. There is no safety statistic anywhere. No registration number, no tax clearance, no insurance detail, no SHEQ policy, no vendor-onboarding pack. The only client references on the site are three personal mobile numbers on an orphaned page with no company names.

**Where they stall:** immediately. This visitor's first action is usually to look for a downloadable company profile or capability statement. There is none. Their second is to check safety. There is nothing. **[Assumption]** most procurement managers abandon at this point and revert to an incumbent supplier — this is the single largest inferred commercial loss on the site, and it should be validated against Phatsema's own enquiry data rather than asserted in a proposal.

**Missing:** downloadable company profile, B-BBEE certificate, SHEQ documentation, safety statistics, registration and compliance documents, named client references, project evidence.

**Should be guided toward:** a Procurement / Vendor Information hub with all compliance documentation downloadable in one place, plus a qualified quote request.

### 9.2 Construction project manager

**Looking for:** whether Phatsema can supply the specific machine or service needed, availability, geographic reach from Brits, rates or at least a rate enquiry, and turnaround time.

**Can they find it?** Partially. Nine services are clearly listed and easy to reach from the Solutions dropdown. But Plant Hire & Material Handling says only "Extensive fleet: earthmoving machinery, forklifts, excavators, and more" — no models, no counts, no capacities, no availability. There is no way to check whether a 30-tonne excavator is available for a six-week job in Rustenburg.

**Where they stall:** at the bottom of the service page, where the "Get in contact with us" button points to `info@phatsema-mining.co.za` and the hero button is a broken mailto.

**Missing:** fleet inventory, machine specifications, service radius, hire terms, rate-card enquiry, availability indication.

**Should be guided toward:** an equipment catalogue filtered by machine type, with a per-machine enquiry that captures site, dates and duration.

### 9.3 Engineering manager

**Looking for:** technical depth — can this supplier actually do automation, IoT integration and predictive maintenance, and has it done so before?

**Can they find it?** No. Engineering for 4IR offers four one-line bullets and no platforms, protocols, integrations, team qualifications or reference implementations. It is the thinnest page relative to the sophistication it claims.

**Where they stall:** within seconds. A technically literate reader recognises unsupported capability claims quickly, and the absence of specifics reads as absence of capability.

**Missing:** platform and protocol names, integration experience, engineering team credentials, at least one worked example, and an honest statement of the maturity of the offering.

**Should be guided toward:** a technical capability page and a consultation request — or, if the capability is genuinely nascent, a more modest positioning that does not invite a technical audit the page cannot survive.

### 9.4 Plant or operations manager

**Looking for:** rapid help — a breakdown, an urgent rebuild, a machine down and production stopped. Speed and reachability outrank everything.

**Can they find it?** This is where the broken contact paths hurt most. The site says "We Are open 24 hours" and "24/7 dispatch coordination" but provides no clickable phone number, a broken email CTA, and a three-field form with no response commitment. The WhatsApp widget is, in practice, the only reliable urgent channel — and it is a small floating button rather than a promoted emergency route.

**Where they stall:** at the moment of urgency, which is the worst possible moment.

**Missing:** a tappable emergency number, a stated response time, an after-hours contact, and a breakdown-specific enquiry path.

**Should be guided toward:** a prominent 24/7 support number with `tel:` and WhatsApp actions on every page, and an urgent-callout form.

### 9.5 Potential employee

**Looking for:** current vacancies, how to apply, what the company is like to work for, training and progression.

**Can they find it?** Partially. The Careers page is easy to find and the single vacancy is well specified. But that vacancy closed on 14 July 2026, five days before this audit, so the page currently advertises nothing available. Applications are by email only, with no acknowledgement.

**Where they stall:** on realising the only role is closed, with no speculative-application route and no reason to return.

**Missing:** live vacancies, an application form with CV upload, employer-brand content, apprenticeship and training information, and `JobPosting` structured data so roles surface in Google Jobs.

**Should be guided toward:** an application form, a talent-pool registration when no roles are open, and content about working at Phatsema.

### 9.6 Community or CSI stakeholder

**Looking for:** evidence of community investment, how to propose a partnership, and — for a mine's social-performance team — SLP-relevant documentation.

**Can they find it?** The CSI content is genuinely strong: six dated initiatives with named partners. But it is presented as long prose with WhatsApp thumbnails, has no impact numbers, no summary, and **no call to action of any kind**. A community organisation with a proposal has nowhere to send it.

**Where they stall:** at the end of the page, where the content simply stops.

**Missing:** impact metrics, a partnership enquiry route, a downloadable social-performance summary, and a link between CSI and the company's transformation and B-BBEE credentials.

**Should be guided toward:** a partnership proposal form and a downloadable CSI/social-performance summary that a client's SLP team can actually use.

### 9.7 Existing client looking for contact information

**Looking for:** a phone number or the right person, fast.

**Can they find it?** With difficulty and some risk of error. Three different phone numbers appear across the site with no explanation of which is which; none is clickable. Two email addresses are published, one of them mistyped in its link. There is no departmental routing, no account-management contact, no named team.

**Where they stall:** choosing between 012 023 1470, +27 82 813 3562 and +27 82 851 9051 — and then having to copy the number manually.

**Missing:** `tel:` links, a clear switchboard-versus-direct structure, department contacts, and a consistent single source of truth for contact details.

**Should be guided toward:** a clean contact page with tappable numbers, named departments, and a map.

### 9.8 Mobile visitor arriving from social media or Google

**Looking for:** a fast answer to "can this company do the thing I need, and how do I reach them?"

**Can they find it?** This is the highest-risk journey. **[Confirmed]** the homepage carries a 13.6 MB self-hosted MP4 plus a YouTube embed and roughly 1.2 MB of decoded CSS, on a site with a ~1.3 s server response time. **[Confirmed]** the header is a fixed 147px block, consuming a significant share of a phone viewport. **[Confirmed]** zoom is disabled sitewide. **[Confirmed]** 43 of 46 interactive elements fall below the 44px comfortable-touch threshold, and 15 fall below even 24px. **[Confirmed]** the phone number is not tappable. **[Assumption]** that this combination produces a materially elevated mobile bounce rate — plausible and consistent with the evidence, but it must be confirmed against analytics rather than presented as fact.

**Where they stall:** during loading, or at the first attempt to tap a phone number or pinch to read small text.

**Missing:** compressed media, tappable contact actions, zoom permission, larger touch targets, and a mobile-first contact bar.

**Should be guided toward:** a persistent mobile action bar offering Call, WhatsApp and Request a Quote.

### 9.9 The ideal enquiry journey

The current journey has a broken link in it at the point of highest intent. The target journey should be:

1. **Arrival** — from Google, social or referral, onto the homepage or directly onto a service page.
2. **Orientation (within 5 seconds)** — who Phatsema is, which sectors it serves, where it operates, and one immediate proof signal (Level 1 B-BBEE, years operating, fleet scale, safety record).
3. **Qualification (within 30 seconds)** — the visitor finds their service or machine, and sees specifications, capabilities and geographic coverage sufficient to judge fit.
4. **Confidence (within 2 minutes)** — a relevant case study, project photography, safety credentials and certifications remove the risk of enquiring.
5. **Action** — a service-aware quote request, pre-filled with the service or machine they were viewing, offering Call, WhatsApp and form as equal options.
6. **Qualification capture** — the form collects service required, project location, dates, equipment type, hire duration, material type, estimated volume, company name, contact details and supporting documents.
7. **Acknowledgement** — an immediate confirmation with a stated response time and a reference number.
8. **Follow-up** — the enquiry routes to the correct internal owner by service line, and is tracked to outcome.

Today, steps 3, 4, 6, 7 and 8 do not exist, and step 5 is broken.

---

## 10. Navigation and information architecture findings

### Header navigation

**[Confirmed]** the primary navigation is: Home, About Us, Solutions (dropdown), Career Page, CSI, Newsletter, Contact Us.

- **"Solutions" is a dead link.** The parent item is `<a href="#">` with no `aria-expanded`, no `aria-haspopup` and no `role`. It cannot be opened by keyboard, and there is no landing page listing all services — so there is no single place a visitor can compare the nine offerings.
- **"Career Page" is an awkward label.** "Careers" is the convention; "Page" adds nothing.
- **"CSI" is an insider abbreviation.** Many visitors will not know it means Corporate Social Investment. "Community" or "Community & CSI" would be clearer.
- **"Newsletter" promises a subscription that does not exist** — the page is a blog index with one post and no sign-up form.
- **Nine services in a single flat dropdown** is a long, undifferentiated list with no grouping, no descriptions and no icons.
- **The Mining item leaves the site entirely**, to `phatsemamining.co.za`, with no visual warning. A visitor who clicks it has left Phatsema Projects & Supplies without being told.
- **No search.** On a site with nine service lines and an equipment offering, this is a real gap.
- **No quote or contact CTA in the header** — the most important action on the site is absent from the most persistent element on the site.

### Dropdown structure

Flat, alphabetically unordered, and mixing service categories of very different types — "Engineering for 4IR" (a consulting capability), "Lowbed Hiring" (an equipment service) and "Mining" (an entire separate business) sit at the same level with no hierarchy.

### Footer navigation

**[Confirmed]** three columns: Company (About Us, Contact Us, Newsletter), Products & offerings (7 items), Business Hours (email addresses and one mobile number), plus social icons and a Privacy Policy link.

- **Lists only 7 of 9 services** — Loading & Haulage and Mining are omitted.
- **Omits CSI and Careers** entirely.
- **Different capitalisation** from the header for the same items.
- **Contains the broken `ebo@` email link** on every page.
- **The right-hand region is visually empty**, wasting the site's most consistent piece of real estate.
- **No address in the footer**, despite the company having a single, specific physical location.
- **Five links whose entire accessible name is "Follow"** — indistinguishable to a screen-reader user.

### Internal linking and related services

Related-services carousels exist on all service pages, which is genuinely useful. But: **[Confirmed]** Crushing & Screening links off-site to the Mining domain; **[Confirmed]** Plant Hire & Material Handling uses the same image file for two of three cards; the selections appear arbitrary rather than based on complementary services; and the card copy duplicates the homepage and service-page intros verbatim.

### Breadcrumbs

**[Confirmed]** none anywhere on the site. On a site three levels deep with nine service pages, this removes both an orientation aid and a source of internal linking value.

### Contact pathways

Header shows a phone number and email as plain text. Hero CTA is broken on every page. Service CTAs point to the wrong domain. Footer email link is broken. The contact form is the only working path, plus the WhatsApp widget.

### Structural recommendations

| Action | Detail | Rationale |
|---|---|---|
| **Merge** | Yellow Machinery into Plant Hire & Material Handling | Duplicate targeting; the orphan has better equipment detail worth preserving |
| **Merge** | The two near-identical Koplasing CSI write-ups | Substantially overlapping content |
| **Separate** | Plant Hire from Material Handling | Different buyers, different equipment, different search intent |
| **Separate** | Equipment catalogue out of service pages | Machines need their own filterable, individually addressable pages |
| **Rename** | "Career Page" → "Careers" | Convention |
| **Rename** | "CSI" → "Community" or "Community & CSI" | Plain language |
| **Rename** | "Newsletter" → "News & Insights" | Describes what it is; frees "Newsletter" for an actual subscription |
| **Rename** | "Solutions" → "Services", with a real landing page | "Services" is what buyers search for; the parent must be clickable |
| **Remove / restrict** | Customer References | POPIA exposure; replace with permissioned testimonials |
| **Add** | Projects / Case Studies | The single biggest credibility gap |
| **Add** | Equipment / Fleet catalogue | Directly serves the highest-intent visitors |
| **Add** | Safety & SHEQ | Mandatory for mining procurement |
| **Add** | Procurement / Vendor Information | Enables vendor onboarding |
| **Add** | Request a Quote | The conversion destination the site currently lacks |
| **Add** | Leadership / Our Team | Depth beyond the CEO |
| **Add** | Breadcrumbs sitewide | Orientation and internal linking |
| **Resolve** | Mining cross-domain link | Either bring it in-brand or clearly mark it as leaving the site |

---

## 11. Visual design findings

### Overall assessment

The site is a competent but unmistakable Divi template implementation. It is tidy, consistent and inoffensive — and it is indistinguishable from thousands of small-business WordPress sites. For a company presenting itself as an established multi-disciplinary industrial operator with international reach, the visual language does not carry the required weight. It reads as a small supplier, not a contractor a mine would trust with a rebuild programme.

### What works

- **The logo and palette are appropriate.** The circular mark works at small sizes; the navy (`#1C2B52` / `#213559`) and steel-blue palette is correct for the sector and should be retained.
- **The geometric watermark** behind the services section is a nice restrained brand device.
- **Hero photography** — heavy plant against dramatic skies — is the right register.
- **Body typography is generous.** 20px body text is more readable than most sites of this type.
- **Section rhythm is consistent** across service pages, which makes the site feel coherent even where the content is thin.

### What does not work

- **Colour usage.** **[Confirmed]** the hero eyebrow is `rgb(33, 53, 89)` — dark navy — set over a dark sky photograph. It is close to unreadable, and it carries the brand's positioning line. Elsewhere the palette is under-used: there is no accent colour doing work, no safety-orange or hi-vis-yellow signal despite the sector, and large flat navy blocks with no tonal variation.
- **Typography hierarchy.** **[Confirmed]** heading levels jump H4 → H1 → H2 → H6 on the homepage. Visually, service card titles are set as H6 at small sizes while section labels are H2 at large sizes, so the type scale does not reflect the information hierarchy. **[Confirmed]** body line-height is 23.8px against a 20px font — a ratio of about 1.19, which is tight for extended reading.
- **Iconography.** **[Confirmed]** the "Why Work With Phatsema" markers use Divi's `ETmodules` icon font (glyph `U+E052`), and the font loads correctly — so these render as intended icons, *not* as the literal `=` character that appears when the page is extracted as plain text. **This was initially recorded as a defect and is corrected here after direct verification.** The genuine weakness is that a single repeated generic tick is used for every point across six pages, so the icons carry no meaning and add no information.
- **Content that never becomes visible.** **[Confirmed]** on Steel Services, after a full natural scroll through the page, the "Rolling" and "Fabrication" cards remain at `opacity: 0` — permanently invisible to a normal visitor. Divi's scroll-triggered reveal animation does not reliably fire for every module. The same class of problem was observed with the About page counters, which render blank until the animation triggers. **This means some published content is simply never seen**, and it is a strong argument against continuing to depend on builder-driven scroll animations for content display.
- **Cards.** Service cards on the homepage carry no imagery at all — eight text blocks separated by thin vertical rules. On service pages, the feature cards have no icons, no images and no visual differentiation between them.
- **Buttons.** Inconsistent throughout: the hero button is white with a navy outline; secondary CTAs are styled differently; "Learn More" links are plain text. There is no clear primary/secondary button system, and the most important button on the site is broken.
- **Photography is stylistically incoherent.** **[Confirmed]** the site mixes licensed stock (`pexels-kelly-*.jpg`, `pexels-rezwan-*.jpg`, `pexels-seyfettin-*.jpg`) with WhatsApp exports (`WhatsApp-Image-2025-04-07-at-13.32.29.jpeg`) — including for the CEO portrait and all CSI photography. The stock images are generic; the WhatsApp images are authentic but low quality. Neither reads as professional industrial photography, and the mixture is more damaging than either alone.
- **Whitespace and alignment.** Large empty regions — most visibly the right-hand third of the footer and the space beside the About page counters — read as unfinished rather than deliberate.
- **Forms.** The contact form is three unstyled fields with placeholder-only labelling and no visual affordance. It does not look like a form a serious enquiry should be entrusted to.
- **Footer.** Three columns of unequal weight, an empty fourth region, inconsistent capitalisation, no address, and generic social icons.
- **Video presentation.** Self-hosted WhatsApp-sourced MP4s appear on most pages with default browser controls and no poster framing, alongside a YouTube embed with entirely different styling.

### Elements that feel template-driven or too generic

The `=` icon markers; the uniform four-card grids; the "Related Services" carousel; the default Divi button styling; the Contact form; the footer layout; the blog index; and the counter band. Together these are the strongest signals that the site was assembled from a builder rather than designed for this company.

### Recommended future visual direction

**Premium industrial, technically authoritative, and distinctly African.** Concretely, this means:

- **Bold but restrained.** Confident large-scale typography and generous whitespace, with animation used sparingly and only to aid comprehension — never decoratively. Heavy industrial buyers read carelessness in visual noise.
- **Technical and authoritative.** Specification tables, capacity figures, data sheets and equipment cards treated as first-class design elements rather than afterthoughts. The design should look like it was made to hold engineering data, because it will be.
- **Safety-conscious.** A deliberate, consistent visual treatment for safety and compliance content — a recognisable signal that this company takes it seriously, rather than a bullet buried in a list.
- **High-performance.** Fast, light, and image-optimised. Speed is itself a credibility signal in this sector.
- **Modern African engineering.** The strongest and most defensible dimension of the current brand. Real photography of real Phatsema people, machines and sites in South African landscapes — not stock excavators that could be anywhere.
- **Human and community-focused.** The CSI work is genuine and should be visually integrated into the brand story rather than quarantined on one page.

**Explicitly to be preserved:** the logo, the navy/steel palette, the geometric watermark motif and the "Engineering Africa's Future" positioning line. The identity is not the problem; its application is. There is no justification for replacing it.

---

## 12. Mobile and responsive findings

### A note on method

**[Confirmed]** findings below are drawn from the site's own CSS, markup and computed layout. Browser-window resizing in this environment did not reliably re-render the page at emulated device widths, so **rendered visual behaviour at narrow widths could not be verified directly**. Findings that depend on rendered appearance are labelled **[Assumption]** and should be checked on real devices before they appear in a client-facing proposal. This is a gap worth closing in the next phase, not one to paper over.

### Confirmed responsive characteristics

- **Breakpoints in use:** 479px, 767px, 768px, 782px, 800px, 900px, 980px, 981px, 1350px — the standard Divi set (980px tablet, 767/479 phone). Coverage is adequate in principle.
- **Fixed header height: 147px.** On a 667px-tall phone viewport that is roughly 22% of the screen permanently occupied by the header, before any content is seen.
- **Three fixed/sticky elements:** the header, one unnamed fixed div, and the WhatsApp widget container (`qlwapp__container--bot`).
- **Touch targets:** of 46 interactive elements, **43 fall below 44×44px** and **15 fall below 24×24px**. WCAG 2.2 sets a 24×24px minimum (SC 2.5.8); 44px is the widely used comfort threshold. The 15 sub-24px elements are a confirmed WCAG 2.2 AA failure.
- **Zoom is disabled sitewide:** `maximum-scale=1.0, user-scalable=0` in the viewport meta on every page. This blocks pinch-zoom — critical on mobile for anyone reading specifications or small text.
- **Body text: 20px at 23.8px line-height** (ratio ~1.19). The size is good; the line-height is tight for sustained mobile reading.
- **No horizontal overflow detected** at the tested width, and no elements extending beyond the viewport bounds.
- **Media weight:** the 13.6 MB homepage MP4 and 320–383 KB unoptimised JPEGs are served identically to mobile and desktop. There is no evidence of responsive image sourcing (`srcset`/`sizes`) or modern formats.
- **Only one image on the homepage is a real `<img>`** — the logo, which is `553×207` displayed at `230px`, and is not lazy-loaded. Service card visuals are CSS backgrounds, which cannot be responsively sourced as easily.
- **The floating WhatsApp widget is present and fixed**, which is the single best mobile feature on the site.

### Page-by-page responsive risk assessment

| Page | Confirmed issues | Assumed risks (require device testing) |
|---|---|---|
| Home | 13.6 MB video; YouTube embed; 8-card grid; zoom disabled; 147px fixed header | Card grid likely stacks to a very long scroll; hero text over image may crowd at narrow widths |
| About | Counter band; CEO image 3× oversized (960×1280 at 320px) | Four-counter row likely stacks; the dense values paragraph may become a wall of text |
| Service pages (×8) | Same fixed header and zoom lock; `=` icon markers; autoplaying video modules | 4–6 card grids stacking; "Why Work With Phatsema" strips may lose alignment |
| Contact | Form fields; phone not tappable; no map | Form likely usable but unlabelled placeholders are harder on small screens |
| Careers | Long requirement lists | Nested bullet lists may be cramped |
| CSI | Large photo grids of 8–21 thumbnails per story | Very long scroll; image grids are the highest-risk layout on the site at narrow widths |
| Newsletter | Single post card | Low risk |
| Privacy | Long-form text | Low risk; tight line-height most felt here |

### Recommended direction

| # | Problem | Why it matters | Proposed improvement | Expected benefit | Priority |
|---|---------|----------------|----------------------|------------------|----------|
| M1 | Zoom disabled sitewide | Blocks a basic accessibility affordance and fails WCAG | Remove `maximum-scale` and `user-scalable=0` | Immediate accessibility fix, trivial effort | **Critical** |
| M2 | 13.6 MB video served to mobile | Punishes metered-data visitors; likely a major bounce driver | Compress, poster-first, load on interaction; serve responsive sources | Faster mobile load, lower bounce | **Critical** |
| M3 | Phone not tappable; no mobile action bar | Mobile visitors cannot act at the moment of intent | Persistent Call / WhatsApp / Quote bar with `tel:` links | Direct lift in mobile enquiries | **Critical** |
| M4 | 15 targets below the WCAG 2.2 minimum | Confirmed AA failure; frustrating on touch | Enforce a 44px minimum in the component system | Usability and compliance | **High** |
| M5 | 147px fixed header | Consumes a fifth of the mobile viewport permanently | Condensed sticky header on scroll | More content visible, better first impression | **High** |
| M6 | No responsive image sourcing | Desktop-weight images sent to phones | `srcset`/`sizes` with AVIF/WebP | Substantially reduced mobile payload | **High** |
| M7 | Tight line-height on 20px body text | Harder sustained reading on small screens | Raise to ~1.5 | Readability | **Medium** |
| M8 | Rendered mobile behaviour unverified | Cannot fully cost mobile remediation without it | Device-lab pass across the eight page types | Accurate scoping | **High** |

---

## 13. Accessibility findings

Classified against **WCAG 2.2** principles. All items marked **[Confirmed]** were observed directly in the live markup or computed styles.

### Perceivable

| Finding | SC | Level | Status |
|---|---|---|---|
| Hero eyebrow `rgb(33,53,89)` over a dark photograph — the brand positioning line is close to illegible | 1.4.3 Contrast (Minimum) | AA | **[Confirmed] Fail** |
| Text over hero photography has no overlay scrim, so contrast varies unpredictably with the image | 1.4.3 | AA | **[Confirmed] Fail** |
| Zoom disabled sitewide via `maximum-scale=1.0, user-scalable=0` | 1.4.4 Resize Text | AA | **[Confirmed] Fail** |
| Body line-height ~1.19 against a 1.5 expectation | 1.4.12 Text Spacing | AA | **[Confirmed] Fail** |
| Service card visuals are CSS backgrounds, so they carry no alternative text | 1.1.1 Non-text Content | A | **[Confirmed] Fail** |
| CSI and service imagery uses `title` attributes containing WhatsApp filenames rather than meaningful `alt` | 1.1.1 | A | **[Confirmed] Fail** |
| Logo and CEO images do have appropriate `alt` text | 1.1.1 | A | **[Confirmed] Pass** |
| Counter statistics are injected by JavaScript and absent without it | 1.3.1 Info and Relationships | A | **[Confirmed] Partial** |
| Two Steel Services cards remain at `opacity: 0` after full scroll — content never renders | 1.3.1 / 1.4.3 | A | **[Confirmed] Fail** |

### Operable

| Finding | SC | Level | Status |
|---|---|---|---|
| "Solutions" dropdown parent is `<a href="#">` with no `aria-expanded`, `aria-haspopup` or `role` — not keyboard operable | 2.1.1 Keyboard | A | **[Confirmed] Fail** |
| Mobile menu toggle is a `<span>` with no `aria-label`, no `aria-expanded` and no button semantics | 2.1.1 | A | **[Confirmed] Fail** |
| Ten CSS rules apply `outline: none` / `outline: 0`, suppressing focus indication | 2.4.7 Focus Visible | AA | **[Confirmed] Fail** |
| Five links whose entire accessible name is "Follow" — destination indistinguishable | 2.4.4 Link Purpose (In Context) | A | **[Confirmed] Fail** |
| Fifteen interactive elements below 24×24px | 2.5.8 Target Size (Minimum) | AA | **[Confirmed] Fail** |
| No skip-to-content link | 2.4.1 Bypass Blocks | A | **[Confirmed] Fail** |
| No breadcrumbs; "Solutions" has no landing page | 2.4.8 Location | AAA | **[Confirmed] Fail** |
| Some `prefers-reduced-motion` support is present in the stylesheets | 2.3.3 Animation from Interactions | AAA | **[Confirmed] Partial** |
| Scroll-triggered counter animation has no reduced-motion alternative for the content itself | 2.3.3 | AAA | **[Confirmed] Partial** |

### Understandable

| Finding | SC | Level | Status |
|---|---|---|---|
| Contact form fields rely on placeholder text; labels are present in markup but not visually persistent | 3.3.2 Labels or Instructions | A | **[Confirmed] Partial** |
| No `required` attributes and no accessible error messaging on the contact form | 3.3.1 Error Identification | A | **[Confirmed] Fail** |
| Email field is `type="text"`, so no format validation or appropriate mobile keyboard | 3.3.3 Error Suggestion | AA | **[Confirmed] Fail** |
| No confirmation or review step before submission | 3.3.4 Error Prevention | AA | **[Confirmed] Fail** |
| `lang="en-US"` declared on a South African site | 3.1.1 Language of Page | A | **[Confirmed] Minor** |
| Navigation is consistent across all pages | 3.2.3 Consistent Navigation | AA | **[Confirmed] Pass** |
| Spelling errors ("nees", "zero-hars", "posistion") impair comprehension | 3.1.5 Reading Level | AAA | **[Confirmed] Minor** |

### Robust

| Finding | SC | Level | Status |
|---|---|---|---|
| No `<main>` landmark anywhere on the site | 1.3.1 / 4.1.2 | A | **[Confirmed] Fail** |
| Heading order skips levels (H4 → H1 → H2 → H6) and includes empty H2 elements | 1.3.1 Info and Relationships | A | **[Confirmed] Fail** |
| Dropdown and mobile toggle lack required ARIA state and role | 4.1.2 Name, Role, Value | A | **[Confirmed] Fail** |
| `<header>`, `<nav>` and `<footer>` landmarks are present | 1.3.1 | A | **[Confirmed] Pass** |

### Summary

**Confirmed WCAG 2.2 Level A failures: 9. Level AA failures: 8.** The site would not pass an AA audit in its current state. Several failures — the zoom lock, the missing `<main>`, the focus-outline suppression and the non-semantic menu controls — are inherited from the Divi theme rather than authored deliberately, which means they are difficult to fix properly within the current platform and are a legitimate technical argument for a rebuild.

This matters commercially as well as ethically: South African public-sector and large-mine procurement increasingly includes accessibility expectations, and an inaccessible site is a growing tender risk.

---

## 14. SEO findings

### What is working

- **Service page metadata is genuinely good.** Every service page has a distinct, hand-written, benefit-led title and meta description. Example: *"Crushing & Screening That Moves with You | Phatsema Processing Solutions"* with a description naming mobile and fixed units for mining, construction and civil sites. This is better than most sites of this type.
- **Keyword targeting is well aligned to real commercial intent** — "plant hire South Africa", "lowbed hiring South Africa", "machine rebuilding South Africa", "steel fabrication shop Brits", "abnormal load trailer hire".
- **URL structure is mostly clean, readable and keyword-relevant.**
- **HTTPS is correctly implemented** across the site.
- **An XML sitemap exists** at `/sitemaps.xml` with page, post and category sub-sitemaps.
- **Open Graph and Twitter Card metadata are present** on all main pages.
- **Geographic signals are present** — Brits, North West, Southern Africa appear in metadata and copy.

### Confirmed problems

- **Every main page carries `nofollow` in its robots meta tag.** The directive on Home, About, all service pages, Careers, CSI, Contact, Privacy, and both orphans reads `nofollow, noarchive, index, max-snippet:-1, max-image-preview:large, max-video-preview:-1`. This instructs search engines not to follow links from those pages, actively suppressing the flow of link equity through the site's own internal structure. **[Assumption]** this was set unintentionally in an SEO plugin's default configuration — it is difficult to construct a deliberate rationale for it. The single blog post, by contrast, correctly carries `follow`.
- **`noarchive` is set sitewide**, preventing cached copies from being served.
- **`robots.txt` contains no `Sitemap:` directive.** It reads only `User-agent: * / Disallow: /wp-admin/ / Allow: /wp-admin/admin-ajax.php`. Search engines are not being pointed to the sitemap.
- **Duplicate meta titles.** Home, About Us and Customer References all use *"Phatsema Projects & Supplies – Engineering Africa's Future, One Project at a Time"*.
- **Empty meta descriptions** on CSI, Privacy Policy and the blog post, so search engines generate their own snippets.
- **Two orphaned pages are indexable** — `/customer-references/` and `/yellow-machinery/` — appearing in the sitemap but in no navigation. The Yellow Machinery page competes directly with Plant Hire & Material Handling for equipment-hire queries.
- **Heading hierarchy is broken** — H4 → H1 → H2 → H6 with empty H2s — degrading topical parsing.
- **Legacy `-2` slugs** on two of the most commercially important pages: `/projects-supplies-2/` and `/plant-hire-material-handling-2/`.
- **Minimal structured data.** Only one JSON-LD block on the homepage. No `Organization`, `LocalBusiness`, `Service`, `Product`, `JobPosting`, `BreadcrumbList` or `FAQPage` schema.
- **No image alt text on background-image service cards**, and `title` attributes carrying WhatsApp filenames rather than descriptive text.
- **Thin content.** Engineering for 4IR, Machine Rebuilding and Plant Hire each carry only a few hundred words — well below what ranks competitively for commercial service terms.
- **Substantial internal duplication.** The same eight service descriptions appear on the homepage, on each service page, and in every related-services carousel.
- **Weak internal linking, compounded by the `nofollow` directive.** No breadcrumbs, no service hub page, no contextual cross-links within body copy.
- **`lang="en-US"`** on a South African site, weakening locale signals.
- **No local SEO infrastructure evident.** No `LocalBusiness` schema, no embedded map, no NAP consistency (three phone numbers), and no evident Google Business Profile integration. **[Assumption]** a Google Business Profile may exist but is not linked from the site — worth verifying.

### Opportunity areas

The brief's listed topics map well onto the existing service architecture. Without inventing search-volume figures — **no keyword research tool was available for this audit, and no volume estimates should be quoted in the proposal without one** — the structural opportunities are:

| Theme | Current page | Structural gap |
|---|---|---|
| Plant hire in South Africa | Plant Hire & Material Handling | Thin; legacy slug; no fleet detail; competes with the orphaned Yellow Machinery page |
| Mining equipment hire | Split across Plant Hire and the off-site Mining domain | No single authoritative page |
| Lowbed hire / abnormal load transport | Lowbed Hiring | Reasonable base; no trailer specs, routes or permit information |
| Crushing and screening services | Crushing & Screening | No plant specifications, throughput or aggregate grades |
| Machine rebuilding | Machine Rebuilding | Thin; the "50% saving" claim is unevidenced |
| Steel fabrication | Steel Services | **Strongest page**; machinery list is real ranking material and should be expanded |
| Material handling | Bundled with Plant Hire | Deserves separation — different intent, different buyer |
| Loading and haulage | Loading & Haulage | Well written; no fleet or capacity data |
| Engineering services / 4IR | Engineering for 4IR | Thinnest page against the most competitive terms |
| Industrial services in Brits and surrounds | None | **No local landing page exists** despite a specific Brits Industrial address — a clear, low-difficulty gap |

### Recommended direction

| # | Problem | Why it matters | Proposed improvement | Expected benefit | Priority |
|---|---------|----------------|----------------------|------------------|----------|
| E1 | Sitewide `nofollow` robots directive | Suppresses internal link equity across the whole site | Change to `index, follow`; remove `noarchive` unless deliberate | Removes a self-imposed ranking handicap | **Critical** |
| E2 | Orphaned indexable pages | Duplicate targeting plus a privacy exposure | `noindex` and remove Customer References; consolidate Yellow Machinery | Cleaner index, no cannibalisation | **Critical** |
| E3 | No sitemap reference in robots.txt | Slower, less complete discovery | Add the `Sitemap:` directive | Better crawl coverage | **High** |
| E4 | Duplicate titles, empty descriptions | Weakens click-through and relevance | Unique title and description per page | Higher CTR from search | **High** |
| E5 | Almost no structured data | Missing rich results across services, jobs and local | Add Organization, LocalBusiness, Service, JobPosting, BreadcrumbList | Rich results; Google Jobs visibility | **High** |
| E6 | Thin service content | Cannot compete for commercial terms | Expand with specifications, FAQs, case studies | Ranking capability on money terms | **High** |
| E7 | No local landing page | Missing the easiest geographic win | Build a Brits / North West industrial services page | Local visibility; supports GBP | **Medium** |
| E8 | Legacy `-2` slugs | Minor but avoidable | Clean slugs with 301 redirects at rebuild | Tidier, more credible URLs | **Medium** |

---

## 15. Performance and technical findings

### Confirmed measurements

All measured on the homepage in a single Chrome session on 19 July 2026. **[Assumption]** these are single-sample observations from one location and network, not lab-grade or field data — they indicate magnitude, not precise scores, and should not be quoted as benchmarks.

| Metric | Observed | Assessment |
|---|---|---|
| Time to first byte | ~1,300 ms | Slow. Suggests unoptimised server-side rendering, no full-page cache, or shared hosting. |
| DOMContentLoaded | ~1,392 ms | Follows directly from TTFB. |
| Load event | ~2,011 ms | Acceptable *only* because the 13.6 MB video is `preload="metadata"` and not fully fetched. |
| Total requests | 31 | Reasonable. |
| Decoded CSS | ~1,222 KB across 6 files | **Very heavy.** Divi ships large stylesheets regardless of what a page uses. |
| Decoded JavaScript | ~579 KB across 11 files | Heavy for a brochure site. |
| Homepage video | **13,609 KB (13.6 MB)** | **Severe.** A self-hosted WhatsApp-sourced MP4. |
| Sample JPEGs | 320–383 KB each | Unoptimised; no modern formats. |
| Logo PNG | 33 KB at 553×207, displayed at 230px | Oversized and not lazy-loaded. |
| CEO portrait | 960×1280, displayed at 320×427 | ~3× oversized. |
| External origins | `fonts.googleapis.com`, `www.youtube.com` | Third-party font and video dependencies. |
| Console errors | None detected | **Clean** — a genuine positive. |
| HTTPS | Correctly implemented | Pass. |

### Confirmed technical characteristics

- **Platform:** WordPress 7.0.2 with the Divi theme/builder (Elegant Themes), asset version 2.5.63. Divi's dynamic CSS feature is active (`et-divi-dynamic-tb-114-1076.css`), which helps but does not offset the base stylesheet weight.
- **Font loading:** Google Fonts loaded from an external origin, plus `fa-brands-400.woff2` and `modules.woff` (Divi's icon font). External font hosting adds a DNS lookup and a connection on the critical path, and carries POPIA/GDPR considerations around IP transfer.
- **Lazy loading:** the single homepage `<img>` (the logo) is not lazy-loaded. Service card visuals are CSS backgrounds, which are not natively lazy-loadable.
- **Video handling:** self-hosted MP4s with `preload="metadata"`, not autoplaying and not muted — so the full 13.6 MB downloads only on play. This limits the damage but the file should never have been this size.
- **YouTube embed on the homepage** loads the standard iframe, adding third-party JavaScript and cookies before any consent is obtained.
- **Form security:** **[Confirmed]** the Divi contact form posts back to the same URL with a WordPress nonce, but has **no CAPTCHA, no honeypot and no visible rate limiting**. Fields carry no `required` attributes and the email field is `type="text"`.
- **Cookie handling:** **[Confirmed]** the Privacy Policy states cookies are used, and **[Confirmed]** there is no consent banner or preference mechanism on the site. The YouTube embed and Google Fonts both set third-party requests before any consent step.

### Could not be verified

- **Security headers** (CSP, HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy) — response header inspection was blocked in this environment. **This should be checked in the next phase**, as WordPress installations commonly ship without them.
- **Caching configuration** — no cache-control headers could be read. **[Assumption]** given the ~1,300 ms TTFB, full-page caching is likely absent or ineffective.
- **Analytics** — no analytics script was positively identified in the loaded resources. **[Assumption]** analytics may be absent or loaded via a method not observed. If genuinely absent, Phatsema has no measurement of traffic, behaviour or conversion, which would mean **none of the commercial impact in this report can currently be quantified from their own data** — an important caveat for the proposal.
- **Core Web Vitals field data** — no CrUX or Lighthouse access in this environment. LCP is very likely poor on mobile given the media weight, but this is **[Assumption]** until measured.
- **Uptime, backup and update posture** — not assessable externally.

### Recommended direction

| # | Problem | Why it matters | Proposed improvement | Expected benefit | Priority |
|---|---------|----------------|----------------------|------------------|----------|
| T1 | 13.6 MB homepage video | Largest single performance defect on the site | Compress to well under 2 MB; poster-first; load on interaction | Major mobile improvement | **Critical** |
| T2 | No form spam protection | The only working enquiry channel is unprotected | CAPTCHA or honeypot plus rate limiting | Protects lead flow | **Critical** |
| T3 | Cookies used without consent | Stated practice conflicts with actual implementation | Consent mechanism, or amend the policy and defer third-party loads | Compliance | **High** |
| T4 | ~1.2 MB CSS, ~580 KB JS | Slows every page for a brochure site | Rebuild on a stack that ships only what the page uses | Faster everywhere | **High** |
| T5 | ~1,300 ms TTFB | Delays every other metric | Full-page caching or CDN; review hosting | Faster first paint | **High** |
| T6 | Unoptimised images | Wasted bandwidth on every page | AVIF/WebP with `srcset`; correct dimensions; lazy-load | Lighter pages | **High** |
| T7 | Security headers unverified | Unknown exposure | Audit and implement CSP, HSTS and related headers | Reduced risk | **High** |
| T8 | Analytics possibly absent | No measurement means no proof of improvement | Install analytics with enquiry-conversion tracking **before** any rebuild | Establishes a baseline | **Critical** |
| T9 | External font hosting | Critical-path dependency plus privacy consideration | Self-host fonts | Faster, simpler compliance | **Medium** |

---

## 16. Conversion findings

### The central finding

**The website has nine service pages and no working enquiry path from any of them.**

| Conversion mechanism | Status |
|---|---|
| Request a quote | **Does not exist** anywhere on the site |
| Hero CTA ("Get In contact") | **Broken** — `mailto:infophatsema.co.za`, missing `@`, on all 13 pages |
| Service page secondary CTA | **Misrouted** — `mailto:info@phatsema-mining.co.za`, a different company's domain, on 6 pages |
| Footer email link | **Broken** — links `mailto:ebo@phatsema.co.za` while displaying `lebo@` |
| Header email link | Working — `mailto:info@phatsema.co.za` |
| Phone links | **None** — zero `tel:` links sitewide; three inconsistent numbers published as plain text |
| Contact form | Working, but 3 fields, no required attributes, no validation, no spam protection, no qualification |
| WhatsApp widget | **Working** — the most reliable conversion channel on the site |
| Service-specific enquiry forms | **Do not exist** |
| Downloadable capability statement | **Does not exist** |
| Equipment enquiry | **Does not exist** |
| Career applications | Email only — `mailto:hr@phatsema.co.za`; no form, no upload, no acknowledgement |
| Newsletter sign-up | **Does not exist**, despite a page named "Newsletter" |

In practice a visitor has two working routes: a generic three-field form, and WhatsApp. Everything else is broken, misrouted or absent.

### Friction inventory

1. **Broken primary CTA on every page** — the highest-severity conversion defect on the site.
2. **Enquiries routed to another entity's domain** from six service pages. **[Assumption]** that `info@phatsema-mining.co.za` is not monitored by the Projects & Supplies team — this must be confirmed, because if it is unmonitored, service-page enquiries have been disappearing entirely.
3. **No tappable phone number**, on a site claiming 24-hour availability.
4. **No quote request** — the action every commercial visitor actually wants to take.
5. **No service context in the form.** An enquiry from the Lowbed page is indistinguishable from one about steel fabrication.
6. **No file upload**, so scopes, drawings and tender documents cannot be attached.
7. **No response commitment**, so submitting feels like a gamble.
8. **Three phone numbers** with no explanation of which to use.
9. **No spam protection**, so genuine enquiries risk being buried.
10. **No downloadable company profile** — the single most requested document in industrial procurement.
11. **No acknowledgement or reference number** after submission.
12. **CSI has no CTA at all**; Newsletter has no subscription; Careers has no form.

### Recommended conversion architecture

**Every page** should carry three persistent, working actions: **Call** (`tel:`), **WhatsApp**, and **Request a Quote**. On mobile these belong in a fixed bottom bar.

**Every service page** should end with a service-aware quote request pre-filled with that service, alongside a downloadable capability statement for that service line.

**The quote request** should capture, in a short multi-step flow rather than one long form: service required; equipment type (where relevant); project location; project start date and duration; material type and estimated volume (for crushing, screening and haulage); company name; contact name, email and phone; supporting document upload; and how they found Phatsema.

**Progressive disclosure matters here.** Asking twelve questions on one screen suppresses completion; asking them across two or three short steps, with the easy questions first, generally does not. The form should also always offer an "I'd rather talk to someone" escape hatch to phone or WhatsApp.

**After submission:** an immediate on-screen confirmation with a reference number, an automated email acknowledgement stating the response time, and internal routing to the correct service owner.

### Recommended direction

| # | Problem | Why it matters | Proposed improvement | Expected benefit | Priority |
|---|---------|----------------|----------------------|------------------|----------|
| V1 | Broken hero mailto on 13 pages | Every page's primary action fails | Fix immediately on the current site; replace with a real quote CTA at rebuild | Recovers lost enquiries now | **Critical** |
| V2 | Service CTAs to the wrong domain | Enquiries may be going nowhere | Verify the mailbox; reroute to the Projects quote flow | Stops potential total loss of service-page leads | **Critical** |
| V3 | No `tel:` links | Mobile visitors cannot call in one tap | Add sitewide with a mobile action bar | Direct lift in calls | **Critical** |
| V4 | No quote request | The primary commercial action is unavailable | Build a service-aware, multi-step quote workflow | Higher volume and quality of enquiries | **Critical** |
| V5 | No spam protection | Real enquiries lost in noise | CAPTCHA/honeypot plus rate limiting | Protects the working channel | **Critical** |
| V6 | No capability statement to download | Procurement's most-requested document is unavailable | Gated PDF per service line plus a group profile | Lead capture plus procurement enablement | **High** |
| V7 | No acknowledgement or SLA | Uncertainty suppresses submissions | Confirmation screen, reference number, automated acknowledgement | Higher completion and better experience | **High** |
| V8 | Careers is email-only | Applications untracked, candidates unacknowledged | Application form with CV upload | Better recruitment funnel | **High** |
| V9 | No enquiry tracking | Improvement cannot be demonstrated | Analytics with conversion goals and source attribution | Provable ROI | **Critical** |
| V10 | CSI and Newsletter have no actions | Two audiences reach dead ends | Partnership enquiry; real newsletter sign-up | New relationships and a marketing list | **Medium** |

---

## 17. Competitive positioning

A brief benchmark against established South African industrial, plant-hire and equipment businesses — used to identify sector norms, not to copy. Named companies are referenced only as publicly observable examples of standard practice.

### Sector norms Phatsema does not currently meet

**Technical credibility through published specifications.** Bell Equipment publishes per-model data sheets as downloadable PDFs, including load capacity and ground-pressure figures. ELB Equipment presents itself through a structured, franchise-organised equipment catalogue. The norm in this sector is that a buyer can find the machine, read its specification, and enquire about that specific machine. Phatsema publishes no specifications at all outside Steel Services, and no catalogue.

**Project evidence.** Established operators publish project references with client, location, scope and outcome. Phatsema publishes none — no named project anywhere on the site — while claiming 598 completed ones.

**Equipment presentation.** The norm is a filterable catalogue with images, specifications and per-item enquiry. Phatsema offers prose descriptions such as "Extensive fleet: earthmoving machinery, forklifts, excavators, and more."

**Safety as a published position.** Zizwe holds DQS certification for an Integrated SHEQ Management System and says so. Generator & Plant Hire publicises NOSA-certified safety protocols alongside its Level 1 B-BBEE status and a stated fleet size of nearly 1,000 units and a 24/7 national response centre. That combination — quantified scale, named certification, explicit availability — is precisely the pattern Phatsema's content gestures at but never substantiates. Phatsema publishes no safety statistic, certification or policy.

**Sustainability.** Larger contractors such as Stefanutti Stocks maintain dedicated sustainability sections. Phatsema mentions environmental care in passing on three pages with no policy or measurement, despite describing dust suppression as a core competency.

**Procurement information.** Established suppliers make vendor onboarding easy — registration numbers, B-BBEE certificates, tax clearance, insurance and safety files, downloadable. Phatsema provides none of this.

**Case studies and quote requests.** Both are standard. Phatsema has neither.

**Mobile experience.** Sector leaders serve optimised, responsive media. Phatsema serves a 13.6 MB video and disables zoom.

### Where Phatsema is competitively strong

- **Genuine service breadth.** Nine integrated lines under one supplier is a real advantage over single-service competitors, and the site does communicate it.
- **Level 1 B-BBEE with 100% black ownership.** In South African procurement this is a significant, scoreable advantage — and the site states it clearly, even if it does not evidence it. Peers like Generator & Plant Hire lead with the same credential, which confirms its commercial weight.
- **Authentic community investment.** The CSI content is more specific, more recent and more human than most competitors publish. This is a genuine differentiator that is currently under-leveraged.
- **Cross-border capability.** A stated footprint across four neighbouring countries is a real differentiator for regional contracts.
- **4IR positioning.** Few mid-size competitors claim automation and predictive maintenance capability. Under-evidenced, but strategically distinctive.

### The competitive conclusion

Phatsema's *business* appears competitive; its *website* is not. The gap is almost entirely evidence: specifications, projects, safety, certifications and procurement documentation. A redesign that delivers polish without delivering evidence would not close it. **The proposal should be framed around evidence, with design as the vehicle rather than the product.**

---

## 18. Future React rebuild considerations

Assessed against what this site actually needs. Several widely used technologies are marked optional or not recommended, because adopting them here would add cost and maintenance burden without solving a real problem.

### Essential

**Next.js (React framework)** — *Requirement it solves:* server-side rendering and static generation for SEO-critical pages; image optimisation; routing; and a route to structured metadata per page. *Why it suits this site:* the site is fundamentally content-led and SEO-dependent, so a client-only React app would be actively harmful. Next.js gives React's component model without sacrificing crawlability, and its built-in image optimisation directly addresses the confirmed 13.6 MB video and 380 KB JPEG problems. *Risks:* more complex than WordPress for non-technical editors; requires a hosting model Phatsema's current provider may not support; framework upgrade cadence is faster than a brochure site strictly needs. *Verdict:* **Essential** if rebuilding in React. If Next.js is rejected, the rebuild case weakens considerably — plain React would be the wrong tool.

**TypeScript** — *Requirement it solves:* type safety across equipment catalogue, service, project and quote-form data structures. *Why it suits this site:* an equipment catalogue with specifications and a multi-step quote form both involve structured data where field mismatches cause silent bugs. *Risks:* slower initial development; requires the maintaining developer to know it. *Verdict:* **Essential** for a data-driven rebuild; optional for a purely static brochure.

**A headless CMS** — *Requirement it solves:* the Phatsema team must be able to add vacancies, CSI stories, projects and equipment without a developer. *Why it suits this site:* the CSI page is actively maintained (most recent entry June 2026) and Careers changes regularly, so editability is proven to matter here, not hypothetical. *Risks:* an ongoing subscription cost; a new interface to learn; over-configuration is a common failure mode. *Verdict:* **Essential.** A rebuild that makes the site harder to update than WordPress would be a step backwards, and this is the most common way industrial rebuilds fail their owners.

**Optimised responsive images** — *Requirement it solves:* the confirmed image and video weight. *Why it suits this site:* mobile visitors on metered data are a core audience. *Risks:* requires disciplined asset workflow. *Verdict:* **Essential.**

**Structured SEO metadata** — *Requirement it solves:* the confirmed absence of Organization, LocalBusiness, Service, JobPosting and BreadcrumbList schema. *Why it suits this site:* `JobPosting` alone unlocks Google Jobs for artisan recruitment; `LocalBusiness` supports the Brits local-search opportunity. *Risks:* must be maintained as content changes. *Verdict:* **Essential.**

**Accessible component patterns** — *Requirement it solves:* the confirmed nine Level A and eight Level AA WCAG 2.2 failures, most inherited from Divi. *Why it suits this site:* a headless UI primitive library (Radix UI or React Aria) provides correct keyboard and ARIA behaviour for the exact components that currently fail — the dropdown menu, the mobile menu and form controls. *Risks:* still requires accessibility knowledge; the library is not a substitute for testing. *Verdict:* **Essential**, and one of the strongest technical arguments for leaving Divi.

**Quote-request workflow** — *Requirement it solves:* the absence of any qualified enquiry capture. *Why it suits this site:* this is the commercial core of the rebuild. Needs multi-step logic, conditional fields by service, file upload, spam protection, service-based routing and acknowledgement. *Risks:* file upload requires storage, virus scanning and POPIA-compliant retention. *Verdict:* **Essential — this is the single highest-value component in the rebuild.**

**Analytics and enquiry tracking** — *Requirement it solves:* the possible complete absence of measurement. *Why it suits this site:* without a baseline, the rebuild's value cannot be demonstrated. *Risks:* requires POPIA-compliant consent handling. *Verdict:* **Essential — and it should be installed on the current site before the rebuild begins**, so there is a before-and-after comparison.

### Recommended

**Tailwind CSS** — *Requirement it solves:* the ~1.2 MB of Divi CSS, of which most is unused on any given page. *Why it suits this site:* utility-first CSS with build-time purging ships only what is used, and enforces a consistent design-token system — directly addressing the confirmed inconsistency in buttons, spacing and typography. *Risks:* verbose markup; a learning curve for a developer inheriting the project; requires design-token discipline to avoid becoming as inconsistent as what it replaced. *Verdict:* **Recommended, not essential.** Any disciplined CSS approach would work; Tailwind's advantage is consistency enforcement, which this site demonstrably needs.

**Dynamic service pages from CMS templates** — *Requirement it solves:* nine service pages currently maintained as nine independently drifting Divi layouts, which is how identical Plasma/Profile descriptions and transposed Bending/Rolling text arose. *Why it suits this site:* one template plus structured content prevents that class of error entirely. *Risks:* over-templating can force dissimilar services into an ill-fitting shape — Loading & Haulage legitimately differs from Steel Services. *Verdict:* **Recommended**, with flexible content blocks rather than a rigid template.

**Equipment catalogue** — *Requirement it solves:* the confirmed absence of any equipment specifications or fleet data. *Why it suits this site:* it is the clearest competitive gap and directly serves the highest-intent visitors. *Risks:* only as good as the data Phatsema supplies, and stale availability data is worse than none. *Verdict:* **Recommended**, conditional on Phatsema committing to maintain it. **[Assumption]** that fleet data exists internally in usable form — this must be confirmed before scoping, as it may be the critical-path dependency for the whole rebuild.

**Project and case-study filtering** — *Requirement it solves:* the total absence of project evidence. *Why it suits this site:* lets a mining visitor see mining work and a construction visitor see construction work. *Risks:* filtering is pointless below roughly 8–10 projects; start with a simple list. *Verdict:* **Recommended**, phased — content first, filtering later.

**Careers management** — *Requirement it solves:* the expired vacancy, email-only applications and absent `JobPosting` schema. *Why it suits this site:* vacancy expiry should be automatic, not manual. *Risks:* CV handling carries POPIA obligations around consent and retention. *Verdict:* **Recommended.**

### Optional

**Motion or GSAP** — *Requirement it solves:* nothing that is currently broken. *Why it might suit:* restrained scroll-reveal can aid comprehension on long technical pages. *Risks:* animation on industrial sites usually costs credibility rather than building it; adds weight; requires `prefers-reduced-motion` handling. *Verdict:* **Optional, and to be used sparingly.** A lightweight approach (CSS transitions or the Web Animations API) covers most needs. Recommending GSAP here would be recommending a library for its own sake — the current site's problem is missing evidence, not missing animation.

**Newsletter publishing** — *Requirement it solves:* the "Newsletter" page with one post and no subscription. *Why it might suit:* supports the 4IR thought-leadership positioning. *Risks:* **[Assumption]** based on one post in fifteen months, there may not be capacity to sustain publishing. A dormant blog is worse than none. *Verdict:* **Optional — and contingent on Phatsema committing to a realistic cadence.** Better to build a light "News & Updates" feed fed by CSI and project milestones than an editorial platform nobody has time to fill.

**Component libraries (MUI, Chakra, shadcn/ui)** — *Verdict:* **Optional and largely unnecessary.** Opinionated component libraries carry visual defaults that fight a distinctive industrial brand, and the site needs relatively few complex components. Headless accessible primitives plus custom styling is the better fit. Adopting a full library here would be popularity-driven, not requirement-driven.

### Explicitly not recommended

**A single-page application without server rendering** — would destroy the site's SEO, which is one of its few genuine current strengths.

**Over-engineered state management (Redux and similar)** — a content site with a quote form has no state complexity that warrants it.

**A full e-commerce platform for equipment hire** — **[Assumption]** hire pricing depends on duration, location, operator and condition, and is unlikely to be transactable online. Enquiry-to-quote is the right model. This should be confirmed with Phatsema, but building a checkout for plant hire would very likely be wasted spend.

### The overriding constraint

The rebuilt site must remain **fast, maintainable, accessible and easy for the Phatsema team to update**. The most likely failure mode is not technical — it is delivering a site so developer-dependent that CSI stories stop being posted and vacancies expire unnoticed, exactly as has already happened on the current site. **Editability is a first-class requirement, not a nice-to-have**, and it should be tested with the actual Phatsema team before launch.

---

## 19. Recommended future sitemap

```
HOME
│
├── ABOUT
│   ├── Our Story (2007 → today, milestone timeline)
│   ├── Leadership & Team
│   ├── Transformation & B-BBEE (Level 1 certificate, ownership, verification)
│   ├── Safety & SHEQ ★ NEW
│   └── Sustainability & Environment ★ NEW
│
├── SERVICES  (clickable hub page listing all nine)
│   ├── Plant Hire
│   ├── Material Handling            (separated from Plant Hire)
│   ├── Loading & Haulage
│   ├── Lowbed & Abnormal Load Transport
│   ├── Crushing & Screening
│   ├── Machine Rebuilding
│   ├── Steel Services & Fabrication
│   ├── Projects & Supplies
│   └── Engineering for 4IR
│       └── each with: overview · capabilities · specifications ·
│           industries served · safety standards · related projects ·
│           downloadable capability statement · service-specific quote request
│
├── EQUIPMENT ★ NEW
│   ├── Browse by category (excavators, loaders, dozers, forklifts, trailers…)
│   ├── Individual equipment pages with specifications
│   └── Per-machine enquiry
│
├── PROJECTS ★ NEW
│   ├── Filter by service · sector · location
│   └── Case studies: client, location, scope, challenge, solution, outcome
│
├── INDUSTRIES ★ NEW
│   ├── Mining · Construction & Civils · Infrastructure
│   └── Industrial & Manufacturing
│
├── COMMUNITY  (renamed from CSI)
│   ├── CSI initiatives (dated, with impact metrics)
│   ├── Local employment & skills development
│   └── Partnership enquiries
│
├── CAREERS  (renamed from Career Page)
│   ├── Current vacancies (auto-expiring, with JobPosting schema)
│   ├── Application form with CV upload
│   ├── Life at Phatsema
│   └── Apprenticeships & training
│
├── NEWS & INSIGHTS  (renamed from Newsletter)
│   ├── Company news · project milestones · industry commentary
│   └── Newsletter subscription (real, POPIA-compliant)
│
├── PROCUREMENT / VENDOR INFORMATION ★ NEW
│   ├── Company registration & compliance documents
│   ├── B-BBEE certificate · tax clearance · insurance
│   ├── Safety file & SHEQ documentation
│   └── Downloadable company profile
│
├── CONTACT
│   ├── Head office (Brits) with map and directions
│   ├── Department & named contacts
│   ├── 24/7 operational support line
│   └── General enquiry form
│
├── REQUEST A QUOTE ★ NEW  (persistent CTA, reachable from every page)
│
└── LEGAL
    ├── Privacy Policy (POPIA-compliant, correct entity)
    ├── Terms & Conditions of Hire ★ NEW
    └── Cookie Policy ★ NEW
```

**Removed:** Customer References (POPIA exposure — replace with permissioned testimonials). **Consolidated:** Yellow Machinery into Plant Hire / Equipment. **Resolved:** the cross-domain Mining link — either brought in-brand or clearly marked as leaving the site.

**Persistent on every page:** Call · WhatsApp · Request a Quote. **Breadcrumbs** throughout.

---

## 20. Prioritised improvement backlog

Severity reflects damage being done now. Priority reflects the order of work. Phase indicates the delivery stage.

### Phase 1 — Immediate corrections (current WordPress site; days, not weeks)

These stop active revenue and reputational loss and do not require a rebuild.

| # | Finding | Affected page | Category | Severity | Business impact | Recommended action | Priority | Phase |
|---|---|---|---|---|---|---|---|---|
| 1 | Hero CTA `mailto:infophatsema.co.za` missing `@` | All 13 pages | Conversion | Critical | Primary CTA fails sitewide; enquiries lost daily | Correct to `info@phatsema.co.za` | Critical | 1 |
| 2 | Service CTAs to `info@phatsema-mining.co.za` | 6 service pages + orphan | Conversion | Critical | Service enquiries may reach no one | Verify mailbox; reroute to Projects | Critical | 1 |
| 3 | Footer link `mailto:ebo@phatsema.co.za` | All 13 pages | Conversion | Critical | Broken email on every page | Correct to `lebo@` | Critical | 1 |
| 4 | Personal mobile numbers published publicly | Customer References | Legal / Privacy | Critical | POPIA exposure; relationship risk | `noindex` and unpublish today | Critical | 1 |
| 5 | Zero `tel:` links sitewide | All pages | Conversion | Critical | Mobile visitors cannot tap to call | Add `tel:` to every number | Critical | 1 |
| 6 | Zoom disabled (`user-scalable=0`) | All pages | Accessibility | Critical | WCAG 1.4.4 failure | Remove from viewport meta | Critical | 1 |
| 7 | Sitewide `nofollow` robots directive | All main pages | SEO | Critical | Suppresses internal link equity | Change to `index, follow` | Critical | 1 |
| 8 | Contact form has no spam protection | Contact | Security | Critical | Only working channel unprotected | Add CAPTCHA/honeypot | Critical | 1 |
| 9 | Expired vacancy is the only listing | Careers | Content | High | Signals a dormant company | Remove or refresh | High | 1 |
| 10 | Spelling: "nees", "zero-hars", "posistion" | About, Careers | Content | High | Undermines credibility | Copy-edit | High | 1 |
| 11 | Privacy Policy names "Phatsema Mining" | Privacy Policy | Legal | High | Possibly unenforceable notice | Correct entity references | High | 1 |
| 12 | Yellow Machinery orphan (Mining-branded) | Yellow Machinery | IA / SEO | High | Brand confusion; keyword cannibalisation | `noindex` and redirect | High | 1 |
| 13 | Duplicate/transposed Steel Services copy | Steel Services | Content | Medium | Looks careless on the best page | Rewrite the four descriptions | Medium | 1 |
| 14 | No `Sitemap:` in robots.txt | Site-wide | SEO | Medium | Slower discovery | Add the directive | Medium | 1 |
| 15 | 13.6 MB homepage video | Home | Performance | High | Punishes mobile visitors | Compress and defer | High | 1 |
| 16 | Analytics possibly absent | Site-wide | Measurement | Critical | No baseline for any improvement | Install analytics + conversion goals | Critical | 1 |

### Phase 2 — Content and credibility improvements

| # | Finding | Affected page | Category | Severity | Business impact | Recommended action | Priority | Phase |
|---|---|---|---|---|---|---|---|---|
| 17 | Unsupported statistics (598 / 1K+ / 100+ / 18 yrs) | About | Credibility | Critical | Unverifiable claims undermine all others | Verify with Phatsema; publish only defensible figures | Critical | 2 |
| 18 | B-BBEE Level 1 claimed without evidence | Home, About | Credibility | Critical | Most valuable credential unsubstantiated | Publish certificate, agency, validity | Critical | 2 |
| 19 | No safety content anywhere | Site-wide | Credibility | Critical | Disqualifying for mining procurement | Safety & SHEQ page with real statistics | Critical | 2 |
| 20 | No named clients or case studies | Site-wide | Credibility | Critical | No evidence of delivery | Build 6–10 permissioned case studies | Critical | 2 |
| 21 | No procurement documentation | Site-wide | Credibility | Critical | Vendor onboarding impossible | Procurement hub with downloadables | Critical | 2 |
| 22 | No equipment specifications | 8 of 9 service pages | Content | High | Buyers cannot assess fit | Gather and publish fleet data | High | 2 |
| 23 | CEO statement describes the mining business | About | Content | High | Reads as recycled | Rewrite for Projects & Supplies | High | 2 |
| 24 | No downloadable company profile | Site-wide | Conversion | High | Procurement's most-requested document | Produce group and per-service PDFs | High | 2 |
| 25 | CSI has no impact metrics or CTA | CSI | Credibility | High | Strong content delivering no value | Add metrics and a partnership route | High | 2 |
| 26 | 4IR page thinnest against biggest claim | Engineering for 4IR | Credibility | High | Invites a technical audit it cannot survive | Substantiate or reposition honestly | High | 2 |
| 27 | Three inconsistent phone numbers | Site-wide | Content | Medium | Confusion; weakens local SEO | Single consistent NAP structure | Medium | 2 |
| 28 | Generic virtue bullets across service pages | 8 service pages | Messaging | Medium | Indistinguishable from competitors | Replace with verifiable specifics | Medium | 2 |
| 29 | Inconsistent company naming | Site-wide | Content | Medium | Reads as unmanaged | Style guide; apply consistently | Medium | 2 |
| 30 | No local landing page for Brits | Site-wide | SEO | Medium | Easiest geographic win unclaimed | Build a local services page | Medium | 2 |

### Phase 3 — User-experience improvements

| # | Finding | Affected page | Category | Severity | Business impact | Recommended action | Priority | Phase |
|---|---|---|---|---|---|---|---|---|
| 31 | Contact form captures no qualification | Contact | Conversion | Critical | Every lead needs a discovery call | Service-aware multi-step quote request | Critical | 3 |
| 32 | "Solutions" is a dead `href="#"` link | All pages | Navigation | High | No place to compare nine services | Services hub landing page | High | 3 |
| 33 | Dropdown/mobile menu not keyboard accessible | All pages | Accessibility | High | WCAG 2.1.1 and 4.1.2 failures | Accessible menu components | High | 3 |
| 34 | Focus outlines suppressed (10 rules) | All pages | Accessibility | High | WCAG 2.4.7 failure | Restore visible focus states | High | 3 |
| 35 | No `<main>` landmark; heading order broken | All pages | Accessibility | High | Screen-reader navigation degraded | Correct semantic structure | High | 3 |
| 36 | 15 tap targets below 24px | All pages | Accessibility | High | WCAG 2.2 SC 2.5.8 failure | 44px minimum in component system | High | 3 |
| 37 | No mobile action bar | All pages | Conversion | High | Mobile intent not captured | Fixed Call / WhatsApp / Quote bar | High | 3 |
| 38 | Hero eyebrow illegible over photo | Home + 9 pages | Design / A11y | High | Positioning line unread; WCAG 1.4.3 | Overlay scrim and light type | High | 3 |
| 39 | No breadcrumbs | All pages | Navigation | Medium | Orientation and link-equity loss | Add sitewide | Medium | 3 |
| 40 | Footer lists 7 of 9 services | All pages | Navigation | Medium | Two services hidden | Complete and reorganise footer | Medium | 3 |
| 41 | Careers is email-only | Careers | Conversion | High | Applications untracked | Application form with CV upload | High | 3 |
| 42 | No `JobPosting` schema | Careers | SEO | High | Invisible in Google Jobs | Emit schema per vacancy | High | 3 |
| 43 | Cookies used without consent | All pages | Legal | High | Policy conflicts with practice | Consent mechanism; defer third parties | High | 3 |
| 44 | Rendered mobile behaviour unverified | All pages | Mobile | High | Cannot scope mobile work accurately | Device-lab testing pass | High | 3 |

### Phase 4 — Redesign requirements

| # | Requirement | Category | Severity | Business impact | Recommended action | Priority | Phase |
|---|---|---|---|---|---|---|---|
| 45 | Equipment catalogue with specifications | Content / UX | Critical | Serves highest-intent visitors; closes the clearest competitive gap | Filterable catalogue with per-machine enquiry | Critical | 4 |
| 46 | Projects / case-study section | Credibility | Critical | The single biggest credibility gap | Filterable case studies by service, sector, location | Critical | 4 |
| 47 | Service pages rebuilt to the Steel Services standard | Content | High | Eight pages currently cannot be differentiated | Specifications, industries, evidence, enquiry per page | High | 4 |
| 48 | Separate Plant Hire from Material Handling | IA | Medium | Different buyers and search intent | Split into two pages | Medium | 4 |
| 49 | Industries-served section | UX | Medium | Lets visitors self-identify | Mining / Construction / Infrastructure / Industrial | Medium | 4 |
| 50 | Premium industrial visual direction | Design | High | Site reads as a small supplier, not a contractor | New design system; retain logo, palette, watermark | High | 4 |
| 51 | Professional photography programme | Design / Credibility | High | Stock plus WhatsApp imagery undercuts authority | Commission real site, plant and team photography | High | 4 |
| 52 | Scroll-reveal animations leave content permanently invisible | Technical / Content | **High** | Published content (e.g. Steel Services "Rolling" and "Fabrication") is never seen by visitors | Remove dependence on scroll-triggered opacity for content display | High | 4 |
| 52b | Single generic repeated icon across all feature blocks | Design | Low | Icons convey no meaning | Meaningful icon system per service | Low | 4 |
| 53 | Resolve the Mining cross-domain relationship | Brand / IA | High | Three domain variants; visitors leave unknowingly | Decide: consolidate, or clearly signpost | High | 4 |

### Phase 5 — Future technical implementation

| # | Requirement | Category | Severity | Business impact | Recommended action | Priority | Phase |
|---|---|---|---|---|---|---|---|
| 54 | Next.js + TypeScript rebuild | Technical | High | Performance, SEO and accessibility ceilings on Divi | Rebuild with SSR/SSG | High | 5 |
| 55 | Headless CMS | Technical | Critical | Site must stay updatable by the Phatsema team | CMS with tested editorial workflows | Critical | 5 |
| 56 | Quote-request workflow with routing | Technical | Critical | The commercial core of the rebuild | Multi-step form, upload, routing, acknowledgement | Critical | 5 |
| 57 | Accessible component primitives | Technical | High | Resolves inherited Divi WCAG failures | Radix UI / React Aria plus custom styling | High | 5 |
| 58 | Responsive image and video pipeline | Technical | High | Confirmed media-weight problem | AVIF/WebP, `srcset`, streamed video | High | 5 |
| 59 | Full structured-data implementation | Technical | High | Rich results, Google Jobs, local search | Organization, LocalBusiness, Service, JobPosting, Breadcrumb | High | 5 |
| 60 | Security headers and hardening | Technical | High | Currently unverified | Audit and implement CSP, HSTS and related | High | 5 |
| 61 | Analytics with enquiry attribution | Technical | Critical | Proves the rebuild's ROI | Conversion tracking by service and source | Critical | 5 |
| 62 | Careers management with auto-expiry | Technical | Medium | Prevents recurrence of the expired-vacancy problem | CMS-driven vacancies | Medium | 5 |
| 63 | Self-hosted fonts | Technical | Medium | Critical-path and privacy consideration | Remove the external Google Fonts dependency | Medium | 5 |

---

## 21. Recommended next steps

### Immediately (this week, before any proposal is sent)

1. **Fix the three broken email links and add `tel:` links.** Roughly an hour of work on the existing site. It is difficult to justify leaving the primary CTA broken for the duration of a proposal cycle, and doing it now demonstrates good faith.
2. **Unpublish `/customer-references/`.** A POPIA exposure involving three named senior individuals should not wait for a redesign.
3. **Install analytics with conversion tracking.** Without a baseline, neither the current losses nor the rebuild's value can be quantified. Every week without it is a week of lost evidence.

### Before finalising the proposal — information required from Phatsema

The following cannot be resolved from the website and materially affect scope. Several are flagged as assumptions throughout this document and need answers.

1. **Is `info@phatsema-mining.co.za` monitored?** If not, service-page enquiries have been vanishing, and that reframes the entire business case.
2. **Can the four statistics be substantiated** — 598 projects, 1K+ clients, 100+ employees, 18 years? The "1K+" figure in particular looks erroneous.
3. **Is the Level 1 B-BBEE certificate current**, and can it be published with its verification agency and expiry date?
4. **Does fleet data exist internally** in usable form? This is the likely critical-path dependency for the equipment catalogue.
5. **Are there safety statistics and SHEQ certifications** that can be published?
6. **Which clients would consent to being named** in case studies?
7. **What is the intended relationship with Phatsema Mining?** Three domain variants are currently in play, and this decision shapes the information architecture.
8. **Is there capacity to publish content regularly?** This determines whether the news section is an editorial platform or a light updates feed.
9. **Who will maintain the site day to day?** This determines how much CMS configuration is warranted.
10. **Is there existing professional photography**, or must it be commissioned? This is a meaningful line item.
11. **What is the actual enquiry volume today**, and what does the sales team consider a qualified lead?

### For the proposal itself

Frame the engagement around **evidence and enquiries, not appearance**. The strongest available argument is not that the site looks dated — it is that a company with nine service lines currently has no working enquiry path from any of them, publishes no proof of anything it claims, and cannot be onboarded as a vendor from its own website. That is a commercial problem with a measurable cost, and it is what a redesign should be sold as solving.

Propose in **three stages**: an immediate remediation sprint on the current site; a content and credibility programme that assembles the evidence (this is the long pole, and it depends on Phatsema, not on the developer); and the React rebuild, which should follow the content rather than precede it. Building a beautiful new site and then discovering there are no project photographs, no safety statistics and no fleet data to put in it is the most common and most expensive way this kind of project fails.

Finally, be explicit about **what is being preserved**: the brand identity, the nine-service architecture, the CSI content, the Steel Services model, the service-page metadata and the WhatsApp channel. Phatsema has built something real over nearly twenty years. The proposal should read as an argument for representing that properly — not as a critique of what they have.

---

## Appendix — Verification status

**Corrected during verification:** an initial finding that the "Why Work With Phatsema" blocks rendered a literal `=` character was **wrong** — direct inspection showed a correctly loading `ETmodules` icon font glyph (`U+E052`), and the `=` was an artefact of plain-text extraction. The finding has been revised. Conversely, verification surfaced a defect not visible in the page source: two Steel Services cards remain permanently invisible at `opacity: 0` after a full scroll.

**Directly confirmed on the live site:** all broken and misrouted links (all four `mailto` variants confirmed co-existing on a single service page); the absence of `tel:` links; contact-form structure, validation and spam protection; viewport zoom lock; missing `<main>`; heading-order defects; dropdown and mobile-menu semantics; `outline:none` rule count; tap-target measurements; robots meta directives on every page; `robots.txt` contents; XML sitemap contents including both orphaned pages; duplicate and empty metadata; the 13.6 MB video and image file sizes; CSS and JS weights; TTFB and load timings; the absence of console errors; HTTPS; Divi/WordPress versions; all quoted spelling errors and duplicated copy; the About page counter values and their JavaScript dependency; body typography metrics; CSS breakpoints; and fixed/sticky element inventory.

**Labelled as assumptions requiring verification:** whether the mining-domain mailbox is monitored; whether analytics exists; caching and security-header configuration; Core Web Vitals field performance; rendered layout behaviour at narrow viewport widths; whether the statistics are placeholders or genuine claims; whether internal fleet data exists; whether a Google Business Profile exists; the maturity of the 4IR capability; whether hire pricing could be transacted online; and all inferences about visitor abandonment behaviour, which are consistent with the evidence but unproven without analytics.

**Explicitly not done, per the brief:** no redesign, no mock-ups, no code, no rewritten site copy, and no invented clients, certifications, projects, statistics or search-volume figures.

**Out of scope by agreement:** `phatsemamining.co.za` was excluded from the audit at Phatsema's indication that it is an older site. Its presence in the main navigation is nevertheless reported as an information-architecture and brand-coherence finding.

---

**Sources consulted for competitive benchmarking:** [Bell Equipment](https://www.bellequipment.com/mining-construction/), [Bell Equipment B30E data sheet](https://www.bellequipment.com/Media/Default/Products/Mining%20and%20Construction/Articulated%20Dump%20Trucks/Models/B30E/1508-B30E_Pin3_DataSheet_web.pdf), [ELB Equipment](https://elbequipment.co.za/), [Babcock International South Africa](https://www.babcock.co.za/news/expanded-crane-fleet-for-mining-sector/331/), [Stefanutti Stocks sustainability](https://www.stefstocks.com/sustainability/), [Generator & Plant Hire SA profile](https://www.zoominfo.com/c/generator--plant-hire-sa/438899861).
