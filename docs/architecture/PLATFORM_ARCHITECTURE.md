# SUNTRAYA TECHNOLOGIES — Platform Architecture

**Version:** 1.0  
**Status:** Proposed baseline for implementation planning  
**Last updated:** 2026-12-09

> This document records the current architectural direction. It is a design baseline, not a claim that every described service or product has already been implemented, deployed, security-assured, or made commercially available. Revisit decisions when customer evidence, workload measurements, legal obligations, or provider changes justify doing so.

## 1. Company scope and objectives

SUNTRAYA TECHNOLOGIES has three connected business pillars:

1. **Software development:** custom software, web and mobile applications, SaaS platforms, APIs, systems integration, workflow automation, and software architecture.
2. **Data solutions:** data analytics, data engineering, business intelligence, dashboards, data science, applied machine learning, and responsible AI-enabled solutions.
3. **Cybersecurity:** authorised security assessments, exposure management, monitoring, security engineering, and cybersecurity software products.

The company has two distinct commercial streams:
- **Client services:** scoped software, data, and cybersecurity engagements delivered under agreed statements of work.
- **Owned products:** subscription software developed and operated by SUNTRAYA.

They may share identity, organisation management, billing foundations, design components, operational tooling, and selected APIs. Service customers must not be forced into unrelated SaaS workflows.

Architecture objectives:
- Start with a lean, free-first infrastructure footprint where suitable.
- Preserve a path from a small development team to an international software business.
- Prioritise working, secure, testable end-to-end capabilities over premature microservices.
- Protect customer data and enforce organisation-level isolation by design.
- Support client delivery as well as SUNTRAYA-owned products.
- Isolate security assessment execution from ordinary web/API request handling.
- Prefer portable foundations such as PostgreSQL, standard HTTP APIs, and documented migrations.
- Upgrade infrastructure before customer reliance exceeds free-tier reliability, backup, security, or compute limits.

## 2. Business and product structure

### 2.1 Shared platform foundation

**SUNTRAYA CENTRAL** is the working name for the shared customer and product workspace. It is a platform foundation, not a requirement that every business capability be built before launch.

Initial shared capabilities:
- User identity and authentication.
- Organisations, memberships, invitations, and roles.
- Product entitlements and access checks.
- Client project records and service engagement tracking.
- Notifications and audit events.
- File/report metadata and controlled downloads.
- Subscription, plan, and usage foundations.
- Integration configuration and API boundaries.

### 2.2 Product family

These are working internal names and have not been trademark-cleared.

| Product | Intended responsibility | Delivery order |
|---|---|---|
| SUNTRAYA CENTRAL | Shared identity, organisations, workspace, entitlements | Foundation |
| SUNTRAYA SCAN | Authorised external security exposure assessment and findings | First SaaS product |
| SUNTRAYA WATCH | Ongoing monitoring and detection workflows | Later |
| SUNTRAYA VAULT | Security posture and access-related workflows | Later |
| SUNTRAYA INTEL | Threat intelligence and risk enrichment | Later |
| SUNTRAYA COMPLY | Compliance evidence and audit workflows | Later |
| SUNTRAYA RESPONSE | Incident workflows and response coordination | Later |

Do not build the entire product family at once. Build the shared foundation and a narrow, useful SCAN MVP while delivering software and data client projects where capability and demand exist.

### 2.3 Client services capabilities

Progressively support service enquiries, client records, proposals and agreed scope, milestones, tasks, delivery status, approvals, secure deliverable sharing, support requests, communications history, and project close-out. The initial public website may collect enquiries without requiring a full client portal. Build the operational portal when delivery volume justifies it.

## 3. System context

~~~mermaid
flowchart TB
    U[Visitors, clients, subscribers, staff]
    W[Public company website]
    A[Customer application / CENTRAL]
    API[Application API]
    ID[Identity and access]
    DB[(PostgreSQL)]
    OBJ[Object and report storage]
    Q[Background job queue]
    SCAN[Isolated authorised assessment workers]
    DATA[Data processing and analytics jobs]
    EXT[External integrations]

    U --> W
    U --> A
    W --> API
    A --> API
    API --> ID
    API --> DB
    API --> OBJ
    API --> Q
    Q --> SCAN
    Q --> DATA
    SCAN --> DB
    DATA --> DB
    API <--> EXT
~~~

The public website, customer application, API, database, and background workers have separate responsibilities. Long-running scans, data imports, report generation, and heavy jobs must not run inside normal HTTP request handlers.

## 4. Proposed technology baseline

