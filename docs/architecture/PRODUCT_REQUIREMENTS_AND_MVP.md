# SUNTRAYA — Product Requirements and MVP Scope

**Version:** 0.1  
**Status:** Proposed requirements baseline  
**Parent documents:** [Platform Architecture](PLATFORM_ARCHITECTURE.md) · [Data Model and Access Control](DATA_MODEL_AND_ACCESS_CONTROL.md)  
**Last updated:** 2026-12-09

> This document defines the initial scope and acceptance criteria. It does not claim that the listed products or workflows are already implemented. Customer interviews and delivery experience must validate priorities before commercial commitments are made.

## 1. Product strategy

SUNTRAYA operates across three service pillars:
- **Software development:** custom web applications, mobile applications, APIs, integrations, SaaS and workflow automation.
- **Data solutions:** analytics, data engineering, dashboards, data science, machine learning and responsible AI solutions.
- **Cybersecurity:** authorised security assessments, exposure management and security engineering.

The company develops client solutions while building its own subscription products. Client services are an early route to revenue and market learning; SaaS products are the scalable product stream. Do not let the platform become an internal administration project that delays customer delivery.

## 2. Target customers and jobs to be done

Initial target segments:
1. Small and medium-sized businesses that need practical software, data, or cybersecurity help.
2. MSPs and IT consultancies that manage multiple client environments.
3. Web development agencies that need security visibility for customer websites.
4. Growing technology businesses that need custom software, analytics, and security improvements.

Initial customer hypotheses to validate:
- A business needs a dependable partner to turn a process or idea into working software.
- A team has data but lacks clean pipelines, useful reporting, or decision-ready analysis.
- A business does not have a clear view of its internet-facing security exposure.
- An MSP needs a repeatable way to organise authorised assessments and communicate findings across customers.

Do not claim product-market fit, guaranteed risk reduction, or superiority over established vendors without evidence.

## 3. Public company website

### 3.1 Purpose

The public website must explain the company, make the three service pillars easy to understand, establish trust through accurate information, and convert interested visitors into qualified enquiries.

### 3.2 Required pages

- Home: company positioning, three service pillars, selected product direction, clear enquiry call to action.
- About: purpose, principles, company stage, and accurate team/company information.
- Software Development: capability areas, engagement process, and enquiry action.
- Data Solutions: analytics, engineering, BI, data science and AI capability areas.
- Cybersecurity: authorised assessment and security engineering capability areas.
- Products: clearly distinguish available products, private beta, planned products, and concepts.
- Resources: useful educational articles and guides.
- Contact: accessible contact options and validated enquiry form.
- Privacy: explain data collected through the website, purpose, retention, and contact route.

Careers and testimonials should only be published when real vacancies or permissioned customer evidence exist. Do not fabricate clients, certifications, offices, awards, staff biographies, or case studies.

### 3.3 Website acceptance criteria

- All three service pillars are discoverable from primary navigation and the homepage.
- Each service page explains outcomes, representative work, engagement steps, and how to enquire.
- Product status labels accurately distinguish live, beta, planned, and conceptual products.
- Navigation, forms, and content work on mobile, tablet, and desktop.
- Keyboard navigation, visible focus, semantic headings, accessible labels, and appropriate contrast are tested.
- Page titles, descriptions, canonical URLs, sitemap, robots rules, structured data where appropriate, and social metadata are present.
- Forms validate input on client and server, include abuse protection, and do not expose submitted personal data in logs or responses.
- Privacy notice and retention practices match actual implementation.
- Existing GitHub Pages deployment continues to work until a deliberate hosting migration is approved.
- Production build and deployment smoke tests pass.

## 4. Client services workflow

### 4.1 Initial service catalogue

**Software development**
- Business websites and web applications.
- Custom internal tools and business platforms.
- APIs and systems integration.
- Workflow automation.
- SaaS product engineering and technical prototyping.
- Mobile applications where scope and delivery capacity support them.

