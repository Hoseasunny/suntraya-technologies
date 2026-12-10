---
title: "A practical website security checklist before launch"
description: "A grounded pre-launch checklist for reducing common website security risks, from HTTPS and access control to backups and form protection."
category: "Cybersecurity"
date: "2026-12-10"
readTime: "6 min read"
---

Launching a website is more than checking that every page loads. A public website is part of an organisation's attack surface, and small oversights can expose accounts, customer information or the site itself.

A security review does not need to begin with expensive tooling. Start with the basics, record what you check, and fix the issues that matter most.

## 1. Use HTTPS consistently

Confirm that the site uses a valid TLS certificate and redirects visitors from HTTP to HTTPS. Check that internal links, form actions and embedded resources do not fall back to insecure HTTP.

HTTPS protects data while it travels between a visitor and the website. It does not, by itself, make an application secure, so treat it as a baseline rather than a complete security solution.

## 2. Review who can access the site

List the people and services that can publish content, change DNS, manage hosting or access deployment credentials.

- Remove accounts that are no longer needed.
- Use multi-factor authentication where the platform supports it.
- Give each person only the permissions required for their work.
- Store deployment tokens in a secret manager or protected CI/CD settings, never in source code.

A forgotten administrator account can undermine otherwise careful security work.

## 3. Protect forms and user-submitted data

Contact and registration forms are common entry points for spam and malicious input. Validate data on the server, enforce sensible size limits, and avoid trusting browser-side validation alone.

Use rate limiting or other abuse controls appropriate to the service. Keep error messages useful without exposing internal details. Collect only the information needed for the stated purpose, and avoid asking visitors to submit passwords or sensitive records through ordinary contact forms.

## 4. Keep dependencies and platform settings maintained

Review dependencies for known vulnerabilities and update them deliberately. Remove packages and integrations that the site no longer uses.

Also review hosting settings: disable directory listings where unnecessary, prevent accidental exposure of environment files, and make sure preview or staging environments do not contain production data.

## 5. Plan for recovery

A backup is useful only if it can be restored. Know what is backed up, how often it is backed up, who can restore it and how long recovery is expected to take.

For a static website, keep the source repository and deployment configuration recoverable. For applications with databases or uploads, define a separate backup and restore process for those systems.

## 6. Check browser security controls

Where appropriate for the application, configure security headers such as Content-Security-Policy, X-Content-Type-Options, Referrer-Policy and frame-embedding restrictions. Test policies carefully because an overly strict policy can break legitimate scripts, fonts or embedded services.

Do not copy a header configuration blindly. Choose settings based on the resources and features the site actually uses.

## 7. Make the review repeatable

A useful launch review records:

- The assets and environments included in the review.
- The checks performed and the date they were completed.
- Findings, evidence and the person responsible for each fix.
- Any limitations or items that were not tested.
- The date for a follow-up review.

This makes security work actionable and helps prevent the same issues returning during later changes.

## A sensible next step

For a business website, begin with an inventory of the public domain, hosting platform, forms, third-party services and administrator accounts. Fix high-impact gaps first, then consider a scoped security assessment if the application handles customer accounts, payments or sensitive information.

Any hands-on security testing should be performed only with the system owner's explicit permission and a clearly agreed scope. A checklist is a starting point, not a certification or guarantee that a website is secure.