The current public website already uses React 18, TypeScript, Vite, React Router, and Manrope/Inter typography. Preserve and extend this working foundation rather than replacing it without a demonstrated need.

| Layer | Baseline | Initial approach |
|---|---|---|
| Public website | Existing React + TypeScript + Vite | Keep current project |
| Customer application | React + TypeScript + Vite | Add as a separate app when ready |
| API | TypeScript on Cloudflare Workers | Lightweight request/response logic |
| Database | PostgreSQL via Supabase | Free tier for development/prototype |
| Authentication | Supabase Auth | Server-verified identity and scoped access |
| Database access | SQL migrations, RLS, server-side access layer | No privileged secrets in browser |
| Object storage | Supabase Storage or Cloudflare R2 | Select by access-control and cost needs |
| Background jobs | Cloudflare Queues initially | Queue consumers process jobs |
| Assessment compute | Isolated worker runtime | Local controlled prototype; hosted compute before production scans |
| Source control | GitHub | Existing repository |
| CI/CD | GitHub Actions | Build, test, validate, deploy |
| DNS/CDN/WAF | Cloudflare where configured | Introduce with domain/deployment migration |
| Email | Transactional email provider behind an adapter | Verified sender and consent controls |
| Payments | Provider-neutral billing interface | Choose after Kenya/international availability, fees, settlement, and recurring billing are verified |

### 4.1 Hosting decision and current repository reality

The current repository README documents GitHub Pages hosting at:

https://hoseasunny.github.io/suntraya-technologies/

Keep that existing free deployment working during the first implementation stage. Cloudflare Pages is a possible future hosting path, not a reason to break or silently replace the current GitHub Pages deployment.

When a custom domain is purchased, decide whether to keep GitHub Pages with the custom domain or move the public website to Cloudflare Pages if deployment, routing, preview, and operational needs make that worthwhile.

Cloudflare Workers can host a small serverless API. Do not use the Workers request lifecycle for CPU-intensive scans or large data processing. Its free tier has strict execution and resource limits and is not a production scanning runtime.

Supabase Free is suitable for development and a limited prototype, not a dependable production database for customers relying on the service. Free projects may pause after inactivity and the plan does not provide the same backup/recovery guarantees as a paid production setup. Before entrusting production customer data to the platform, choose a database plan and backup arrangement that meet recovery objectives.

Free-tier limits and terms change. Recheck provider pricing, quotas, regional availability, acceptable-use terms, and data-processing terms before deployment or commercial launch.

### 4.2 Cost policy

The target is **zero recurring infrastructure spend during early development where provider free tiers permit it**, with the domain as the planned initial purchase. This is not a guarantee that all business operations will be cost-free: email, payment processing, usage beyond allowances, professional services, backups, monitoring, and production compute can incur costs.

Do not promise paying customers production-grade availability, continuous scanning, recovery guarantees, or service levels that the active infrastructure cannot support.

## 5. Application boundaries

Start as a **modular monolith** with clear module interfaces. Do not split into independently deployed microservices until scaling, security isolation, team ownership, or reliability requirements justify the overhead.

| Module | Responsibilities |
|---|---|
| Identity | Login, registration, session verification, MFA integration |
| Organisations | Organisation records, memberships, invitations |
| Authorisation | Roles, permissions, product entitlements, policy checks |
| Client delivery | Service enquiries, clients, projects, milestones, deliverables |
| Product catalogue | Products, modules, plans, entitlements |
| Billing | Subscription state, invoices, payment-provider integration, usage |
| Notifications | In-app and transactional notifications, preferences |
| Files | Metadata, ownership, retention, secure download authorisation |
| Audit | Security and administrative activity records |
| Integrations | Provider credentials, webhooks, external API adapters |
| SCAN | Asset authorisation, scope, assessment orchestration, findings |
| Data solutions | Client-specific data jobs, dataset metadata, analytics deliverables |

Each module owns its business rules and exposes an intentional interface. Avoid cross-module database writes that bypass validation, authorisation, or audit logic.

## 6. Data architecture

PostgreSQL is the initial system of record. Use versioned SQL migrations, explicit foreign keys, unique constraints, indexes, and transaction boundaries. Store large binary files and reports in object storage; keep metadata, ownership, checksums, access policy, and retention state in PostgreSQL.

### 6.1 Initial entity groups

**Identity and tenancy**
- users: application profile linked to the authentication provider's immutable user ID.
- organisations: customer or internal organisation.
- organisation_memberships: user-to-organisation membership and status.
- invitations: token hash, intended email, role, expiry, and acceptance state.
- roles and permissions: controlled role/permission definitions or equivalent policy mapping.

