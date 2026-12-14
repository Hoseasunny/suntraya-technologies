# SUNTRAYA Website Experience & Visual Design Blueprint

**Status:** Proposed design specification for review  
**Date:** 14 December 2026  
**Governing strategy:** [WEBSITE_RESEARCH_AND_STRATEGY.md](./WEBSITE_RESEARCH_AND_STRATEGY.md)  
**Implementation baseline:** [WEBSITE_IMPLEMENTATION_STATUS.md](./WEBSITE_IMPLEMENTATION_STATUS.md)  
**Scope:** Public company website only

This document translates the approved company strategy into a concrete experience, content, visual and interaction specification. It is the design contract for the next implementation pass. It does not authorise a change to the current service scope, a framework migration, a production deployment or a merge.

---

## 1. Product and commercial objective

The website is SUNTRAYA's public sales and credibility surface. Its job is to help a suitable visitor understand what the company can build, decide whether the company may be a fit, inspect credible evidence of capability, and start a project conversation.

The experience must answer these questions quickly:

1. What does SUNTRAYA do?
2. Which business problems can it help solve?
3. What does working with the company look like?
4. What evidence can a visitor inspect?
5. How can a visitor discuss a project?

### Primary conversion

A qualified project enquiry. The site should make the next step obvious without forcing visitors through a long funnel.

### Secondary conversions

- Explore a service in more depth.
- Inspect a demonstration or collaborative project.
- Read a relevant technical insight.
- Return to the contact route from any major page.

### What the site is not

- Not a SaaS product portal.
- Not a cybersecurity services catalogue in this launch phase.
- Not a personal student portfolio.
- Not a fictional large-agency website.
- Not a collection of decorative effects with no commercial purpose.

SUNTRAYA is an emerging company. The design must communicate confidence through clarity, craft, technical depth and honest evidence—not invented scale, client logos, testimonials, statistics or credentials.

---

## 2. Audience and decision journeys

Design for the visitor's problem and decision context, not for a generic technology audience.

### A. Business owner or founder

**Typical need:** A credible website, a custom business application, workflow automation, an MVP or a better way to use business data.

**Questions:** Can this team understand my business? Can they deliver something practical? What will the process involve? How do I start without knowing all the technical details?

**Journey:** Home → Software Development or Data Solutions → relevant capability/demonstration → process → Contact.

**Content emphasis:** Business problem, practical outcome, scope, collaboration, clear next step. Avoid jargon-first explanations.

### B. Operations or department lead

**Typical need:** Reduce manual reporting, consolidate data, improve visibility, automate repetitive work or replace fragile spreadsheets.

**Questions:** Can the work fit existing processes? What data is needed? What will the deliverable look like? Can the solution be maintained?

**Journey:** Home → Data Solutions → Data Analytics → example workflow/dashboard → Contact.

**Content emphasis:** Before/after workflow, data inputs and outputs, decision value, delivery stages, maintainability and responsible handling of data.

### C. Technical lead or product owner

**Typical need:** A development partner for an application, API, integration, data pipeline or prototype.

**Questions:** Is the team technically grounded? Can it work with existing systems? How are quality, security and handover handled?

**Journey:** Home → Services → specific service → Work/Insights → delivery approach → Contact.

**Content emphasis:** Architecture thinking, engineering practices, integration boundaries, testing, documentation, deployment and ownership.

### D. International prospect

**Typical need:** A capable, responsive delivery partner who can communicate clearly across geography and time zones.

**Questions:** Is the company legitimate? What does it actually offer? How does remote collaboration work? What evidence supports its claims?

**Journey:** Home → About → Services → Work → Contact.

**Content emphasis:** Plain international English, transparent company stage, clear engagement process, accurate contact details and evidence-led claims.

### Journey design rules

- Every major page must have one dominant next action.
- Service pages must link to relevant proof and the contact route.
- Work pages must explain the context, contribution and evidence—not merely display a project name.
- Contact must be reachable in one obvious action from the main navigation.
- Do not require account creation, newsletter signup or a booking tool to make an enquiry.

---

## 3. Brand and visual direction

### Chosen direction: Editorial engineering

The site should feel like a thoughtful technology studio with strong engineering judgement: editorial composition, precise typography, technical diagrams and selected expressive motion.

Combine:
- **Editorial structure:** asymmetric layouts, strong headlines, clear reading rhythm and intentional whitespace.
- **Engineering detail:** diagrams, data marks, interface crops, code-adjacent details and restrained technical annotations.
- **Commercial clarity:** service outcomes, process, proof and contact actions remain easy to find.
- **Human tone:** direct language, considered imagery and no exaggerated futuristic language.

This is not a generic agency template and not a cyberpunk dashboard.

### Brand palette

