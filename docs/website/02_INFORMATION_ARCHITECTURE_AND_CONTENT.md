# SUNTRAYA — Information Architecture & Content Plan

**Status:** Build specification  
**Audience:** Kenyan and international business prospects  
**Primary conversion:** Qualified project enquiry

## 1. Navigation

Primary navigation:
- Services
- Work
- About
- Insights
- Contact

Persistent CTA: **Discuss a project**

The two service divisions are visible in the navigation and home hero: Software Development and Data Solutions. Do not add a cybersecurity service or SaaS product link to the launch navigation.

## 2. Route map

| Route | Purpose | Primary action |
|---|---|---|
| `/` | Company proposition, services, process, work and enquiry path | Discuss a project |
| `/about/` | Company purpose, operating principles, stage and approach | Start a conversation |
| `/services/` | Overview of both service divisions | Explore a service |
| `/services/software-development/` | Software capabilities, deliverables, engagement and fit | Discuss a software project |
| `/services/data-solutions/` | Data capabilities, deliverables, engagement and fit | Discuss a data project |
| `/work/` | Verified selected work and transparent demonstrations | Explore a project |
| `/insights/` | Published technical and business articles | Read an insight |
| `/contact/` | Accessible project enquiry form and contact expectations | Send enquiry |
| `/privacy/` | Website data collection and privacy information | Contact the company |
| `/404.html` | Helpful not-found route | Return home |

Use static page generation and real anchors. Every route must work when opened directly and refreshed on GitHub Pages.

## 3. Homepage content specification

### Hero
Eyebrow: SOFTWARE + DATA / KENYA & BEYOND

Headline direction: **Build what moves your business forward.**

Supporting copy: We build practical software and turn complex data into clear direction—helping organisations improve how work flows and make more confident decisions.

Primary CTA: Discuss a project  
Secondary CTA: Explore our capabilities

Hero art: a distinctive real-time 3D glass/prismatic structure with warm orange energy and cool blue light. It should communicate connected systems and clarity, not a literal SaaS dashboard. Use a composed static fallback that retains the focal object silhouette and lighting.

### Point of view
A short statement about technology being useful when it improves real work. Explain that tools, workflows and information should work together around the organisation's needs.

### Services
Two strong, distinct service stories:
- **Software Development:** digital systems built around how you work. Deliverables include business websites, web applications, internal tools, APIs/integrations and workflow automation.
- **Data Solutions:** make data useful, clear and dependable. Deliverables include cleaning/preparation, pipelines, analytics/reporting, dashboards and database work.

Each has its own route and enquiry CTA. Avoid vague lists of technologies.

### Process
1. Understand — context, users, current workflow and desired outcome.
2. Define — scope, deliverables, assumptions, timeline and acceptance.
3. Build — iterative implementation with visible progress.
4. Validate — test against agreed requirements and real use cases.
5. Handover — documentation, deployment guidance and agreed next steps.

### Work
Show only projects that exist and can be publicly described. Each project record must include a status such as client work, personal project, collaborative contribution, open source or demonstration. Explain the user's contribution accurately. No fabricated customer stories, testimonials, impact figures or client logos.

### Insights
Render only published article entries. If there are no approved articles, omit the preview rather than inventing content.

### Closing CTA
Invite visitors to explain the challenge they want to solve. Set an honest expectation: the company will review the brief and respond using the supplied email address. Do not promise response times until operationally confirmed.

## 4. Service page content model

Each service page follows:
1. What the service is and who it helps.
2. Business problems it can address.
3. Capabilities and deliverables.
4. Example engagement/use cases, clearly framed as illustrative where not client work.
5. Delivery process and what the client needs to provide.
6. Scope boundaries and assumptions.
7. Relevant work (if any).
8. Project enquiry CTA.

### Software Development page
Core message: software shaped around the way the business works.
Capability groups:
- Business websites and digital experiences.
- Custom web applications and portals.
- Internal tools and operational systems.
- APIs, integrations and automation.
- MVP scoping and technical prototypes.

### Data Solutions page
Core message: turn fragmented information into reliable data and useful decisions.
Capability groups:
- Data cleaning and preparation.
- Analytics and reporting.
- Dashboards and business intelligence.
- Data pipelines and integration.
- Database design and optimisation.
- Carefully scoped data-science prototypes.

Do not claim advanced ML production operations unless separately evidenced.

## 5. About page

Include:
- What SUNTRAYA is and the problems it aims to solve.
- Why software and data are presented together.
- Working principles: understand the problem, define scope, build carefully, validate, document and hand over.
- A transparent company-stage statement.
- No invented staff/team profiles, offices, founding dates, certifications or client roster.

## 6. Work content schema

Each work item should have:
- `title`
- `slug`
- `summary`
- `status`: client | personal | collaborative | open-source | demonstration
- `service`: software | data | both
- `role` (specific contribution)
- `problem`
- `approach`
- `deliverables`
- `technology` (only where useful and accurate)
- `limitations` (where relevant)
- `repositoryUrl` or `liveUrl` only if public and verified
- `featured`
- `publishedAt`

Do not publish a record if its factual status, permission or contribution cannot be verified.

## 7. Insights content schema

- `title`
- `description`
- `pubDate`
- `updatedDate` (optional)
- `author` (only if known and intended for publication)
- `tags`
- `draft`
- `canonical` (optional)

Use Markdown with descriptive headings, accessible tables and useful examples. Do not create empty categories or placeholder article cards.

## 8. Contact form contract

Fields:
- Name (required)
- Organisation (optional)
- Email (required)
- Service area: Software development / Data solutions / Not sure yet
- Timeline: Flexible / Within 2 weeks / Within 1 month / 1–3 months / 3+ months
- Project brief (required, minimum 10 characters)
- Honeypot field (visually hidden, excluded from keyboard navigation)

Do not add a budget field; the retained API does not accept it.

Submission states:
- Idle: explain what details help qualify the enquiry.
- Invalid: inline field messages and focus/summary handling.
- Submitting: disable duplicate submission and announce progress.
- Success: confirm the message was accepted by the service.
- Failure: preserve entered values and offer retry.

The form must POST JSON to the configured Worker `/contact` endpoint and use the exact allowed values. Never store secrets in frontend code.

## 9. Footer

Include:
- SUNTRAYA wordmark.
- Short positioning line.
- Navigation links.
- Service links.
- Contact route.
- Privacy route.
- Current year generated at build time.

Do not publish invented phone numbers, email addresses, social accounts, physical addresses or business hours. Use only verified contact details supplied through repository configuration or explicit company approval.

## 10. Content quality checklist

- Does every claim have a factual basis?
- Is it clear whether a work item is client, personal, collaborative or a demo?
- Does every service describe tangible outputs?
- Are limitations and client responsibilities clear?
- Is the copy understandable to a non-technical buyer?
- Does each page have a single primary action?
- Are there any placeholder controls, invented metrics or dead links?
