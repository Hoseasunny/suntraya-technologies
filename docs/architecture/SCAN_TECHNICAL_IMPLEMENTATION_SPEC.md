# SUNTRAYA SCAN — Technical Implementation Specification

**Version:** 0.1  
**Status:** Proposed implementation contract; not yet implemented  
**Parent documents:** [Platform Architecture](PLATFORM_ARCHITECTURE.md) · [Data Model and Access Control](DATA_MODEL_AND_ACCESS_CONTROL.md) · [Product Requirements](PRODUCT_REQUIREMENTS_AND_MVP.md) · [SCAN Threat Model](SCAN_SECURITY_THREAT_MODEL.md)  
**Last updated:** 2026-12-09

> This specification defines an incremental implementation boundary for the SCAN MVP. It does not authorise live scanning by itself. Network execution remains disabled until the security release gates in the threat model are met.

## 1. Product boundary

Initial product: controlled external security exposure assessment for verified, customer-authorised internet-facing assets.

### Included
- Organisation-scoped asset registration.
- DNS TXT domain-control verification.
- Explicit authorisation records and expiry.
- Immutable assessment scope and policy validation.
- Queue-backed job lifecycle.
- Isolated worker interface and safe non-destructive check families.
- Findings, evidence references, remediation guidance, reports, notifications, and audit events.
- Per-organisation entitlements and quotas.

### Excluded
- Exploitation, credential attacks, destructive tests, DoS/load testing.
- Internal network or cloud metadata scanning.
- Unrestricted CIDR or internet-wide discovery.
- Arbitrary user scripts and executable plugins.
- Customer credential storage and authenticated scanning.
- Autonomous remediation.

## 2. Logical component boundaries

1. **SCAN API module:** authenticated endpoints, request validation, organisation context, policy orchestration.
2. **Asset service:** asset lifecycle, canonicalisation, ownership verification, authorisation records.
3. **Scope policy service:** immutable scope snapshot generation and eligibility decision.
4. **Assessment coordinator:** assessment creation, idempotency, state transitions, queue publication, cancellation.
5. **Queue adapter:** provider-specific enqueue/dequeue and dead-letter integration.
6. **Worker runtime:** isolated execution, destination policy enforcement, bounded checks.
7. **Result ingestion:** worker identity verification, schema validation, deduplication, evidence redaction.
8. **Finding service:** normalisation, severity, lifecycle, remediation tracking.
9. **Report service:** tenant-scoped report generation and private download.
10. **Audit/notification adapters:** append-only security events and user notifications.

The initial application may deploy the API and domain modules together as a modular monolith. The worker is a separate deployment and security boundary. Do not split every module into a microservice.

## 3. Core data contracts

The data model document remains authoritative for logical entities. SCAN implementation requires these additional fields or equivalent constraints:

### assets
- id, organisation_id, asset_type, canonical_value.
- verification_status, verified_at, verification_method.
- status, created_by_user_id, created_at, updated_at.
- Unique canonical asset within an organisation and asset type.
- Supported initial asset types: domain and explicitly scoped hostname. IP assets require a separate explicit authorisation process.

### asset_verification_challenges
- id, organisation_id, asset_id.
- token_hash, record_name, expected_record_value.
- created_by_user_id, expires_at, verified_at, consumed_at.
- status and attempt_count.
- Never store a reusable plaintext verification secret after challenge creation.

### asset_authorisations
- id, organisation_id, asset_id.
- authorisation_type, evidence_reference, approved_by_user_id.
- valid_from, expires_at, revoked_at, status.
- approval metadata and audit linkage.
- A customer attestation is not a substitute for domain control verification when DNS verification is available.

### assessments
- id, organisation_id, requested_by_user_id.
- status, idempotency_key, scope_version, scope_hash.
- policy_version, check_set_version, requested_at, started_at, completed_at.
- status_reason and cancellation metadata.
- Unique idempotency key within the organisation.

### assessment_scope_items
- id, organisation_id, assessment_id, asset_id.
- canonical_hostname, allowed_ports, allowed_check_families.
- authorised_destination_policy, scope_version.
- Store an immutable snapshot; later asset edits must not silently mutate a queued assessment.

### assessment_jobs
- id, organisation_id, assessment_id, attempt_number.
- status, queue_message_id, worker_version.
- issued_at, expires_at, started_at, finished_at.
- Unique assessment_id + attempt_number; enforce one active attempt per assessment.

