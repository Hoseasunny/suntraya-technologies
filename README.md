# SUNTRAYA TECHNOLOGIES

**Building Intelligence. Creating Possibilities.**

The public website for SUNTRAYA TECHNOLOGIES, an emerging software and data solutions company.

## Current website scope

The website presents two primary service divisions:

- **Software development:** business websites, custom web applications, business software, APIs, integrations, workflow automation and carefully scoped MVP work.
- **Data solutions:** data preparation, analytics, reporting, business intelligence dashboards, data pipelines, database design and data-science prototypes.

Focused service pages cover [web development](https://hoseasunny.github.io/suntraya-technologies/services/web-development) and [data analytics](https://hoseasunny.github.io/suntraya-technologies/services/data-analytics).

Cybersecurity products and other SUNTRAYA-owned SaaS products are future business directions. They are not part of the current website launch or presented as current public service divisions.

All engagements are scoped against actual delivery capacity, agreed deliverables and timelines. Demonstration work is labelled honestly; no client outcomes or credentials are invented.

## Stack

- React 18 + TypeScript + Vite
- React Router for client-side navigation
- Markdown-powered Insights content in `content/insights/`
- GitHub Pages for static hosting
- Cloudflare Workers + Resend for the project enquiry API
- Manrope headings and Inter body typography

## Local development

```bash
npm install
npm run dev
npm run build
npm run preview
npm run test:worker
```

## Website deployment

GitHub Pages serves the site at:

https://hoseasunny.github.io/suntraya-technologies/

The Pages workflow builds the Vite application and deploys `dist/`. Published Insights articles are Markdown files in `content/insights/` with frontmatter. See [content/README.md](content/README.md) for the publishing format.

The frontend reads `VITE_API_BASE_URL` at build time. Set this as a GitHub Actions repository variable to the deployed Worker URL (for example, `https://suntraya-site-api.<account>.workers.dev`). If it is not configured, the enquiry form clearly reports that the service is unavailable.

## Project enquiry API

The Worker is in `worker/`. A manual GitHub Actions deployment workflow is available under Actions → Deploy SUNTRAYA contact API.

Configure these GitHub Actions secrets before deployment:

- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`
- `RESEND_API_KEY`
- `CONTACT_FROM`
- `CONTACT_TO`

The workflow deploys the Worker and configures the Resend secrets. Alternatively, deploy manually with Cloudflare Wrangler:

```bash
cd worker
npm install -g wrangler
wrangler deploy
wrangler secret put RESEND_API_KEY
wrangler secret put CONTACT_TO
wrangler secret put CONTACT_FROM
```

Set `ALLOWED_ORIGINS` in `worker/wrangler.toml` to the exact deployed website origin(s), comma-separated. The Resend sender domain must be verified before email delivery works. Keep API keys in Worker secrets; never place them in frontend code or Git. After the Worker deploys, set the GitHub Actions repository variable `VITE_API_BASE_URL` to its `workers.dev` URL and rerun the Pages workflow so the frontend connects to the API.

The contact form is not production-ready until the Worker is deployed, all secrets are configured, a monitored recipient is confirmed, and a controlled test enquiry is received successfully.

## Security and privacy notes

- The API accepts only POST JSON from explicitly allowed origins.
- Contact fields are length- and format-validated; request bodies are capped at 12 KB, and a hidden honeypot catches basic bot submissions.
- Provider network failures are handled with a controlled delivery error rather than an unhandled Worker exception.
- API responses disable caching and avoid reflecting submitted personal data.
- Do not add analytics until a privacy notice, retention policy and consent approach are ready.
- Review the published privacy notice and verify the email sender/domain configuration before promoting the form.
- CORS is not authentication or a complete anti-abuse system. Add Cloudflare rate limiting or Turnstile before promoting public forms at scale.

## Content and claims

SUNTRAYA is described as an emerging company. No clients, offices, certifications, awards, staff numbers or active vacancies are claimed. Personal projects and collaborative contributions are labelled accurately.

The SVG mark is a provisional interpretation of the S/sunrise concept. Replace it with the final, rights-cleared master artwork when available.

## Architecture

The broader proposed platform architecture is documented in [docs/architecture/PLATFORM_ARCHITECTURE.md](docs/architecture/PLATFORM_ARCHITECTURE.md). It covers future company capabilities, shared SaaS foundations, hosting decisions, data and security boundaries, and phased delivery. Treat it as a proposed baseline, not a requirement to build SaaS during the website phase.

The proposed data entities, relationships, tenant-isolation rules, RLS policy matrix, API conventions, and acceptance tests are in [docs/architecture/DATA_MODEL_AND_ACCESS_CONTROL.md](docs/architecture/DATA_MODEL_AND_ACCESS_CONTROL.md).

The future product scope and MVP requirements are in [docs/architecture/PRODUCT_REQUIREMENTS_AND_MVP.md](docs/architecture/PRODUCT_REQUIREMENTS_AND_MVP.md).