| Token | Value | Use |
|---|---|---|
| Navy | `#14243D` | Primary dark surface, headings and strong structural areas |
| Deep orange | `#B84A0E` | Main brand accent, important emphasis and primary actions |
| Bright orange | `#E87524` | Small highlights, active indicators and motion details |
| White | `#FFFFFF` | Light-theme text/surface where contrast and context permit |

The palette is fixed as the direction; exact semantic shades may be tuned after contrast testing. Do not apply orange to every component. Orange should create hierarchy, not visual noise.

### Theme behaviour

- Light and dark themes must feel like two deliberate versions of the same brand.
- Light theme should use a warm, very light neutral canvas rather than a glaring white page everywhere.
- Dark theme should use layered navy/charcoal surfaces, not pure black.
- Body text and muted text must remain comfortably readable in both themes.
- Theme choice must persist using the existing implementation approach and must not cause a flash of the wrong theme on load.
- Images and diagrams must retain legibility in both themes; use theme-aware artwork where necessary.

### Typography

- **Headings:** Manrope.
- **Body/UI:** Inter.
- Use a small, intentional type scale with strong contrast between display, section and body text.
- Headlines should be concise and specific. Avoid oversized multi-line slogans that push useful content below the fold.
- Body copy should generally be 16–18px on desktop and remain at least 16px on mobile for core reading.
- Use tabular numerals for metrics, dates and technical values where alignment matters.
- Limit long line lengths; target roughly 60–75 characters for reading paragraphs.

### Logo and identity

The current SVG mark is provisional. Keep it in use only as a clearly provisional implementation asset until rights-cleared final artwork is supplied. Do not invent a complex symbol or add decorative logo animations to compensate for unfinished identity work.

---

## 4. Information architecture and navigation

### Primary navigation

1. Home
2. About
3. Services
4. Work
5. Insights
6. Contact

The primary CTA is **Start a project** or **Discuss a project**. Choose one phrase and use it consistently.

### Services structure

**Software Development**
- Web Development
- Custom Web Applications
- Business Software & Workflow Automation
- APIs & Integrations
- MVP / Product Prototyping (only where delivery capacity supports the scope)

**Data Solutions**
- Data Analytics & Reporting
- Business Intelligence Dashboards
- Data Preparation & Pipelines
- Database Design
- Data Science Prototypes

These are capabilities under two divisions, not separate business brands. Only create dedicated pages where there is enough useful content to explain the problem, approach, deliverables and next step. Do not create thin SEO pages for every phrase.

### Work structure

- Work index with clear filters only if the number of real entries justifies them.
- Individual case-study or demonstration pages.
- Every entry must be labelled accurately as client work, personal work, open-source contribution, collaboration or demonstration.
- No fictional client logos, outcome metrics or endorsements.

### Insights structure

- Editorial index with categories/tags only where they improve discovery.
- Article pages with readable typography, author/date only when known, related service links and a clear contact CTA.
- No placeholder article counts or fake author profiles.

### Footer

Include:
- Short, factual company description.
- Links to primary pages and both service divisions.
- Contact route using confirmed details only.
- Privacy and Terms.
- Social links only when the company controls and maintains those profiles.
- Copyright year generated correctly.
- No invented office address or phone number.

---

## 5. Page-by-page experience blueprint

The following describes section order, purpose and composition. It is a layout contract, not final copy. Final copy must remain truthful and be written for the audience's problem.

### 5.1 Home

**Purpose:** Explain the company, establish a distinct visual identity, direct visitors to the right service and make the enquiry route obvious.

**Above the fold**
- Compact header with clear navigation and one primary CTA.
- Hero with a strong, specific headline about building software and making data useful.
- Supporting copy naming the two service divisions in plain language.
- Primary CTA to discuss a project; secondary text link to explore services or work.
- A distinctive visual on the right or behind the content: a custom animated systems/data composition, not a generic stock photo or a decorative empty orbit.
- Keep headline, service proposition and CTA visible at common laptop and mobile viewport sizes without excessive vertical padding.

**Section 2 — Capability overview**
- Two substantial editorial service panels: Software Development and Data Solutions.
- Each panel explains problems addressed, examples of deliverables and links to its service page.
- Use distinct visual treatments: a software system/interface composition for the first, a data flow/analytics composition for the second.
- Avoid two identical white cards with an icon and paragraph.

**Section 3 — How we approach a project**
- A clear four-stage sequence: Understand → Define → Build → Validate & hand over.
- Explain that scope, deliverables and timeline are agreed before work begins.
- Present as a connected process diagram or horizontal editorial timeline on desktop and a vertical sequence on mobile.

