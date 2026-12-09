# SUNTRAYA SCAN — Security Threat Model

**Version:** 0.1  
**Status:** Proposed security baseline; mandatory review before any live assessment capability  
**Parent documents:** [Platform Architecture](PLATFORM_ARCHITECTURE.md) · [Data Model and Access Control](DATA_MODEL_AND_ACCESS_CONTROL.md) · [Product Requirements](PRODUCT_REQUIREMENTS_AND_MVP.md)  
**Last updated:** 2026-12-09

> This document defines threats and required controls for a service that assesses customer-authorised internet-facing assets. It is not evidence of a completed security review or certification. No live scanning feature may be enabled until its implementation passes the release gates in this document.

## 1. Scope and security objectives

SCAN's initial scope is controlled external exposure assessment of assets that a customer owns or is explicitly authorised to assess. The first release is not an unrestricted scanner, exploit platform, internal-network scanner, SIEM, or autonomous remediation system.

Security objectives, in priority order:

1. Prevent assessments against assets outside the customer's verified authority and approved scope.
2. Prevent SCAN infrastructure from being used to attack third parties, evade controls, or reach private/internal services.
3. Isolate assessment execution from the public website, API, database credentials, and other customers.
4. Protect customer asset inventories, findings, evidence, reports, and credentials.
5. Preserve reliable audit evidence for authorisation, scope changes, job execution, access, and deletion.
6. Ensure a failed, cancelled, expired, or retried job cannot silently broaden scope or duplicate harmful activity.
7. Provide safe failure behaviour: uncertain authority or scope means no scan.

## 2. System assets and trust boundaries

### 2.1 Assets to protect

- Customer identities, sessions, organisation memberships, and roles.
- Registered domains, hostnames, IP addresses, DNS records, and ownership proofs.
- Authorisation documents and verification challenges.
- Assessment definitions, immutable scope snapshots, queued jobs, and execution logs.
- Findings, evidence, risk scores, remediation notes, and generated reports.
- API credentials, signing keys, database credentials, storage tokens, and provider secrets.
- Platform administration actions, billing records, audit events, and deployment pipeline credentials.
- Worker capacity, network reputation, queue integrity, and service availability.

### 2.2 Trust boundaries

1. **Public browser → API:** all input is untrusted; authenticate, validate, rate-limit, and authorise every request.
2. **API → database:** use least-privilege credentials; enforce tenant ownership in application logic and PostgreSQL RLS.
3. **API → queue:** enqueue only server-created jobs referencing a persisted, validated scope snapshot. Never accept raw worker commands from a browser.
4. **Queue → assessment worker:** treat messages as untrusted and replayable; verify signature/identity, expiry, state, and scope hash before execution.
5. **Assessment worker → internet:** outbound traffic is a high-risk boundary; enforce destination policy at connection time, not just at initial URL parsing.
6. **Worker → result ingestion:** accept only authenticated, schema-validated results associated with the exact job and scope version.
7. **Staff/admin → customer data:** privileged access must be purpose-limited, approved where appropriate, time-bounded, and audited.
8. **CI/CD → production:** protect deployment credentials, review changes, and prevent untrusted pull-request code from accessing production secrets.

## 3. Threat actors and abuse cases

| Actor | Motivation / capability | Example threat |
|---|---|---|
| Unauthenticated internet user | Abuse public endpoints | Spam asset registration or exhaust quotas |
| Malicious customer/member | Has a valid account but not authority over target | Register a competitor's domain and scan it |
| Compromised customer account | Uses legitimate access | Steal reports, change scope, or launch scans |
| Malicious tenant administrator | Controls one organisation | Attempt cross-tenant access or invite attacker |
| Malicious/compromised staff account | Has privileged platform access | Browse customer findings without a business need |
| Malicious DNS/domain owner | Controls records or changes DNS | Rebind a hostname after validation |
| Compromised dependency or worker image | Executes inside assessment environment | Exfiltrate secrets or pivot to internal systems |
| Queue/API attacker | Replays or forges jobs | Run stale, duplicated, or modified work |
| External target operator | Responds unpredictably | Redirect scanner toward prohibited destinations |