**Data solutions**
- Data cleaning and preparation.
- Data analytics and reporting.
- Business intelligence dashboards.
- Data pipelines and integration.
- Data science and machine learning prototypes.
- Applied AI solutions with measurable purpose and human oversight.

**Cybersecurity**
- Authorised external exposure reviews.
- Website and configuration security reviews.
- Security hardening guidance.
- Security engineering and advisory work.
- Vulnerability remediation support.

The exact deliverable, exclusions, ownership, timeline, acceptance tests, support period, and price must be agreed per engagement. Do not promise regulated assurance, certification, penetration testing, or 24/7 monitoring unless the required capability and authorisation are in place.

### 4.2 Initial enquiry-to-delivery workflow

1. Visitor submits an enquiry and chooses a service category.
2. SUNTRAYA reviews and qualifies the request.
3. A discovery discussion clarifies objectives, stakeholders, constraints, data sensitivity, and budget.
4. SUNTRAYA prepares a proposal and scope.
5. Both parties agree on deliverables, exclusions, price, milestones, acceptance criteria, and terms.
6. The project is created and assigned.
7. Work is tracked against milestones and approved changes.
8. Deliverables are shared through controlled access.
9. Client reviews and accepts or requests changes within the agreed process.
10. Project closes with handover, support terms, and retention/deletion actions.

### 4.3 Client workflow acceptance criteria

- An enquiry is stored with a category, status, timestamp, and contact details.
- Internal staff can qualify, assign, and update an enquiry.
- A project can only be created through an authorised workflow.
- Project members see only projects they are permitted to access.
- Milestones and delivery state are auditable.
- Client deliverables are private and access-controlled.
- Client users cannot see internal-only project information.
- Project completion records handover and support expectations.
- A sample project can be completed end-to-end without cross-client data exposure.

## 5. SUNTRAYA CENTRAL — shared workspace MVP

### 5.1 Purpose

CENTRAL provides a consistent organisation and account foundation for SUNTRAYA products. It should not attempt to replace every customer business system.

### 5.2 MVP capabilities

- Sign up, sign in, sign out, and session recovery.
- User profile and account settings.
- Create or join an organisation.
- Invite members and accept/revoke invitations.
- Organisation switching for users in multiple organisations.
- Role assignment from a controlled set.
- Product catalogue and product access/entitlement checks.
- Basic organisation activity/audit view.
- Notification inbox and read state.
- Account and organisation closure request workflow.

### 5.3 Out of scope for the first CENTRAL release

- Complex enterprise SSO and SCIM provisioning.
- Custom role designer.
- Full CRM or accounting suite.
- General-purpose workflow builder.
- Public third-party developer marketplace.
- Cross-organisation data sharing without a separately designed delegation model.

### 5.4 CENTRAL acceptance criteria

- A user can register and authenticate securely.
- A user can create an organisation and becomes its first owner.
- An owner can invite another user with a restricted role.
- An invitation expires, can be revoked, and cannot be reused.
- A user can belong to more than one organisation and switch context.
- Removing a membership immediately removes organisation access.
- Users cannot promote themselves or assign permissions they do not hold.
- Cross-tenant read/write tests pass for all tenant-owned resources.
- Critical membership and permission changes create audit events.
- Privileged secrets are never exposed to browser code.

## 6. SUNTRAYA SCAN — first SaaS MVP

### 6.1 Product definition

SCAN is an authorised external security exposure management tool for domains and explicitly approved public-facing assets. Its first value is helping a customer inventory exposure, understand observable security issues, prioritise remediation, and communicate evidence clearly.

Initial customer focus:
- MSPs and IT consultancies managing multiple customer websites.
- Web agencies responsible for websites after launch.
- SMEs with a small number of internet-facing assets.

### 6.2 MVP capabilities