**Section 4 — Selected work**
- Feature only verified examples.
- Each item includes a meaningful visual (actual screenshot, diagram or labelled demonstration), a short problem/context statement, the contribution and a link to details.
- Distinguish personal, collaborative and demonstration work visibly but tastefully.
- If there is insufficient evidence for three strong items, show fewer rather than filling the grid with weak placeholders.

**Section 5 — Technical point of view / Insights**
- Show one or two genuinely published articles or technical notes.
- Connect each article to a service capability.
- Do not create a fake activity feed or pretend a publishing schedule exists.

**Section 6 — Closing CTA**
- Strong but concise invitation to discuss a project.
- State what information helps start the conversation: the problem, desired outcome, existing systems/data and rough timing.
- Keep this visually distinctive without a giant empty gradient panel.

### 5.2 About

**Purpose:** Establish who SUNTRAYA is, how it works and what a prospect can reasonably expect.

Recommended sequence:
1. Direct introduction: emerging software and data solutions company.
2. Operating philosophy: understand the problem, build the right-sized solution, validate and hand over clearly.
3. Capabilities overview linking to the two service divisions.
4. Working principles: clarity, practical engineering, responsible data handling, maintainability and honest communication.
5. Company stage statement: be transparent about being an emerging company; do not imply a large team or long track record.
6. CTA to discuss a project.

Use a strong editorial text/image composition with a custom process or systems visual. Do not invent a founder biography, staff photographs, office, company history or values theatre.

### 5.3 Services overview

**Purpose:** Help a visitor self-select the relevant service and understand the breadth without being overwhelmed.

Recommended sequence:
1. Short service proposition.
2. Two clear division sections with their core capabilities.
3. Problem-to-deliverable examples for each division.
4. How projects are scoped and delivered.
5. Relevant work/insights links.
6. CTA.

The page should explain what SUNTRAYA can take on now. Avoid claims that exceed current delivery capacity. Keep future SaaS and cybersecurity product plans out of this page.

### 5.4 Software Development

**Purpose:** Turn a broad software need into a clear conversation.

Recommended sequence:
1. Hero: business software built around a real workflow or customer need.
2. Common problems: disconnected tools, manual processes, poor customer experience, no fit-for-purpose application.
3. Capabilities: websites, web applications, internal tools, APIs/integrations, workflow automation and scoped prototypes.
4. Example delivery path: discovery, requirements, UX/architecture, implementation, testing, deployment and handover.
5. Engineering quality: responsive design, accessibility, maintainability, security-aware implementation, documentation and testing.
6. Relevant work evidence.
7. FAQ covering scope, existing systems, ownership/handover and ongoing support—only make commitments the company can honour.
8. CTA.

Use actual interface compositions or annotated system diagrams. Do not rely on code screenshots as the main visual proof.

### 5.5 Data Solutions / Data Analytics

**Purpose:** Help organisations understand how data work can improve reporting, visibility and decisions.

Recommended sequence:
1. Hero: turn fragmented or underused data into reliable information for decisions.
2. Common problems: manual reporting, inconsistent records, scattered sources, unclear performance and slow analysis.
3. Capabilities: preparation, analysis, dashboards, reporting, pipelines, database design and prototypes.
4. Example flow: source data → validation/cleaning → modelling → analysis → visualisation/reporting.
5. Deliverables and handover: documented definitions, reproducible workflows, dashboards, reports and maintainable pipelines where agreed.
6. Relevant work evidence.
7. FAQ covering data access, formats, privacy, refresh cadence and scope.
8. CTA.

Visuals should use plausible, clearly labelled illustrative data unless real, permission-cleared data is available. Never present fabricated metrics as company results or client outcomes.

### 5.6 Work index and detail pages

**Purpose:** Provide credible proof of thinking and execution.

Each work card must show:
- Project name.
- Type label (client / personal / collaborative / open-source / demonstration).
- Problem or purpose.
- SUNTRAYA's actual contribution.
- One meaningful image or diagram.
- Link to a detailed page where available.

Each detail page should follow:
1. Context and project type.
2. Problem or objective.
3. Constraints and requirements.
4. Approach and design decisions.
5. Implementation and technology (only what was actually used).
6. Evidence: screenshots, diagrams, test output or repository link where public and appropriate.
7. Outcome stated carefully. If no measured outcome exists, say what was built and what was validated.
8. Lessons or next steps.
9. Related service and project enquiry CTA.

Never infer client permission from a public repository. Remove secrets, personal data and sensitive operational details from screenshots.

### 5.7 Insights index and article

**Purpose:** Demonstrate useful technical thinking and create durable search content.

Index:
- Editorial headline and concise description.
- Clear article list with category/date only when accurate.
- Search/filter only if the content volume justifies it.
- Related service CTA.

Article:
- Comfortable reading width.
- Clear H1/H2 hierarchy, code blocks and accessible tables.
- Reading progress indicator only if it is lightweight and useful.
- Related articles/services based on actual content.
- CTA at the end, not intrusive popups.