## 4. Primary threats and mandatory controls

### T1 — Unauthorised third-party scanning

**Risk:** a user submits a domain, IP, URL, or hostname they do not own or have permission to assess.

**Controls:**
- Require a verified organisation membership and a role allowed to manage assets.
- Require domain-control verification before any domain-based assessment is eligible.
- For non-domain assets or third-party managed infrastructure, require documented explicit authorisation and an approval workflow.
- Store the verification method, evidence reference, verifier, timestamps, expiry, and status.
- Re-verify on material ownership changes, expired proofs, suspicious changes, or defined periodic intervals.
- Keep assets in `pending_verification` until verification succeeds. No queue operation may accept pending assets.
- Provide an abuse-report and suspension process.
- Do not treat a user's assertion, email address, or DNS lookup alone as sufficient proof for arbitrary IP ranges.

### T2 — Scope expansion and time-of-check/time-of-use attacks

**Risk:** a hostname resolves to a different address after validation, redirects to a prohibited destination, or a job is modified after approval.

**Controls:**
- Create an immutable, versioned scope snapshot at approval time.
- Bind each job to the organisation, asset IDs, authorisation record IDs, scope version, allowed hostnames, allowed ports/check families, expiry, and a cryptographic scope hash.
- Resolve DNS immediately before connection and validate every A/AAAA answer.
- Revalidate every redirect, CNAME chain, and newly resolved destination.
- Reject private, loopback, link-local, multicast, unspecified, reserved, IPv4-mapped IPv6, and cloud metadata destinations; maintain an explicit deny policy rather than relying on a short list.
- Pin the validated destination for the connection and prevent a second resolution from bypassing validation.
- Recheck scope and authorisation before each target connection and when resuming a job.
- Never follow redirects outside the approved host and destination set.
- If resolution is ambiguous, changes unexpectedly, or policy cannot be enforced, stop the job.

### T3 — SSRF and access to internal infrastructure

**Risk:** user-controlled URLs, redirects, DNS rebinding, or vulnerable check logic reach internal services, metadata endpoints, control planes, databases, or private networks.

**Controls:**
- Run assessment workers in a separate execution environment with no route to application databases, internal admin services, or cloud control planes.
- Apply outbound firewall/egress policy at the network layer, default-deny where feasible.
- Deny private and special-use IP ranges for IPv4 and IPv6, including metadata service destinations and provider-specific internal endpoints.
- Do not mount production credentials or service-role keys in workers.
- Permit only required protocols and destination ports.
- Disable arbitrary proxy support, user-supplied scripts, shell execution, and unrestricted plugins.
- Validate URLs using a standards-compliant parser; reject ambiguous encodings, unusual schemes, embedded credentials, and unsupported ports.
- Add automated tests for DNS rebinding, redirect chains, IPv6, alternate numeric IP encodings, and mixed DNS answers.

### T4 — Cross-tenant data exposure

**Risk:** one organisation reads or modifies another organisation's assets, findings, jobs, reports, or files.

**Controls:**
- Derive organisation context from authenticated membership, not a trusted browser-supplied organisation ID.
- Enforce RLS on every tenant-owned table and private object-storage access.
- Use composite foreign keys or equivalent constraints where needed to ensure child and parent rows share the same organisation.
- Test read, insert, update, delete, export, search, and report-download paths across two or more tenants.
- Do not use a database service-role credential in browser code.
- Keep privileged database access in server-side components only, with narrow operation-specific interfaces.
- Include organisation identity in audit events and job ownership checks.

### T5 — Job forgery, replay, and queue poisoning

**Risk:** attackers create arbitrary worker tasks, replay expired tasks, or change target scope in queue messages.

**Controls:**
- Only the API may create jobs after all policy checks succeed.
- Queue messages carry an opaque job ID and signed metadata; the database record is authoritative.
- Worker fetches the canonical job record and verifies state, expiry, tenant, authorisation, scope hash, and attempt number before starting.
- Use idempotency keys and unique job/attempt constraints.
- Enforce allowed state transitions in the database or a single job service.
- Make duplicate delivery safe; a duplicate must not create a second independent assessment.
- Reject unknown job versions and malformed messages.
- Limit retries; use dead-letter handling and an operator-visible failure reason.
- Cancellation and expiry must be checked between work units, not only at job start.