**Asset onboarding**
- Add a domain or supported public-facing asset.
- Verify control or record reviewed explicit authorisation.
- Show verification state, scope, expiry, and responsible organisation.
- Revoke authorisation.

**Assessment**
- Select only verified, authorised assets.
- Display exact scope and permitted check profile before scheduling.
- Queue a bounded assessment.
- Show queued, running, completed, failed, cancelled, or rejected state.
- Preserve assessment history and policy version.

**Findings**
- Show title, affected asset, severity, confidence, evidence, first/last observed, and status.
- Explain why the observation matters without overstating exploitability.
- Provide actionable remediation guidance.
- Allow accepted risk, false-positive review, remediation, and resolution states with audit history.

**Reporting**
- Generate an executive summary and technical detail.
- Include assessment date, approved scope, methods/check categories, limitations, findings, and remediation priorities.
- Provide controlled download and report version history.

**Organisation workflow**
- Keep assets, assessments, findings, and reports isolated by organisation.
- Support MSP delegated access only through an explicit, revocable relationship.
- Notify authorised members about assessment completion and critical findings.

### 6.3 Initial check categories

Only implement checks that can be performed safely, reliably, and within the verified scope. Candidate categories include:
- DNS and domain configuration observations.
- TLS certificate validity and basic configuration.
- HTTP security headers and common web configuration observations.
- Publicly observable service inventory within explicitly approved scope.
- Technology/version observations where evidence is reliable.
- Known vulnerability matching only when version evidence and vulnerability data are sufficiently trustworthy.

Do not represent a guessed technology fingerprint as a confirmed vulnerability. Record data source, observation time, confidence, and limitations.

### 6.4 SCAN non-goals for MVP

- Unrestricted internet-wide scanning.
- Autonomous exploitation or destructive validation.
- Credential stuffing, password attacks, persistence, or data exfiltration.
- Internal network scanning or cloud metadata access.
- Automatic production remediation.
- Full SIEM, EDR, SOC, or incident-response replacement.
- Guaranteed vulnerability detection or zero false positives.
- Enterprise compliance certification.

### 6.5 SCAN acceptance criteria

- Unverified or expired assets cannot be assessed.
- Assessment scope is immutable after approval; scope changes require a new approval.
- Authorisation is revalidated immediately before worker execution.
- Workers reject out-of-scope DNS results, redirects, and destination addresses.
- Rate, concurrency, timeout, cancellation, and egress restrictions are enforced.
- Workers have no broad application/database credentials.
- A user cannot view another organisation's assets, assessments, findings, or reports.
- Duplicate jobs and webhook events are idempotent.
- Findings distinguish severity from confidence.
- Reports identify scope, time, check categories, limitations, and remediation.
- All sensitive state changes are auditable.
- Safety tests pass before any production assessment capability is enabled.

## 7. Data solutions delivery requirements

Data work is not merely a marketing category; it needs a disciplined delivery model.

Every data engagement should document:
- Business question and intended decision/use.
- Data owner and authority to provide/process the data.
- Data sources, formats, quality, and known limitations.
- Data classification and sensitivity.
- Processing location, access list, and retention period.
- Transformations, assumptions, and reproducibility requirements.
- Validation approach and acceptance criteria.
- Handover format, documentation, and support expectations.

For the first company platform release, support project metadata, secure deliverable sharing, and client access. Do not build a multi-tenant general-purpose data warehouse or hosted notebook platform until validated demand justifies it.

## 8. AI and automation principles

- Use AI where it improves a defined customer outcome, not as a decorative feature.
- Clearly distinguish generated suggestions from verified facts.
- Keep human review for consequential security, financial, legal, or operational decisions.
- Do not train on client confidential data without explicit legal basis and transparent agreement.
- Record model/provider, version, relevant prompt/configuration, and evaluation evidence for production AI workflows where appropriate.
- Provide fallback behaviour when an external AI provider is unavailable.
- Do not send secrets, credentials, or unnecessary personal data to model providers.