Publish fewer, more useful articles. Do not use AI-generated filler or keyword-stuffed content.

### 5.8 Contact

**Purpose:** Make a first conversation easy and set expectations.

Recommended composition:
- Clear invitation and short explanation of what happens after submission, once a response process is confirmed.
- Minimal form: name, email, organisation (optional), service interest, project summary and optional timeline/budget range only if operationally useful.
- Clear field labels, validation and helpful error messages.
- Explicit loading, success, failure and unavailable states.
- Alternative contact channel only when confirmed and monitored.
- Privacy link near the submit action.

Do not claim an enquiry was sent unless the Worker confirms successful delivery. Until end-to-end delivery is tested, show a clear unavailable state. Do not publish an unmonitored email or phone number.

### 5.9 Privacy, Terms and 404

- Legal pages must reflect actual operations and receive appropriate review; design polish is not a substitute for legal accuracy.
- Use a readable narrow text column, clear headings and update dates where accurate.
- 404 page should explain the issue, link home and services, and offer contact only where appropriate.
- Preserve the site base path and ensure direct route refreshes work on GitHub Pages.

---

## 6. Image and visual asset art direction

The current CSS-only geometric illustrations are not enough to carry the visual identity or prove delivery capability. The next design pass must introduce meaningful visual evidence and a coherent asset system.

### Asset priority

1. **Real project evidence:** permission-cleared screenshots, diagrams, charts, product captures and repository visuals.
2. **Custom SUNTRAYA visuals:** original system diagrams, data-flow illustrations, abstract technical compositions and interface mockups created specifically for the brand.
3. **Photography:** only where it adds human or contextual value; use authentic, rights-cleared images, not generic smiling-team stock.
4. **Decorative texture:** restrained grids, data marks, line work and subtle animated particles only as supporting layers.

### Homepage hero visual

Create one signature visual composition that communicates software and data working together. It may combine:
- A central application/interface frame.
- Connected data nodes or a flow path.
- Small labelled system components.
- Subtle moving signals that indicate information moving through a system.
- Orange used as a signal/highlight against navy and neutral surfaces.

It must have a clear visual hierarchy and should still look intentional when animation is disabled. It should not look like an arbitrary orbital graphic, generic AI brain, random code rain or an unreadable fake dashboard.

### Service visuals

- Software Development: real interface crops, component relationships, API/system maps, workflow diagrams.
- Data Solutions: data pipeline, transformation stages, dashboard excerpts and clearly labelled illustrative charts.
- Work: actual project captures wherever possible; otherwise a custom diagram clearly labelled as a conceptual or demonstration visual.

### Image implementation rules

- Use responsive image sources and modern formats (AVIF/WebP where supported, with a fallback).
- Include intrinsic width and height or aspect ratio to prevent layout shift.
- Do not lazy-load the primary above-the-fold hero image; lazy-load below-the-fold media.
- Use descriptive alt text for informative visuals; empty alt for decorative images.
- Compress assets and avoid shipping oversized desktop images to mobile.
- Avoid text baked into raster images where the same content can be accessible HTML.
- Respect licensing and retain source/permission notes for externally sourced assets.

---

## 7. Motion and animated background system

Motion is a deliberate part of the visual identity, not a requirement to animate every section. It should make the interface feel responsive and alive while keeping reading and navigation calm.

### Motion principles

- Every animation must communicate hierarchy, state, direction or system activity.
- Prefer short, smooth transitions over continuous movement.
- Use transforms and opacity for most animation; avoid animating layout dimensions or properties that cause expensive reflow.
- Do not use scroll-jacking, auto-advancing carousels, cursor-following effects or motion that delays access to content.
- Motion must not reduce text contrast or obscure interactive controls.
- Do not make the site depend on animation to reveal essential content.

### Approved motion patterns

| Pattern | Behaviour | Guidance |
|---|---|---|
| Hero system animation | Slow data signals move along a small number of paths; nodes respond subtly | Continuous but low amplitude; pause when offscreen where practical |
| Section entrance | Content fades and translates slightly into place | One-time reveal; never hide content if JS fails |
| Navigation | Underline/indicator and menu transitions | Fast and state-driven |
| Buttons and links | Small colour/position response | Immediate feedback; no bounce |
| Service diagrams | A signal highlights a path or stage | Trigger on hover/focus or once on entry |
| Work visuals | Small crop/scale or overlay shift | Respect reduced motion; avoid large zooms |
| Theme change | Controlled colour transition | Avoid flashing or long transitions |

### Motion timing

- Microinteraction: approximately 120–180ms.
- Menu and component transitions: approximately 180–260ms.
- Section reveal: approximately 350–550ms.
- Continuous ambient motion: slow, subtle and not attention-demanding.