### findings
- id, organisation_id, assessment_id, asset_id.
- fingerprint, category, title, description, severity, confidence.
- evidence_reference, first_seen_at, last_seen_at, status.
- Deduplicate by organisation + asset + stable fingerprint where practical.

### audit_logs
- id, organisation_id, actor_type, actor_id, event_type.
- target_type, target_id, correlation_id, occurred_at.
- outcome, minimal metadata, immutable append-only semantics.

All organisation-owned records must be tenant-scoped and protected by RLS and server-side authorisation. Use foreign keys and, where appropriate, composite organisation-aware foreign keys to prevent cross-tenant references.

## 4. API conventions

- Prefix: `/v1`.
- JSON request/response bodies with a documented schema.
- UUID identifiers; timestamps in UTC ISO 8601.
- Standard error envelope: `{ "error": { "code": "...", "message": "...", "request_id": "..." } }`.
- Never return stack traces, secrets, raw worker internals, or another tenant's existence.
- Enforce authentication, membership, role, organisation status, quotas, and resource ownership on every request.
- Use idempotency keys for asset verification challenge creation, assessment requests, report creation, and other retryable operations.
- Apply pagination and bounded filters to list endpoints.
- Do not accept client-supplied severity, billing entitlement, verification status, or worker policy outcome as authoritative values.

### 4.1 Initial endpoints

| Method | Path | Purpose |
|---|---|---|
| POST | `/v1/scan/assets` | Register a candidate asset |
| GET | `/v1/scan/assets` | List organisation assets |
| GET | `/v1/scan/assets/{assetId}` | View asset and verification status |
| POST | `/v1/scan/assets/{assetId}/verification-challenges` | Create DNS verification challenge |
| POST | `/v1/scan/assets/{assetId}/verify` | Request server-side verification |
| POST | `/v1/scan/assets/{assetId}/authorisations` | Record additional authorisation evidence |
| POST | `/v1/scan/assessments` | Request an assessment |
| GET | `/v1/scan/assessments` | List assessments |
| GET | `/v1/scan/assessments/{assessmentId}` | View assessment status and scope summary |
| POST | `/v1/scan/assessments/{assessmentId}/cancel` | Request cancellation |
| GET | `/v1/scan/findings` | List findings |
| GET | `/v1/scan/findings/{findingId}` | View finding and redacted evidence |
| PATCH | `/v1/scan/findings/{findingId}` | Update allowed workflow fields |
| POST | `/v1/scan/reports` | Request a report |
| GET | `/v1/scan/reports/{reportId}` | View report metadata/download route |

Endpoint names are proposed; align them with the existing API conventions before implementation. A worker must not call public user-facing endpoints using a customer token.

## 5. Asset registration and verification workflow

1. Authenticate the user and derive active organisation from verified membership.
2. Check role permission to manage assets.
3. Canonicalise and validate the submitted domain/hostname using a standards-compliant IDNA-aware parser.
4. Reject URL schemes, paths, credentials, fragments, malformed labels, unsupported wildcard patterns, and IP literals in the domain workflow.
5. Create asset in `pending_verification`.
6. Generate a high-entropy, single-use DNS TXT challenge bound to the organisation and asset; store only a hash of the secret.
7. Return the exact DNS record name/value and expiry instructions.
8. Verify by querying authoritative DNS safely; handle propagation and multiple TXT records without accepting partial or substring matches.
9. On success, atomically mark challenge consumed and asset verified, recording method and time.
10. On expiry, revocation, material ownership change, or suspicious state, make the asset ineligible until reverified.

Verification proves control of the domain namespace at the time of verification. It does not automatically authorise scanning every IP, subdomain, third-party SaaS host, or service associated with it. Scope remains explicit.

## 6. Assessment request and policy workflow

The API must evaluate all eligibility conditions before creating a job:

- User authenticated and active.
- User has the required organisation permission.
- Organisation active.
- Asset verified, active, and owned by the same organisation.
- Authorisation current, valid, and not revoked.
- Requested checks and ports are in the product's allowlist.
- Requested targets are within the verified asset scope.
- Plan entitlement, usage quota, and concurrency limit available.
- No conflicting active assessment for the same target.
- Policy engine and worker capacity are healthy.

If any check fails, return a stable error code and do not enqueue a job.

