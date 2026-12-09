# SUNTRAYA — Data Model and Access-Control Specification

**Version:** 0.1  
**Status:** Proposed implementation specification  
**Parent document:** [Platform Architecture](PLATFORM_ARCHITECTURE.md)  
**Last updated:** 2026-12-09

> This is a design specification for review before migrations are written. It is not a production migration. Exact fields, retention periods, and billing rules must be confirmed against product requirements and applicable contracts.

## 1. Design principles

- PostgreSQL is the source of truth for transactional application data.
- Every customer-owned record belongs to exactly one organisation unless a documented exception exists.
- A user may belong to multiple organisations; the active organisation is a request context, not a permanent property of the user.
- Authentication proves identity. Membership and permission checks determine access.
- Database Row Level Security (RLS) and server-side authorisation must both enforce tenant boundaries.
- Never trust organisation IDs, role names, prices, entitlements, or ownership claims supplied by the browser.
- Use UUID identifiers, UTC timestamps, explicit lifecycle states, foreign keys, and database constraints.
- Store files in private object storage; store metadata and ownership references in PostgreSQL.
- Use idempotency for operations that may be retried, especially invitations, billing webhooks, job creation, and usage recording.
- Keep security evidence minimal, access-controlled, and subject to defined retention.

## 2. Logical entity relationship diagram