### T6 — Worker compromise or malicious check content

**Risk:** a compromised dependency, malicious result, or unsafe check executes code, reads secrets, or pivots to other systems.

**Controls:**
- Use pinned, reviewed dependencies and reproducible worker images/builds.
- Do not support arbitrary customer-supplied scripts or executable plugins in the MVP.
- Run workers as non-root with read-only filesystem where possible, resource limits, syscall/container restrictions, and no host mounts.
- Give each worker short-lived, job-scoped credentials for result submission only.
- Store no long-lived provider keys, database admin credentials, or customer secrets in the worker.
- Limit CPU, memory, disk, wall-clock time, network concurrency, response size, and request rate.
- Validate and normalise results at ingestion; treat all worker output as untrusted data.
- Record worker image/version and check-set version on each assessment.

### T7 — Evidence, report, and secret leakage

**Risk:** reports expose cookies, tokens, personal information, customer content, or sensitive response bodies.

**Controls:**
- Collect the minimum evidence needed to support a finding; prefer headers, metadata, hashes, and small redacted excerpts.
- Never persist authentication tokens, session cookies, passwords, private keys, or full response bodies by default.
- Apply redaction before persistence and again before report generation.
- Use private storage with organisation-scoped access and short-lived download links.
- Audit report creation and download.
- Define configurable retention and deletion workflows; legal holds must be explicit.
- Exclude secrets and sensitive payloads from logs, traces, analytics, and error messages.

### T8 — Denial of service and resource exhaustion

**Risk:** users trigger expensive scans, large responses, repeated jobs, or report generation that exhausts shared capacity.

**Controls:**
- Per-user, organisation, asset, target, and platform quotas.
- Queue concurrency caps and per-target request-rate limits.
- Maximum assessment duration, response bytes, redirects, DNS answers, ports, and check count.
- Backpressure, fair scheduling, cancellation, and circuit breakers.
- Separate free/demo quotas from paid plan entitlements; server calculates limits.
- Rate-limit public APIs and protect forms from abuse.
- Monitor queue age, worker saturation, failures, and unusual target concentration.

### T9 — Privileged staff misuse

**Risk:** platform staff access customer data without a legitimate need.

**Controls:**
- Separate platform administration from customer organisation roles.
- No routine standing access to full customer findings or evidence.
- Just-in-time, time-limited support access with a recorded reason and approval where feasible.
- Audit every privileged read/export/change.
- Alert on bulk access, unusual access times, and repeated failed authorisation.
- Document emergency break-glass access and review it after use.

### T10 — Supply-chain and deployment compromise

**Risk:** compromised dependencies, leaked CI secrets, or an unreviewed deployment introduces a backdoor.

**Controls:**
- Protect main branch and require reviewed pull requests.
- Run tests, dependency and secret scanning, static analysis, and build verification.
- Pin actions and critical dependencies; generate an SBOM for release artifacts as maturity grows.
- Use separate preview/staging/production secrets.
- Never expose production secrets to untrusted fork workflows.
- Use least-privilege deployment tokens and rotate credentials after suspected exposure.
- Keep rollback and incident response procedures.

## 5. Safe assessment policy

### 5.1 Allowed initial checks

The MVP may implement non-destructive, rate-limited checks such as:
- DNS configuration and record hygiene.
- TLS certificate validity, expiry, and protocol/configuration metadata.
- HTTP response security headers and redirect behaviour within approved scope.
- Public service inventory limited to explicitly approved hosts and ports.
- Version and vulnerability correlation only where evidence is reliable and false-positive limitations are disclosed.

### 5.2 Excluded from the MVP

- Exploitation, payload execution, credential attacks, brute force, password spraying, or social engineering.
- Denial-of-service, stress, load, or destructive tests.
- Internal network, lateral movement, or cloud metadata probing.
- Unrestricted CIDR sweeps or internet-wide discovery.
- Authenticated scanning that requires customer secrets until a separate secret-handling design is reviewed.
- Arbitrary scripts, custom plugins, or user-defined network requests.
- Automatic remediation or changes to customer systems.