On success, within a transaction:
1. Persist the assessment.
2. Persist immutable scope items and scope hash.
3. Persist an audit event.
4. Persist an outbox event for queue publication.

An outbox publisher sends the job to the queue and marks the outbox event delivered. This avoids a database-write/queue-publish split-brain failure. The worker receives an opaque job reference and signed metadata, then retrieves the canonical job record.

## 7. Assessment state machine

Allowed transitions:

`requested → queued → running → completed`

Additional transitions:
- `requested | queued → cancelled`
- `running → cancelling → cancelled`
- `queued | running → failed`
- `queued → expired`
- `failed → queued` only through an explicit retry operation that creates a new attempt and revalidates all policy.

Terminal states: completed, cancelled, failed, expired. Terminal states cannot be reopened. Retry creates a new attempt linked to the same assessment or a new assessment according to the idempotency policy; the decision must be consistent and audited.

State transitions must be enforced by a single coordinator/service and database constraints where possible. Queue delivery is at-least-once: handlers must be idempotent.

## 8. Worker contract and execution safety

### 8.1 Worker input

The queue message contains only:
- job_id
- message_version
- issued_at
- expires_at
- signed correlation metadata

Do not place customer secrets, arbitrary URLs, shell commands, or full mutable scope definitions in the queue message.

### 8.2 Worker preflight

Before any network connection:
1. Authenticate the queue message.
2. Load canonical job, assessment, scope snapshot, authorisation, and organisation state.
3. Verify message expiry, job state, attempt number, scope hash, and policy version.
4. Recheck authorisation and asset status.
5. Resolve DNS and validate every IPv4/IPv6 destination.
6. Enforce egress firewall rules and approved ports.
7. Claim the job atomically to prevent concurrent execution.

Repeat destination validation immediately before every connection and after every redirect or new DNS resolution. Never rely only on a hostname validation performed when the asset was registered.

### 8.3 Execution constraints

- Separate worker compute/network from public API and database.
- No production DB service-role key in worker.
- Job-scoped short-lived result-submission credential only.
- Non-root, read-only filesystem, resource limits, bounded concurrency.
- Restrict egress to public approved destinations and allowed ports.
- Hard limits for wall-clock time, response bytes, redirects, DNS answers, retries, and check count.
- No shell, arbitrary code, customer-supplied scripts, or unrestricted proxy.
- Respect rate limits and back off on 429/503; stop on repeated errors.
- Support cancellation and authorisation expiry during execution.
- Log metadata and policy decisions, not secrets or full response bodies.

### 8.4 Initial check families

1. DNS posture: record presence, selected misconfiguration patterns, and certificate/DNS association.
2. TLS posture: certificate chain/expiry and negotiated protocol/configuration metadata.
3. HTTP configuration: status, redirect chain within scope, selected security headers, and safe metadata.
4. Limited service inventory: only explicitly approved host/port combinations.
5. Vulnerability correlation: only deterministic, evidence-backed version/configuration matches with confidence and limitations clearly represented.

Each check family must have an individual threat review, test fixture set, resource budget, and enable/disable flag. New checks default off until reviewed.

## 9. Results and findings

Worker output is untrusted. Ingestion must:
- Authenticate worker identity and verify job/attempt binding.
- Validate a strict versioned schema.
- Reject unknown fields where they could alter ownership or policy.
- Verify that each result maps to an asset and check family in the immutable scope.
- Redact secrets and sensitive data before storage.
- Enforce maximum payload/evidence sizes.
- Normalise severity and confidence using server-owned rules.
- Deduplicate stable findings without erasing historical evidence.
- Record tool/check version and observation time.
- Make retries idempotent.

Severity is not a guarantee of exploitability. Findings must include evidence quality, confidence, affected asset, impact explanation, safe remediation guidance, and known limitations. Avoid claims of guaranteed protection or complete coverage.

## 10. Reporting and file access

- Generate reports asynchronously for larger jobs.
- Store report files in private object storage.
- Store organisation, report owner, assessment ID, checksum, storage key, created time, and expiry metadata in PostgreSQL.
- Authorise every report metadata and download request.
- Use short-lived signed URLs or an authenticated streaming endpoint.
- Audit generation and download.
- Redact secrets and personal data before report rendering.
- Do not expose object-storage keys or permanent public URLs.
- Apply retention/deletion policy to reports and associated evidence.

## 11. Operational controls and observability