## 9. Commercial readiness requirements

Before accepting recurring payments:
- Plans and usage limits must be explicit.
- Currency and tax treatment must be defined.
- Payment provider availability and settlement in Kenya and target markets must be verified.
- Webhooks must be signature-verified and idempotent.
- Failed, refunded, disputed, cancelled, and past-due payment states must be handled.
- Customers must be able to understand renewal, cancellation, and data export/retention terms.
- Billing and product entitlements must be enforced server-side.
- Support contact and incident communication expectations must be published.

Pricing is intentionally not fixed in this document. Validate willingness to pay, service costs, support burden, provider fees, and competitive alternatives before setting public prices.

## 10. Release gates

| Gate | Required evidence |
|---|---|
| Public website release | Responsive/accessibility checks, production build, SEO checks, enquiry smoke test, privacy review |
| CENTRAL beta | Authentication, invitation lifecycle, tenant-isolation tests, audit events, account recovery |
| Client portal beta | Project-level access tests, private file delivery, milestone workflow, sample engagement completion |
| SCAN private beta | Authorisation proof, scope enforcement, worker isolation, safe check validation, evidence/report controls |
| Commercial production | Paid/reliable database, verified backups and restore, monitoring, incident response, support terms, privacy/contract review |
| Product expansion | Customer evidence, measurable demand, operating capacity, security review, and a funded maintenance plan |

## 11. Product success measures

**Company and services**
- Qualified enquiries by service pillar.
- Enquiry-to-discovery and discovery-to-project conversion.
- On-time milestone completion.
- Client acceptance and repeat engagement.
- Project margin and delivery effort.

**CENTRAL**
- Successful organisation onboarding.
- Invitation acceptance and member activation.
- Authentication/recovery reliability.
- Permission-denial test coverage.
- Support requests per active organisation.

**SCAN**
- Verified assets onboarded.
- Assessment completion and failure rate.
- Time to first useful result.
- Finding confidence and false-positive rate.
- Remediation progress and time to resolution.
- Customer retention and repeat assessments.

**Data solutions**
- Data quality improvements.
- Time from source data to usable result.
- Reproducibility and validation pass rate.
- Adoption of delivered dashboards/reports.
- Measurable decision or workflow improvement.

Do not optimise vanity metrics at the expense of customer outcomes, safety, or sustainable delivery.

## 12. Next implementation sequence

1. Validate the service catalogue and product positioning through real customer conversations.
2. Finish the public website service-page and enquiry requirements.
3. Implement CENTRAL identity, organisations, memberships, and tenant tests.
4. Add the smallest useful client enquiry/project/deliverable workflow.
5. Build SCAN asset authorisation and scope controls before scan execution.
6. Add safe checks, findings, remediation, and reporting.
7. Complete production readiness before accepting customers who depend on the service.

**Working rule:** deliver one complete, testable vertical slice at a time. Keep the first release narrow enough to finish, secure enough to trust, and useful enough to validate with real customers.


## Website enquiry intake (implemented)

The public contact form collects a name, optional organisation, reply email, service area, indicative budget, desired timeline, and a short project brief. The Cloudflare Worker validates bounded lengths and enumerated values before sending a plain-text notification through Resend. The hidden honeypot remains in place. The form must not invite passwords, access tokens, or sensitive personal information. Configure Worker secrets and exact allowed website origins before treating delivery as live.

Run the Worker validation suite from the repository root with `npm run test:worker`.


## Public website service presentation (implemented)

The company website now presents three primary service pillars with dedicated pages: software development, data solutions, and cybersecurity. The pages describe practical deliverables rather than presenting six broad research disciplines as if they were the company's commercial offer. Security testing is limited to explicitly authorised and scoped work. Each engagement must have its scope, delivery capacity, timeline, and responsibilities agreed before work begins.