### 5.3 Rate and resource policy

Initial conservative defaults must be configurable and validated in a controlled test environment:
- Low per-host request concurrency.
- Conservative request rate with jitter and backoff on 429/503 responses.
- Strict response size and timeout limits.
- A small explicit port allowlist, not all-port scanning.
- One active assessment per target at a time unless a reviewed use case requires otherwise.
- Stop immediately on scope failure, repeated target errors, or abuse signals.

Exact numeric limits must be selected through controlled load and safety testing before production; do not invent a production capacity claim in marketing.

## 6. Authorisation lifecycle

Asset lifecycle:

`pending_verification → verified → suspended | expired | revoked`

Assessment eligibility requires all of:
- Organisation active.
- Requesting member active and permitted.
- Asset verified and not suspended.
- Current authorisation unexpired and not revoked.
- Assessment scope contained within the authorised asset.
- Plan entitlement and quota available.
- Target destination passes network policy at connection time.

Any failed or unknown condition results in `blocked`, never best-effort execution.

For domain verification, prefer a random, single-use DNS TXT challenge or an equivalent robust domain-control method. Challenges must be high entropy, expire, be bound to the organisation and asset, and be invalidated after success or expiry. A verification token must not grant application login or broad infrastructure access.

## 7. Security event and audit requirements

Record append-only events for:
- Asset creation, verification challenge, verification success/failure, ownership recheck, suspension, and deletion.
- Authorisation creation, review, expiry, revocation, and evidence changes.
- Scope creation, approval, version changes, and job binding.
- Assessment requested, queued, started, paused, cancelled, completed, failed, and retried.
- Worker identity/version and policy decisions that block execution.
- Findings created, changed, dismissed, exported, or deleted.
- Report generation and download.
- Membership, role, invitation, API key, and privileged access changes.

Audit records should include actor/service identity, organisation, event type, target record IDs, timestamp, correlation ID, outcome, and minimal change metadata. Do not include secrets or raw sensitive payloads. Restrict mutation and retention changes.

## 8. Incident response

Maintain runbooks for:
1. Suspected unauthorised scan.
2. Worker or dependency compromise.
3. Cross-tenant data exposure.
4. Credential or signing-key leak.
5. Queue abuse or runaway assessment.
6. Report/evidence disclosure.
7. Data loss or failed restoration.

Immediate containment options must include disabling new assessment scheduling, pausing queues, revoking worker credentials, blocking egress, suspending affected assets/organisations, and preserving audit evidence. Customer and regulator notification obligations must be assessed against applicable law and contract; this document does not replace legal advice.

## 9. Verification and release gates

No live assessment launch until all gates pass:

- [ ] Threat model reviewed against the actual deployed topology.
- [ ] Domain authorisation lifecycle implemented and independently tested.
- [ ] Immutable scope snapshot and per-connection destination validation implemented.
- [ ] IPv4/IPv6 special-use and metadata destination deny tests pass.
- [ ] Redirect and DNS rebinding tests pass.
- [ ] Worker network isolation verified from the deployed environment.
- [ ] Worker has no production database/admin credentials.
- [ ] Queue forgery, replay, duplicate delivery, cancellation, and expiry tests pass.
- [ ] Cross-tenant RLS and API tests pass for every tenant-owned resource.
- [ ] Evidence redaction, private storage, and report access tests pass.
- [ ] Rate, concurrency, response-size, and timeout limits are enforced server-side.
- [ ] Abuse monitoring, kill switch, and incident runbooks are operational.
- [ ] Backup and restoration procedures are tested for data the service promises to retain.
- [ ] Legal, privacy, and customer authorisation terms are reviewed for launch markets.

## 10. Residual risk and ownership

Security risks remain after controls. Assign a named owner to each risk in the implementation tracker, record accepted residual risk, and revisit the model after architecture changes, new check families, authenticated scanning, new worker providers, or material incidents.

**Release principle:** when authority, target identity, or network destination cannot be established with confidence, SCAN does not connect.