**Client services**
- service_requests: inbound project/service enquiries and qualification state.
- client_projects: agreed client engagements.
- project_memberships: user access to a project.
- project_milestones: agreed delivery checkpoints.
- deliverables: metadata for customer deliverables stored in controlled object storage.
- support_requests: customer issues and service follow-up.

**Platform and commercial**
- products: SUNTRAYA-owned products.
- product_modules: independently entitled product capabilities.
- plans: plan definitions and limits.
- subscriptions: organisation subscription state and provider references.
- invoices: invoice metadata and payment status.
- usage_records: metered usage events with idempotency keys.

**SCAN**
- assets: domains, websites, and explicitly supported public-facing assets.
- asset_authorisations: proof, source, scope, verifier, validity period, and revocation state.
- assessments: requested assessment, policy version, scope snapshot, and lifecycle state.
- assessment_jobs: queued/executed work, retries, worker metadata, and execution status.
- findings: normalised security observations, severity, evidence references, and status.
- remediation_tasks: owner, recommended action, due date, and verification status.
- assessment_reports: generated report metadata and immutable assessment reference.

**Operations and governance**
- notifications: in-app notification records and delivery state.
- audit_logs: actor, organisation, action, target, timestamp, request correlation ID, and safe metadata.
- integration_connections: provider, organisation, encrypted secret reference, scopes, and connection state.
- webhook_events: provider event ID, signature-verification result, processing state, and idempotency key.

### 6.2 Relationships and tenancy

- An organisation can have many memberships, projects, subscriptions, assets, assessments, and integration connections.
- A user can belong to multiple organisations through separate memberships.
- A project belongs to one client organisation and can have explicitly assigned internal and client members.
- An asset belongs to one organisation; authorisation records are separate and time-bound.
- An assessment belongs to one organisation and records a fixed scope snapshot at creation.
- Findings belong to an assessment and identify the affected asset.
- A subscription belongs to one billing organisation and grants product/module entitlements.
- Every tenant-owned row must carry an organisation key directly or be reachable through a rigorously enforced parent relationship.

### 6.3 Integrity and access enforcement

- Use UUID primary keys for externally referenced records and UTC timestamps.
- Add indexes for organisation-scoped lookups, foreign keys, status queues, and time-based reporting.
- Use unique constraints for provider event IDs, invitation token hashes, and idempotency keys.
- Enforce organisation access in database Row Level Security (RLS) and server-side application policies.
- Treat client-supplied organisation IDs as untrusted; verify membership and permissions on every request.
- Never expose Supabase service-role keys, database credentials, or privileged secrets to browser code.
- Isolate privileged backend roles and audit sensitive operations.
- Define retention and deletion policies for personal data, security evidence, audit records, and customer deliverables before production launch.

## 7. Identity, roles, and permissions

| Role | Intended permissions |
|---|---|
| Platform administrator | Operate the platform; customer data access remains restricted and audited |
| Organisation owner | Manage organisation, members, products, and billing |
| Organisation administrator | Manage approved organisation settings and members |
| Security administrator | Manage authorised assets, assessments, findings, and security settings |
| Security analyst | Perform permitted assessment and finding workflows |
| Project manager | Manage assigned client projects and milestones |
| Project contributor | Work on assigned project tasks and deliverables |
| Viewer | Read explicitly permitted organisation/project information |
| MSP administrator | Manage explicitly delegated customer organisations under a separate delegated-access model |

Roles are starting templates, not substitutes for permission checks. Permissions should be resource- and action-aware. MSP delegation must be explicit, revocable, scoped to named customer organisations, and auditable.

Platform staff must not gain unrestricted access to customer content merely because they administer the platform. Exceptional support access should require a justified, time-bounded, audited process.

## 8. API and integration design

Use versioned JSON HTTP APIs for browser-to-backend communication. The proposed initial prefix is /api/v1.

Resource boundaries:
- /auth: authentication callbacks and session-related endpoints where needed.
- /organisations: organisation and membership operations.
- /projects: client delivery workflows.
- /products: product catalogue and entitlements.
- /subscriptions: subscription and billing views.
- /notifications: notification preferences and delivery state.
- /assets: asset inventory and authorisation records.
- /assessments: assessment requests and status.
- /findings: findings and remediation workflows.
- /reports: authorised report generation and download links.
- /integrations: integration setup and webhook lifecycle.