Track:
- Assessment queue depth and oldest queued age.
- Jobs by state, attempt, failure reason, and worker version.
- Worker CPU/memory/disk and execution duration.
- Per-organisation and per-target request rate.
- Policy blocks, DNS changes, redirect blocks, and egress denials.
- Result-ingestion failures and schema rejections.
- Report generation latency and storage usage.
- API latency, errors, authentication failures, and quota denials.

Alert on runaway jobs, repeated policy violations, queue backlog, abnormal target concentration, worker version drift, and suspected cross-tenant access.

A global kill switch must stop new job publication and allow workers to terminate active jobs safely. Operations must be able to disable a check family or suspend an organisation without deploying new code.

## 12. Implementation phases and acceptance criteria

### Phase A — Safe data foundation (no network scanning)
- [ ] Asset registration and tenant isolation.
- [ ] DNS challenge creation and verification state machine.
- [ ] Authorisation records, expiry, revocation, and audit.
- [ ] Assessment/scope/job schema and state-machine tests.
- [ ] API contract and error catalogue.
- [ ] Cross-tenant tests for every endpoint.
- [ ] No worker or outbound assessment capability deployed.

### Phase B — Queue and worker harness (synthetic targets only)
- [ ] Outbox and idempotent queue publisher.
- [ ] Worker identity, job claim, expiry, cancellation, and retry.
- [ ] Synthetic fixture runner that makes no external network requests.
- [ ] Result schema validation, redaction, and ingestion.
- [ ] Queue replay, duplicate delivery, malformed message, and forged message tests.
- [ ] Worker isolation and resource-limit verification.

### Phase C — Controlled non-destructive checks
- [ ] Threat-model release gates satisfied.
- [ ] Egress restrictions independently tested.
- [ ] DNS rebinding, redirects, IPv4/IPv6 and special-use destination tests pass.
- [ ] Rate limits, response caps, timeouts, and kill switch pass.
- [ ] Run only against company-controlled test assets first.
- [ ] Documented operator runbook and incident process.

### Phase D — Private customer pilot
- [ ] Explicit pilot agreement and scope.
- [ ] Customer domain verification and authorisation completed.
- [ ] Limited concurrency and check families.
- [ ] Findings reviewed for false positives and evidence quality.
- [ ] Customer feedback, deletion, support and incident workflows tested.
- [ ] Pilot exit review approves or blocks wider launch.

## 13. Required automated test matrix

| Area | Required cases |
|---|---|
| Authentication | Missing, expired, invalid, suspended account |
| Membership | No membership, removed member, wrong role |
| Tenant isolation | Cross-tenant read/write/delete/export/report access |
| Verification | Wrong TXT, expired token, replay, wrong organisation, DNS propagation |
| Scope | Unverified asset, revoked authority, expired scope, changed scope version |
| Network policy | Loopback, private, link-local, metadata, reserved, IPv6 special-use |
| DNS/redirect | Mixed DNS answers, rebinding, CNAME change, redirect to prohibited host |
| Queue | Forged message, expired message, duplicate, replay, wrong attempt, malformed payload |
| Worker | No secret access, resource cap, cancellation, timeout, crash, image-version mismatch |
| Results | Wrong job, out-of-scope asset, oversized evidence, secret redaction, duplicate result |
| Reports | Cross-tenant download, expired URL, revoked access, deletion and retention |
| Abuse | Quota bypass, concurrency race, repeated job submission, oversized inputs |

## 14. Architecture decisions to validate before implementation

- Select a worker host only after confirming outbound firewall/egress controls, isolation, logs, secrets, and cost. A generic server with unrestricted outbound networking is not an acceptable production scanner host.
- Select the queue implementation based on delivery semantics, retry/dead-letter support, operational visibility, and provider quotas.
- Decide whether DNS verification queries run in the API or a constrained verification worker; either design must prevent DNS rebinding and private-address access.
- Define exact ports, timeouts, rates, and response caps through controlled tests, not assumptions.
- Confirm database RLS behaviour for the chosen authentication integration and connection-pooling mode.
- Define report retention, evidence retention, and deletion semantics before collecting customer evidence.
- Review data protection, customer authorisation terms, and cross-border data handling for launch jurisdictions.

## 15. Non-negotiable release rule

**No assessment runs unless the organisation, user permission, asset authority, immutable scope, target destination, product entitlement, and worker policy all pass at execution time. Any uncertainty blocks the connection.**