These are starting ranges, not rigid values. Motion should be evaluated on real devices.

### Animated backgrounds

Use a small number of purposeful backgrounds:
- Hero: a subtle grid/technical field with animated signal paths.
- One mid-page section at most: low-contrast moving data lines or a restrained gradient drift.
- Other sections: static surfaces and composition provide rhythm.

Do not apply animated backgrounds to every section. Avoid heavy canvas/WebGL effects unless a measured need and performance budget justify them. CSS/SVG should be the default for simple motion.

### Accessibility and failure behaviour

- Respect `prefers-reduced-motion: reduce`; remove non-essential continuous motion, parallax and reveal movement.
- Provide a static visual fallback.
- Essential content must be visible without animation or JavaScript.
- Ensure focus is never moved by animation.
- Any motion lasting more than five seconds that starts automatically and runs alongside other content must be evaluated for a pause/stop mechanism under WCAG requirements.
- Test keyboard, touch and reduced-motion settings.

---

## 8. Interaction specification

### Header and navigation

- Sticky or fixed positioning only if it does not consume excessive viewport height.
- Desktop navigation should remain compact and predictable.
- Mobile menu must expose a clear open/close control, trap no focus unnecessarily, close on Escape and return focus to the trigger.
- Active route state must be visually and programmatically clear.
- Theme toggle must have an accessible name that describes the action/current state.
- Search must return useful pages and articles; no empty decorative search field.

### Service exploration

- Service panels and links should be fully keyboard operable.
- Use clear links such as “Explore software development” rather than making a whole panel clickable with hidden destinations.
- Diagrams may highlight a path on hover and keyboard focus; no information should exist only on hover.

### Work exploration

- Work cards must open the relevant detail page.
- If filters exist, they must be useful, accessible and reflect the actual content categories.
- Do not introduce filters while there are too few entries to justify them.

### Contact form

- Associate labels and help text with controls.
- Validate on submit and communicate field-level errors.
- Preserve entered values after recoverable errors.
- Announce status updates accessibly.
- Prevent duplicate submissions while a request is pending.
- Treat API errors as errors; never display false success.
- Keep server-side validation authoritative.

### General interaction rules

- All controls must have visible hover, focus and active states.
- Touch targets should be comfortably usable; aim for at least 44×44 CSS pixels where practical.
- Avoid nested interactive elements.
- No interaction should require precise pointer movement.
- Provide useful empty, loading, success and failure states.
- Do not add a chatbot, newsletter popup, account system or scheduling widget without a clear business need.

---

## 9. Design tokens and layout system

The existing stylesheet should be audited and consolidated into semantic tokens rather than adding isolated one-off values.

### Layout

- Main content max width: approximately 1200–1280px.
- Reading content max width: approximately 680–760px.
- Wide visual sections may extend beyond the reading width but should retain consistent alignment.
- Desktop grid: 12-column conceptual grid with flexible gutters.
- Mobile: single-column layout with deliberate order and spacing.
- Use consistent outer page gutters that scale with viewport width.

### Spacing scale

Use a consistent 4px base rhythm. Suggested semantic steps:

| Token | Value |
|---|---:|
| 1 | 4px |
| 2 | 8px |
| 3 | 12px |
| 4 | 16px |
| 5 | 24px |
| 6 | 32px |
| 7 | 48px |
| 8 | 64px |
| 9 | 80px |
| 10 | 112px |

Large section spacing should be varied by content density and hierarchy; do not apply the maximum gap between every section.

### Shape and depth

- Prefer square or modestly rounded geometry.
- Default card radius should be restrained (roughly 8–14px); larger radii only for specific visual compositions.
- Use borders and surface contrast before shadows.
- Shadows should be subtle and functional, not a floating-card aesthetic everywhere.
- Avoid pill-shaped containers except for small tags or compact controls.

### Responsive breakpoints

Design and test at a minimum of:
- 320px
- 375px
- 430px
- 768px
- 1024px
- 1280px
- 1440px
- 1600px

Suggested layout transitions:
- Small mobile: 320–374px.
- Mobile: 375–767px.
- Tablet: 768–1023px.
- Desktop: 1024–1279px.
- Wide desktop: 1280px and above.

Do not assume a breakpoint alone guarantees a good layout. Verify actual wrapping, image crop, heading line breaks, navigation and CTA placement.

### Responsive behaviour

- Hero composition stacks on mobile with text first and visual second unless testing proves a better order.
- Navigation becomes a compact menu without hiding the contact action.
- Two-column service layouts become stacked editorial sections, not tiny cards.
- Process diagrams become vertical sequences.
- Work visuals preserve useful crop and context.
- Body text remains readable; no horizontal overflow.
- Avoid large fixed-height hero sections on mobile.