API requirements:
- Validate all input at the server boundary.
- Authenticate the actor and resolve organisation membership before accessing tenant resources.
- Authorise each action, not merely each route.
- Apply rate limits and request-size limits.
- Use idempotency keys for retryable create/payment/webhook operations.
- Use correlation IDs and structured logs without logging secrets or unnecessary personal data.
- Return stable error shapes and avoid leaking whether another tenant's resource exists.
- Verify webhook signatures and process events idempotently.
- Keep provider-specific APIs behind adapters so providers can be changed.

## 9. Background processing and data workloads

Use queues for assessment execution, report generation, scheduled reassessments, data imports and transformations, large analytics calculations, notification delivery/retry, and webhook processing.

Each job needs:
- A typed payload and schema version.
- Organisation and actor context where applicable.
- An idempotency key.
- Explicit retry and dead-letter handling.
- Time, memory, concurrency, and cost limits.
- A status record and safe error summary.
- Audit events for sensitive actions.

For client data projects, establish project-specific data handling and access boundaries. Do not mix datasets across clients. Use least-privilege credentials, document data lineage where practical, and define retention and deletion/return procedures.

## 10. SUNTRAYA SCAN safety boundary

SCAN is initially an **authorised external security exposure assessment** product. It is not an unrestricted vulnerability scanner or autonomous exploitation platform.

Required controls:
1. Verify domain control or obtain explicit, recorded authorisation from an authorised asset owner.
2. Define approved assets, hostnames, IPs, ports, methods, and time window before scheduling.
3. Revalidate authorisation and scope immediately before execution.
4. Reject private, loopback, link-local, multicast, reserved, and cloud metadata destinations unless a future, separately designed and explicitly authorised product mode supports them.
5. Resolve DNS safely and defend against DNS rebinding and redirect-based scope escape.
6. Enforce strict allowlists, redirect checks, egress controls, rate limits, concurrency limits, and execution timeouts.
7. Do not perform destructive checks, credential attacks, persistence, data exfiltration, or exploitation in the MVP.
8. Keep workers isolated from the main application and customer database credentials.
9. Store minimal evidence necessary to explain findings; redact secrets and personal data.
10. Record scope, policy version, authorisation, execution identity, and outcomes in an audit trail.
11. Provide stop/cancel controls and a kill switch.
12. Distinguish verified findings, suspected findings, informational observations, and tool limitations.

A queue message is not proof of authorisation. The worker must independently validate the immutable scope snapshot and current authorisation state before network activity.

## 11. Security, privacy, and governance

- TLS for network transport and managed encryption at rest.
- MFA support for privileged users.
- Secure session handling and token verification.
- Least-privilege service credentials and secret rotation.
- RLS and application-level tenant isolation.
- Audit logging for membership, permission, billing, asset-authorisation, assessment, and privileged support events.
- Dependency, secret, static-analysis, and build checks in CI.
- Backups with documented recovery objectives and periodic restore tests.
- Data classification, retention, export, correction, and deletion procedures.
- Incident response and breach-handling procedures.
- Privacy notices, customer contracts, and data-processing terms appropriate to the services offered.

Assess obligations under Kenya's Data Protection Act and applicable regulations, and other laws such as GDPR where processing or customer base brings them into scope. Legal applicability and notification timelines require qualified review; this document is not legal advice.

Do not use customer datasets, security findings, or confidential project artefacts for model training or unrelated purposes without a valid legal basis, transparent terms, and appropriate safeguards.

## 12. Environments and deployment

| Environment | Purpose | Data policy |
|---|---|---|
| Local development | Feature implementation and automated tests | Synthetic or explicitly approved test data |
| Staging | Integration, release, and migration validation | Synthetic data; no copied production data by default |
| Production | Real customers and live services | Controlled access, backups, monitoring, and retention |

Deployment workflow:
1. Create a focused feature branch.
2. Run formatting, linting, type checks, unit tests, integration tests, and production build.
3. Run dependency and secret checks.
4. Deploy preview/staging where supported.
5. Review changes and migration impact.
6. Merge to the protected production branch.
7. Apply backward-compatible database migrations.
8. Deploy application/API changes.
9. Run smoke tests and monitor errors.
10. Maintain a rollback plan for application releases and a forward-fix/restore plan for database changes.

Never store production secrets in source control or frontend environment variables. Keep environment-specific credentials, database projects, buckets, and queues separate.

## 13. Reliability, observability, and recovery

Before production customer onboarding, define availability target and support hours, Recovery Time Objective (RTO), Recovery Point Objective (RPO), backup frequency and retention, restore verification, error monitoring, queue monitoring, assessment worker health, database capacity monitoring, and incident escalation.