~~~mermaid
erDiagram
    USERS ||--o{ ORGANISATION_MEMBERSHIPS : joins
    ORGANISATIONS ||--o{ ORGANISATION_MEMBERSHIPS : has
    ORGANISATIONS ||--o{ CLIENT_PROJECTS : owns
    CLIENT_PROJECTS ||--o{ PROJECT_MEMBERSHIPS : grants
    USERS ||--o{ PROJECT_MEMBERSHIPS : participates
    ORGANISATIONS ||--o{ SUBSCRIPTIONS : purchases
    PLANS ||--o{ SUBSCRIPTIONS : prices
    ORGANISATIONS ||--o{ ASSETS : registers
    ASSETS ||--o{ ASSET_AUTHORISATIONS : proves
    ORGANISATIONS ||--o{ ASSESSMENTS : requests
    ASSESSMENTS ||--o{ ASSESSMENT_JOBS : schedules
    ASSESSMENTS ||--o{ FINDINGS : discovers
    ASSETS ||--o{ FINDINGS : affects
    FINDINGS ||--o{ REMEDIATION_TASKS : tracks
    ORGANISATIONS ||--o{ AUDIT_LOGS : records
    USERS ||--o{ AUDIT_LOGS : performs
~~~

## 3. Core tables

The table definitions below describe the minimum logical fields. Add operational fields only when a real workflow needs them.

### 3.1 Identity and organisations

#### users
- id: UUID, primary key; matches the authentication provider's immutable user identifier.
- display_name: nullable text.
- email_display: nullable text; do not use as the immutable identity key.
- created_at, updated_at: timestamptz.
- account_status: active, suspended, or deletion_pending.

Authentication credentials remain with the authentication provider. Do not store passwords in this application table.

#### organisations
- id: UUID, primary key.
- name: required text.
- slug: required, unique text for public workspace routing; do not treat it as a secret.
- organisation_type: customer, internal, or partner.
- billing_email: nullable text.
- country_code: nullable ISO 3166-1 alpha-2 code.
- created_at, updated_at: timestamptz.
- status: active, suspended, or closed.

#### organisation_memberships
- id: UUID, primary key.
- organisation_id: required FK to organisations.
- user_id: required FK to users.
- role_key: controlled role identifier.
- membership_status: invited, active, suspended, or removed.
- invited_by_user_id: nullable FK to users.
- joined_at, created_at, updated_at: timestamptz.
- Unique constraint: organisation_id + user_id.

A user can have different roles in different organisations. Never store a single global customer role on the user record.

#### invitations
- id: UUID, primary key.
- organisation_id: required FK.
- email_normalised: required text.
- role_key: required controlled role.
- token_hash: required unique value; store only a hash of the invitation token.
- invited_by_user_id: required FK.
- expires_at, accepted_at, revoked_at: timestamptz.
- status: pending, accepted, expired, or revoked.

Invitation acceptance must verify the token, expiry, intended email, organisation state, and inviter authority in one transaction.

### 3.2 Client service delivery

#### service_requests
- id: UUID, primary key.
- organisation_id: nullable FK when a known client organisation exists.
- requester_name, requester_email: required contact fields.
- service_category: software_development, data_solutions, or cybersecurity.
- summary: required text with length limits.
- status: new, reviewing, qualified, declined, converted, or closed.
- assigned_to_user_id: nullable FK.
- created_at, updated_at: timestamptz.

Public form submissions are untrusted input. Apply abuse controls, validation, data minimisation, and a retention policy.

#### client_projects
- id: UUID, primary key.
- organisation_id: required FK to the client organisation.
- project_code: unique within the organisation.
- name, description: required/optional text.
- service_category: software_development, data_solutions, or cybersecurity.
- status: proposed, active, paused, completed, or cancelled.
- start_date, target_end_date: nullable dates.
- created_by_user_id: required FK.
- created_at, updated_at: timestamptz.

#### project_memberships
- id: UUID, primary key.
- project_id: required FK.
- user_id: required FK.
- project_role: project_manager, contributor, or client_viewer.
- status: active or removed.
- Unique constraint: project_id + user_id.

#### project_milestones
- id: UUID, primary key.
- project_id: required FK.
- title: required text.
- description: nullable text.
- due_at, completed_at: nullable timestamptz.
- status: planned, in_progress, blocked, completed, or cancelled.

#### deliverables
- id: UUID, primary key.
- project_id: required FK.
- organisation_id: required FK, consistent with the project's organisation.
- title: required text.
- object_key: private storage key, never a public bucket URL.
- media_type, file_size_bytes, checksum_sha256: metadata.
- uploaded_by_user_id: required FK.
- classification: internal, client_confidential, or restricted.
- created_at, deleted_at: timestamptz.

Every download must be authorised server-side and use a short-lived signed URL or authenticated streaming. Validate project and organisation access before issuing it.

### 3.3 Products and commercial records

#### products
- id: UUID, primary key.
- product_key: unique stable identifier.
- display_name: text.
- status: planned, private_beta, active, deprecated, or retired.

#### product_modules
- id: UUID, primary key.
- product_id: required FK.
- module_key: stable identifier unique within product.
- display_name: text.
- status: planned, active, or retired.

#### plans
- id: UUID, primary key.
- product_id: required FK.
- plan_key: stable identifier unique within product.
- display_name: text.
- currency: ISO 4217 code.
- amount_minor: integer in the smallest currency unit; never use floating point for money.
- billing_interval: month, year, or custom.
- limits_json: validated plan limits.
- status: draft, active, or retired.

#### subscriptions
- id: UUID, primary key.
- organisation_id: required FK.
- product_id: required FK.
- plan_id: required FK.
- provider_key: payment provider identifier.
- provider_customer_ref, provider_subscription_ref: nullable text.
- status: trialing, active, past_due, paused, cancelled, or incomplete.
- current_period_start, current_period_end, cancel_at: nullable timestamptz.
- created_at, updated_at: timestamptz.
- Unique provider reference where present.

Entitlements must be derived server-side from subscription state and explicit grants. Never trust the frontend to decide that a customer has paid or may access a paid module.

#### invoices
- id: UUID, primary key.
- organisation_id: required FK.
- subscription_id: nullable FK.
- provider_invoice_ref: nullable text.
- currency: ISO 4217 code.
- subtotal_minor, tax_minor, total_minor, paid_minor: integer amounts.
- status: draft, open, paid, void, or uncollectible.
- issued_at, due_at, paid_at: nullable timestamptz.

#### usage_records
- id: UUID, primary key.
- organisation_id: required FK.
- product_id: required FK.
- metric_key: required text.
- quantity: numeric with defined precision and unit.
- occurred_at: timestamptz.
- idempotency_key: required unique text.
- source_reference: nullable text.

Do not meter sensitive activity using unbounded client-side counters. Record usage from trusted server-side events.

### 3.4 SCAN security records

#### assets
- id: UUID, primary key.
- organisation_id: required FK.
- asset_type: domain, website, or another explicitly supported public asset type.
- canonical_value: required normalised value.
- display_name: nullable text.
- verification_status: unverified, pending, verified, expired, or revoked.
- created_by_user_id: required FK.
- created_at, updated_at: timestamptz.
- Unique organisation_id + asset_type + canonical_value.

#### asset_authorisations
- id: UUID, primary key.
- organisation_id: required FK.
- asset_id: required FK.
- authorisation_method: DNS challenge, HTTP challenge, signed approval, or reviewed evidence.
- evidence_reference: private evidence metadata; do not expose proof tokens.
- scope_json: explicit approved hosts, addresses, ports, methods, and restrictions.
- approved_by_user_id: required FK.
- valid_from, expires_at, revoked_at: timestamptz.
- status: pending, active, expired, or revoked.
- policy_version: required text.

Authorisation is time-bound. Revoke it when ownership, customer permission, or scope changes. Keep evidence access restricted and retention limited.

#### assessments
- id: UUID, primary key.
- organisation_id: required FK.
- requested_by_user_id: required FK.
- status: draft, queued, running, completed, failed, cancelled, or rejected.
- scope_snapshot_json: immutable snapshot of approved scope.
- authorisation_id: required FK to the authorisation used.
- policy_version: required text.
- requested_at, started_at, completed_at: nullable timestamptz.
- failure_code: nullable controlled value.

#### assessment_jobs
- id: UUID, primary key.
- organisation_id: required FK.
- assessment_id: required FK.
- job_type: controlled check family.
- status: queued, leased, running, succeeded, failed, or cancelled.
- idempotency_key: required unique text.
- attempt_count: non-negative integer.
- worker_reference: nullable non-secret identifier.
- started_at, finished_at: nullable timestamptz.
- safe_error_summary: nullable text.

#### findings
- id: UUID, primary key.
- organisation_id: required FK.
- assessment_id: required FK.
- asset_id: required FK.
- fingerprint: stable deduplication identifier.
- title, description: required text.
- severity: critical, high, medium, low, or informational.
- confidence: confirmed, high, medium, or low.
- status: open, accepted, in_remediation, resolved, or false_positive.
- evidence_object_key: nullable private object-storage key.
- first_seen_at, last_seen_at, resolved_at: nullable timestamptz.
- Unique assessment_id + fingerprint.

A finding must not imply exploitability when only a configuration observation or uncertain fingerprint exists. Keep confidence distinct from severity.

#### remediation_tasks
- id: UUID, primary key.
- organisation_id: required FK.
- finding_id: required FK.
- assigned_to_user_id: nullable FK.
- title, recommendation: required text.
- status: open, in_progress, blocked, completed, or accepted_risk.
- due_at, completed_at: nullable timestamptz.
- verification_assessment_id: nullable FK.

#### assessment_reports
- id: UUID, primary key.
- organisation_id: required FK.
- assessment_id: required FK.
- report_version: positive integer.
- object_key: private storage key.
- checksum_sha256: required text.
- generated_at: timestamptz.
- Unique assessment_id + report_version.

### 3.5 Audit, notifications, integrations

#### audit_logs
- id: UUID, primary key.
- organisation_id: nullable FK for platform-wide events.
- actor_user_id: nullable FK for system events.
- action_key: controlled event identifier.
- target_type, target_id: target reference.
- request_id: correlation identifier.
- occurred_at: timestamptz.
- metadata_json: allowlisted, non-secret metadata.

Treat audit records as append-only for application roles. Never store passwords, access tokens, full payment credentials, or unnecessary sensitive payloads in audit metadata.

#### notifications
- id: UUID, primary key.
- organisation_id: required FK.
- recipient_user_id: required FK.
- notification_type: controlled identifier.
- title, body: bounded text.
- read_at, created_at: nullable/required timestamptz.
- delivery_status: pending, delivered, failed, or in_app_only.

#### integration_connections
- id: UUID, primary key.
- organisation_id: required FK.
- provider_key: stable identifier.
- external_account_ref: nullable text.
- secret_reference: reference to managed secret storage, never the secret itself.
- granted_scopes: allowlisted text array.
- status: pending, active, expired, revoked, or error.
- created_at, updated_at: timestamptz.

#### webhook_events
- id: UUID, primary key.
- provider_key: required text.
- provider_event_id: required text.
- signature_verified: boolean.
- processing_status: received, processing, processed, failed, or ignored.
- received_at, processed_at: timestamptz.
- safe_error_code: nullable text.
- Unique provider_key + provider_event_id.

## 4. Required constraints and indexes

At minimum:
- Foreign keys on every relationship; choose deletion behaviour deliberately.
- Unique organisation membership per user and unique project membership per user.
- Unique asset identity within an organisation.
- Unique provider event IDs and idempotency keys.
- Non-negative money, quantity, retry count, and file-size constraints.
- Valid status values enforced by check constraints or database enum types with a documented migration policy.
- Index all foreign keys used for joins and organisation-scoped access.
- Composite indexes for common access patterns, such as organisation + status + created_at.
- Partial indexes for active memberships, pending jobs, and non-deleted deliverables where query patterns justify them.
- Avoid indexing every column; verify indexes against actual query plans and data volume.

Use restrictive deletion for financial, assessment, and audit records. Prefer status changes or explicit retention jobs over cascading deletion of business history.

## 5. Tenant isolation and RLS policy model

RLS is mandatory for customer-owned tables. The application API must also enforce authorisation; RLS is a second enforcement layer, not a replacement for service-layer policy checks.

### 5.1 Request identity flow

1. The user authenticates through the identity provider.
2. The API validates the access token signature, issuer, audience, and expiry.
3. The API resolves the user's active membership in the requested organisation.
4. The policy layer checks the action against role and resource permissions.
5. Database access executes with a context that RLS can verify.
6. Sensitive actions write an audit event in the same transaction where practical.

Never trust an organisation identifier or role claim supplied only in a request body. Do not accept arbitrary user metadata as a permission grant.

### 5.2 RLS policy matrix

| Table group | Read | Insert | Update | Delete |
|---|---|---|---|---|
| User profile | Own profile; limited org-visible fields | Self/bootstrap flow | Own allowed fields | Controlled privacy workflow |
| Organisations | Active members | Authorised creation flow | Owner/admin permissions | Restricted closure workflow |
| Memberships | Members with permitted directory access | Owner/admin invitation flow | Owner/admin; self-leave where allowed | Owner/admin with last-owner protection |
| Client projects | Project members and approved org roles | Project manager/admin | Project manager/admin | Restricted archive/cancel |
| Deliverables | Explicit project access | Project contributor with upload permission | Metadata owner/manager | Restricted retention workflow |
| Products/plans | Public catalogue fields | Platform operation only | Platform operation only | Platform operation only |
| Subscriptions/invoices | Billing admins and explicitly permitted finance roles | Trusted billing integration | Trusted billing integration | No ordinary user delete |
| Assets/authorisations | Security roles within same org | Security admin with verified authority | Security admin; revocation audited | Restricted retention |
| Assessments/jobs | Permitted security roles in same org | Security admin or approved workflow | State-machine/service only | No ordinary user delete |
| Findings/remediation | Security roles in same org | Assessment worker/service | Analyst workflow with audit | Restricted retention |
| Audit logs | Narrow audit/security permissions | Trusted application/service only | No ordinary update | No ordinary delete |
| Notifications | Recipient; authorised org notification admin where needed | Trusted service | Recipient may mark read | Retention workflow |
| Integrations/webhooks | Integration admins; service-only secrets | Trusted setup/provider callback | Trusted integration workflow | Revocation workflow |

### 5.3 Policy implementation safeguards

- Use a dedicated, reviewed database function or server-side access layer to resolve active memberships without creating recursive RLS policy dependencies.
- If a SECURITY DEFINER function is used, pin its search_path, fully qualify referenced objects, restrict EXECUTE grants, and test privilege boundaries.
- Never disable RLS in production as a routine workaround.
- Background workers must use narrowly scoped credentials and re-check organisation, job, and authorisation state before processing.
- Platform support access must be explicit, time-bound, and audited.
- Add negative tests for every tenant-owned table: a user from organisation A cannot read, insert, update, or delete organisation B's records.

## 6. Transaction and lifecycle rules

- Accepting an invitation and creating the membership must be atomic.
- The last active organisation owner cannot be removed or demoted without first assigning another owner.
- Subscription entitlements must be recalculated from trusted provider events and internal grants; webhook processing must be idempotent.
- Assessment creation must atomically capture the approved scope and authorisation reference.
- Immediately before worker execution, re-check authorisation validity, revocation, and scope.
- Findings should be deduplicated by stable fingerprints while preserving assessment history.
- Report generation must reference an immutable assessment snapshot.
- File deletion must coordinate database metadata and object storage, with retryable cleanup.
- Audit records for sensitive state transitions should be written transactionally where feasible.

## 7. API contract conventions

- Base path: /api/v1.
- JSON request and response bodies.
- UUIDs for public resource identifiers.
- UTC ISO 8601 timestamps.
- Stable machine-readable error codes.
- Pagination for collection endpoints; enforce maximum page sizes.
- Explicit filters and sorting allowlists.
- Idempotency keys for retryable create operations.
- No secrets or raw provider payloads in API responses.

Suggested error shape:

~~~json
{
  "error": {
    "code": "RESOURCE_NOT_ACCESSIBLE",
    "message": "The requested resource is unavailable.",
    "request_id": "correlation-id"
  }
}
~~~

Do not reveal whether an inaccessible resource belongs to another customer.

## 8. Minimum security and acceptance tests

### Identity and tenancy
- Unauthenticated requests cannot access private resources.
- Expired, malformed, wrong-audience, and revoked sessions are rejected.
- A user in two organisations sees only the active organisation's permitted records.
- Organisation A cannot read, create, modify, or delete organisation B records.
- Removing a membership immediately removes access.
- A user cannot grant themselves a higher role.
- The last owner protection works under concurrent requests.

### Client services and files
- Project contributors cannot access unassigned projects.
- Client viewers cannot access internal-only notes or other clients' deliverables.
- Signed file URLs expire and cannot be generated without permission.
- Upload size, media type, and checksum rules are enforced.

### Billing and webhooks
- Forged or invalidly signed webhook events are rejected.
- Duplicate webhook events do not duplicate subscriptions, invoices, or usage.
- Client-submitted prices and entitlements are ignored.
- Subscription state transitions are validated.

### SCAN
- Unverified or expired assets cannot be assessed.
- Revoked authorisation prevents queued work from starting.
- Scope snapshots cannot be broadened by changing a queue payload.
- Redirects, DNS changes, and resolved addresses cannot escape approved scope.
- Private, loopback, link-local, reserved, and metadata destinations are rejected.
- Rate, concurrency, timeout, and cancellation controls are enforced.
- A worker cannot access unrelated tenant records or privileged application secrets.
- Findings and evidence remain tenant-isolated.

### Operations and privacy
- Audit records cannot be changed by ordinary application roles.
- Secrets and sensitive payloads are absent from logs.
- Data export and deletion workflows respect retention/legal holds.
- Backup restoration is tested before production customer onboarding.

## 9. Implementation sequence

1. Review this specification against the product MVP.
2. Confirm authentication provider integration and tenant context strategy.
3. Draw the final ERD and write versioned SQL migrations.
4. Implement organisation and membership policies before customer feature tables.
5. Add automated RLS tests before building broad application workflows.
6. Implement client project and deliverable records.
7. Add products, plans, subscriptions, and trusted webhook handling.
8. Add SCAN assets and authorisation records before any assessment execution.
9. Add assessments, jobs, findings, reports, and isolated workers.
10. Validate migrations, access controls, backup/restore, and lifecycle tests in staging.

**Gate:** do not begin production assessment execution or store real customer security evidence until the authorisation model, tenant isolation, worker boundary, audit trail, and recovery controls have passed review and automated tests.