---

## 10. Accessibility, performance, SEO and privacy requirements

### Accessibility

Target WCAG 2.2 AA. Verify:
- Semantic landmarks and heading order.
- Keyboard-only navigation and visible focus.
- Contrast in both themes.
- Labels, errors and status announcements.
- Reduced-motion behaviour.
- Touch target usability.
- Text resizing and zoom.
- Alt text and decorative image handling.
- Menu/search behaviour and focus return.
- No colour-only communication.

Automated scans are useful but do not replace manual keyboard and screen-reader checks.

### Performance

Targets:
- LCP ≤ 2.5 seconds.
- INP < 200 milliseconds.
- CLS < 0.1.

Implementation expectations:
- Keep the hero lightweight and prioritise its critical assets.
- Lazy-load below-the-fold images.
- Avoid unnecessary dependencies and large animation libraries.
- Prefer CSS/SVG for lightweight visual motion.
- Split routes/content where justified by actual bundle measurements.
- Avoid long main-thread tasks and layout-shifting media.
- Measure on mobile throttling, not only a fast development laptop.

### SEO and discoverability

- Unique, useful title and description for each indexable page.
- Correct canonical URLs and base-path handling.
- Crawlable internal links and meaningful link text.
- Valid sitemap and robots rules.
- Structured data only for verified organisation facts.
- Open Graph/Twitter metadata and preview images.
- Article metadata reflects real publication details.
- No thin, duplicate or keyword-stuffed service pages.

### Privacy and security

- Collect only information needed to respond to a project enquiry.
- Keep secrets out of frontend bundles and repository history.
- Validate on the server; CORS is not authentication or abuse prevention.
- Confirm retention, access, deletion and provider processing arrangements.
- Review Kenya Data Protection Act and ODPC applicability against actual operations.
- Do not add analytics or tracking until purpose, notice, consent and retention are addressed.
- Do not expose private project data in public screenshots or diagrams.

---

## 11. Technical implementation constraints

Preserve the current stack unless a documented technical limitation demonstrates that it cannot meet the requirements.

- React 18 + TypeScript + Vite.
- Existing React Router structure and GitHub Pages base-path behaviour.
- Existing Markdown-powered Insights publishing.
- Existing Cloudflare Worker + Resend enquiry direction.
- Existing theme, navigation and search functionality unless a specific defect is found.
- Keep the site deployable as a static GitHub Pages frontend.
- Keep future SaaS architecture and product documents separate from this public website phase.

### Engineering expectations

- Reuse existing components where their behaviour and semantics are sound.
- Refactor repeated visual patterns into purposeful components, not a generic card factory.
- Keep content data separate from layout where the current architecture supports it.
- Use CSS variables/design tokens for theme and spacing.
- Prefer CSS/SVG motion over a large animation dependency.
- Add dependencies only when the value is clear and the maintenance cost is justified.
- Avoid replacing working functionality merely to achieve a visual redesign.
- Keep accessibility, responsive behaviour and reduced motion in the implementation itself, not as post-launch fixes.

---

## 12. Design review and acceptance gates

The website must not be considered complete because it compiles. Review the real rendered experience.

### Gate A — Strategy and content

- [ ] The first viewport explains what SUNTRAYA does.
- [ ] Software Development and Data Solutions are the only primary service divisions.
- [ ] SaaS and cybersecurity products remain outside current launch scope.
- [ ] Every major page has one clear purpose and next action.
- [ ] Claims and work labels are accurate and evidenced.

### Gate B — Visual quality

- [ ] The experience feels editorial, technical and commercially credible.
- [ ] Layouts have deliberate variation and hierarchy; not repeated generic cards.
- [ ] Orange, navy and neutral surfaces are balanced.
- [ ] Typography is readable and has a clear scale.
- [ ] Light and dark themes both feel complete.
- [ ] The homepage hero visual is distinctive and meaningful.
- [ ] Real work evidence or clearly labelled custom demonstrations replace placeholder-looking CSS art.
- [ ] Spacing feels intentional at all viewport widths.
- [ ] No gratuitous effects, giant empty sections or visual clutter.

### Gate C — Interaction and motion

- [ ] Navigation, search, theme, service links and contact actions work.
- [ ] All controls work with keyboard and touch.
- [ ] Motion has a clear purpose and does not block content.
- [ ] Reduced-motion mode removes non-essential movement.
- [ ] Static fallbacks remain visually complete.
- [ ] No auto-advancing slider or scroll-jacking.

### Gate D — Responsive and accessibility

- [ ] Verified at all widths listed in Section 9.
- [ ] No horizontal overflow or clipped controls.
- [ ] Headings and content order remain sensible on mobile.
- [ ] WCAG 2.2 AA contrast and keyboard checks completed.
- [ ] Form errors and status messages are accessible.