Free-tier infrastructure may be adequate for development and controlled demonstrations but must not be represented as providing enterprise-grade availability or recovery.

## 14. Delivery phases and exit criteria

### Phase 0 — Architecture and repository alignment
- Commit this architecture baseline.
- Inspect the current website and workflow configuration.
- Confirm actual repository structure and avoid unnecessary rewrites.
- Create product specifications, data model, threat model, and delivery backlog.

**Exit:** reviewed architecture, scoped MVP, documented risks, and prioritised implementation plan.

### Phase 1 — Public company presence
- Maintain the existing React/Vite website and GitHub Pages deployment.
- Clearly present software development, data solutions, and cybersecurity.
- Add accurate service descriptions and enquiry handling.
- Improve accessibility, SEO, privacy, and contact-form abuse protection.

**Exit:** production build passes; deployed pages and enquiry flow are smoke-tested; company claims are accurate.

### Phase 2 — CENTRAL foundation
- Organisation and membership model.
- Authentication and permission checks.
- Tenant isolation and audit events.
- Basic customer workspace.
- Project/service engagement records where needed.

**Exit:** automated tests prove cross-tenant access is denied and core membership/permission workflows work.

### Phase 3 — Client delivery and data workflows
- Enquiry-to-project workflow.
- Milestones, tasks, deliverables, and controlled file access.
- Data project metadata and isolated dataset handling.
- Client notifications and support workflow.

**Exit:** a test client can complete a sample engagement without exposing another client's records.

### Phase 4 — SCAN MVP
- Authorisation and scope verification.
- Asset inventory.
- Safe passive/low-impact checks within approved scope.
- Queue and isolated worker.
- Findings, remediation tracking, and reporting.

**Exit:** scope escape, expired authorisation, tenant access, queue retry, and worker isolation tests pass. No production scanning until safety review and operational controls are complete.

### Phase 5 — Commercial production readiness
- Production database and backups.
- Isolated assessment compute.
- Monitoring, alerting, and incident response.
- Billing and payment integration.
- Customer support and contractual/privacy documentation.

**Exit:** operational readiness review, verified restore, security review, and clear customer service commitments.

### Phase 6 — Product expansion

Add WATCH, VAULT, INTEL, COMPLY, RESPONSE, and further software/data products only when customer demand and operating capacity justify them.

## 15. Architecture decision records

| ID | Decision | Reason | Revisit when |
|---|---|---|---|
| ADR-001 | Start with a modular monolith | Low operational overhead and clear boundaries | Independent scaling/team ownership becomes necessary |
| ADR-002 | PostgreSQL is the system of record | Relational integrity, mature ecosystem, portability | A measured workload requires a specialised store |
| ADR-003 | Keep existing React/TypeScript/Vite website | Protect working implementation and avoid needless rewrite | Concrete product or maintenance constraints emerge |
| ADR-004 | Keep GitHub Pages initially | It is the current free deployment documented in the repo | Custom-domain, routing, preview, or operational needs favour migration |
| ADR-005 | Use Cloudflare Workers for lightweight API work | Serverless deployment and free-first entry point | Workload or quota requires another runtime |
| ADR-006 | Use queues and isolated workers for long-running jobs | Request handlers are unsuitable for scans and heavy processing | Workload measurements determine compute platform |
| ADR-007 | Supabase Free is development/prototype infrastructure only | Pausing and backup limitations are not adequate for production reliance | Production service needs a paid/reliable database arrangement |
| ADR-008 | Separate client services from owned SaaS products | Different workflows, contracts, and entitlements | Revisit module boundaries based on actual usage |
| ADR-009 | Require explicit authorisation and scope validation for SCAN | Prevent unauthorised or out-of-scope network activity | Any new assessment capability receives separate safety review |

## 16. Immediate next engineering package

Turn this baseline into implementation-ready specifications:

1. Product requirements and MVP acceptance criteria for the public site, client services workflow, CENTRAL, and SCAN.
2. Entity relationship diagram and concrete PostgreSQL table definitions/migrations.
3. Role-permission matrix and RLS policy design.
4. API contracts, request/response schemas, and error conventions.
5. SCAN threat model, authorisation proof model, and worker network boundary.
6. Test strategy, including cross-tenant, permission, authorisation-expiry, scope-escape, billing-idempotency, and recovery tests.
7. A phased backlog sized around complete, testable delivery chunks.

**Implementation rule:** inspect the existing code before changing it; preserve working features and deployment; implement complete vertical slices; test critical behaviour; document evidence; and avoid speculative infrastructure or premature rewrites.