### Gate E — Engineering and release

- [ ] TypeScript and production build pass.
- [ ] Tests pass, including Worker tests.
- [ ] Routes, deep links and base path work.
- [ ] SEO metadata, sitemap and robots rules are correct.
- [ ] Images have appropriate sizing, formats and loading behaviour.
- [ ] Lighthouse/Core Web Vitals are measured.
- [ ] Contact delivery is verified end-to-end before it is described as operational.
- [ ] Privacy and abuse-protection blockers are resolved before public promotion.

### Visual review scorecard

Score each dimension from 1 to 10 using the rendered site, not code review alone:

| Dimension | Minimum review target |
|---|---:|
| First-impression clarity | 8 |
| Visual identity and craft | 8 |
| Layout and spacing | 8 |
| Typography and readability | 8 |
| Service comprehension | 8 |
| Evidence and credibility | 7 |
| Interaction quality | 8 |
| Mobile experience | 8 |
| Accessibility | Pass/fail against criteria |
| Performance | Pass/fail against targets |

A low score in a core dimension requires correction before moving to launch. Do not average away a serious failure in mobile usability, accessibility, contact delivery or factual credibility.

---

## 13. Delivery sequence

1. **Blueprint review:** confirm that this specification accurately represents the intended experience.
2. **Asset inventory:** identify actual project screenshots, diagrams, brand assets and gaps. Do not invent proof.
3. **Homepage concept:** implement the homepage composition first as a coherent vertical experience, using real/custom assets and the approved motion language.
4. **Local visual review:** inspect the actual site at desktop and mobile widths, in both themes, with reduced motion enabled.
5. **Design correction:** fix hierarchy, spacing, typography, composition and visual evidence before propagating patterns.
6. **Page implementation:** apply the approved system to About, Services, Work, Insights and Contact; retain legal pages and working interactions.
7. **Functional QA:** run tests and manually exercise all primary journeys.
8. **Accessibility/performance QA:** verify WCAG and Core Web Vitals targets.
9. **Preview:** show the actual running website for review. Do not merge or deploy without explicit approval.
10. **Release readiness:** resolve operational contact, privacy, domain and abuse-protection blockers.

### Review rule

The homepage is the visual benchmark for the rest of the site. Do not implement every page with the current visual system and postpone design review until the end. Equally, do not stop at a static mockup: the review must include the actual responsive, interactive implementation.

---

## 14. Decision log and unresolved inputs

### Decisions treated as fixed for this phase

- Company: SUNTRAYA TECHNOLOGIES.
- Positioning: emerging software and data solutions company.
- Current public service divisions: Software Development and Data Solutions.
- Future SaaS/cybersecurity products are not current public service offerings.
- Palette direction: deep orange, navy and white.
- Typography: Manrope headings, Inter body.
- Visual direction: editorial engineering, with restrained futuristic/data-rich details.
- Website-first commercial objective: present work and attract project enquiries.
- Existing React/TypeScript/Vite and GitHub Pages architecture is retained.
- No invented clients, testimonials, credentials, statistics or company scale.

### Inputs that remain open but do not block the design system

- Final rights-cleared logo artwork.
- Confirmed public domain.
- Confirmed monitored contact email and optional company-controlled phone/WhatsApp.
- Which real project artefacts may be published, with permissions.
- Final legal entity/trading-name wording.
- Confirmed delivery capacity and any service limitations.
- Whether to publish pricing after delivery costs and scope are understood.

Record any change to a fixed decision with the date, reason and supporting evidence. Do not silently change the brand or scope during implementation.

---

## 15. Reference principles

The design and engineering approach is informed by:
- W3C WCAG 2.2: https://www.w3.org/TR/WCAG/
- MDN `prefers-reduced-motion`: https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion
- web.dev animation performance guidance: https://web.dev/articles/animations-guide
- MDN CSS performance guidance: https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Performance/CSS
- Google Core Web Vitals: https://developers.google.com/search/docs/appearance/core-web-vitals
- web.dev responsive images: https://web.dev/learn/design/responsive-images
- Google JavaScript SEO basics: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- Framer technology website design principles: https://www.framer.com/blog/tech-website-design-examples/
- Savannah Informatics: https://www.savannahinformatics.com/
- Craft Silicon: https://www.craftsilicon.com/

These are reference principles, not templates to copy. Recheck standards and provider guidance during implementation and before release.

---

## 16. Governance

- This document governs visual and interaction design for the public company website.
- [WEBSITE_RESEARCH_AND_STRATEGY.md](./WEBSITE_RESEARCH_AND_STRATEGY.md) remains authoritative for business positioning, market strategy and launch scope.
- [WEBSITE_IMPLEMENTATION_STATUS.md](./WEBSITE_IMPLEMENTATION_STATUS.md) remains authoritative for implementation evidence and operational blockers.
- The broader SaaS platform architecture does not expand this website's current scope.
- Update this blueprint when a material design decision changes; record why.
- Do not treat a passing build as proof of visual quality.
- Do not merge or deploy a redesign before the actual responsive site has been reviewed.

---

## 3D glassmorphism experience direction — supersedes the earlier editorial visual treatment

**Decision:** The public website's visual direction is an immersive, futuristic 3D glassmorphism experience. This section supersedes the earlier Editorial engineering art direction where the two conflict. Commercial, accessibility, content-honesty, navigation and responsive requirements remain in force.

### Visual principle
The site should feel like a physical digital environment: layered depth, translucent architectural forms, convincing light response, dimensional interface objects and deliberate spatial composition. It must not look like a flat dark agency template with a decorative 3D object beside the headline.

### Rendering architecture
- Use Three.js through React Three Fiber v8, compatible with the existing React 18 application. Do not adopt the React 19-only Fiber v9 line while this project remains on React 18.
- Keep the renderer isolated in a lazy-loaded component. DOM remains responsible for headings, copy, navigation, links, forms and accessible content.
- Use physically based glass materials (MeshPhysicalMaterial transmission, thickness, IOR, clearcoat and controlled roughness) with a deliberate environment-light setup. CSS opacity is not an acceptable substitute for the primary glass object.
- The hero should be a designed composition: architectural glass core, internal geometry/light, restrained orbit structures, reflective surfaces and depth cues.
- Pointer response must be damped, not twitchy. Do not use scroll-jacking or require pointer interaction to understand the page.
- Capability visuals may use CSS/SVG dimensional compositions where clearer and cheaper than another WebGL canvas.

### Motion and performance contract
- Lazy-load the 3D scene so it does not block initial HTML and typography.
- Use a conservative device-pixel ratio (maximum around 1.35 for the hero), limit geometry and lighting complexity, and avoid expensive post-processing without measured benefit.
- Avoid fast React state updates in the render loop; animate Three.js refs with frame-loop mutations.
- Provide a static visual fallback when WebGL is unavailable or the scene fails.
- Respect prefers-reduced-motion: stable composition without idle rotation or pointer-follow movement.
- Test low/mid-range Android and desktop. Scroll jank, excessive battery use or a blank hero on unsupported hardware fails acceptance.
- Do not render multiple independent canvases across the homepage.

### Composition
- **Hero:** large luminous glass object occupying meaningful first-viewport space; headline and CTA remain prominent.
- **Software Development:** layered interface/workflow composition with spatial planes.
- **Data Solutions:** dimensional data structures, chart planes and signal paths; no fake live data or fabricated metrics.
- **Process:** connected spatial sequence, legible without animation.
- **Selected work:** large project-specific visual evidence with honest personal/collaborative labels.
- **Closing CTA:** dimensional lighting and clear conversion action.
- Glass is a material and hierarchy tool, not a requirement to wrap every text block in a glass card.

### Acceptance gates
1. Actual Three.js/WebGL rendering and physically based glass, not CSS 3D alone.
2. Hero is visually dominant on desktop and composed at 320–520px.
3. Software, data, process and work share a spatial visual language without repetitive card grids.
4. Content and CTAs remain usable if WebGL is unavailable.
5. Reduced-motion users receive a stable scene; keyboard and screen-reader users navigate meaningful DOM content.
6. Scene is lazy-loaded, resolution-capped and reviewed on real devices.
7. Review includes desktop/mobile screenshots plus successful build/tests. A successful compile alone is not visual acceptance.

### Research basis
- React Three Fiber v8 pairs with React 18; v9 pairs with React 19.
- R3F performance guidance recommends on-demand rendering for scenes that can rest, avoiding fast React state updates, reusing geometries/materials and using frame-loop mutations.
- Three.js MeshPhysicalMaterial exposes transmission and thickness for physically based transparent materials; physical materials cost more per pixel and benefit from environment maps.
- W3C guidance recommends respecting reduced-motion preferences for interaction-triggered motion.

References: [R3F installation and compatibility](https://r3f.docs.pmnd.rs/getting-started/installation), [R3F performance scaling](https://github.com/pmndrs/react-three-fiber/blob/master/docs/advanced/scaling-performance.mdx), [R3F performance pitfalls](https://r3f.docs.pmnd.rs/advanced/pitfalls), [Three.js MeshPhysicalMaterial](https://threejs.org/docs/#api/en/materials/MeshPhysicalMaterial), [W3C reduced motion technique](https://www.w3.org/WAI/WCAG22/Techniques/css/C39.html).
