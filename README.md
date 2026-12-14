# SUNTRAYA TECHNOLOGIES

**Building Intelligence. Creating Possibilities.**

The public website for SUNTRAYA TECHNOLOGIES, an emerging technology company offering software development, data solutions and cybersecurity services.

## Stack

- React 18 + TypeScript + Vite
- React Router for multi-page navigation
- Markdown-powered editorial content loaded at build time from `content/insights/`
- GitHub Pages for static hosting
- Cloudflare Workers + Resend for contact and newsletter API
- Manrope headings and Inter body typography

## Service areas

The public website presents two primary service divisions with dedicated pages:

- **Software development:** business websites, custom web applications, SaaS MVPs, APIs, integrations and workflow automation.
- **Data solutions:** data preparation, analytics dashboards, business intelligence, data pipelines, reporting and data science prototypes.
Cybersecurity products and related capabilities remain a future business direction and are not presented as a current primary website service.

Each project is scoped against current delivery capacity, agreed deliverables and timeline. Future SaaS planning is documented separately and is not part of the current website launch.

## Local development

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Deployment

GitHub Pages serves the static site at `https://hoseasunny.github.io/suntraya-technologies/`. The Pages workflow builds the Vite application and deploys `dist/`.

Published Insights articles are maintained as Markdown files in `content/insights/` with frontmatter. They are rendered into searchable article pages at build time. See [content/README.md](content/README.md) for the publishing format.

The frontend reads `VITE_API_BASE_URL` at build time. Set this as a GitHub Actions repository variable to the deployed Worker URL (for example, `https://suntraya-site-api.<account>.workers.dev`). Until this variable and the Worker secrets are configured, contact and newsletter forms clearly report that the service is not connected.

## Serverless API

The Worker is in `worker/`. A manual GitHub Actions deployment workflow is available under Actions → Deploy SUNTRAYA contact API. Before running it, configure these repository Actions secrets: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, `RESEND_API_KEY`, `CONTACT_FROM`, `CONTACT_TO`, and `NEWSLETTER_AUDIENCE_ID`. The workflow deploys the Worker and configures the Resend secrets. Alternatively, deploy it manually with Cloudflare Wrangler:

```bash
cd worker
npm install -g wrangler
wrangler deploy
wrangler secret put RESEND_API_KEY
wrangler secret put CONTACT_TO
wrangler secret put CONTACT_FROM
wrangler secret put NEWSLETTER_AUDIENCE_ID
```

Set `ALLOWED_ORIGINS` in `worker/wrangler.toml` to the exact deployed website origin(s), comma-separated. The Resend sender domain must be verified before email delivery works. Create a Resend audience and use its ID for newsletter contacts. Keep API keys in Worker secrets; never place them in frontend code or Git. After the Worker deploys, set the GitHub Actions repository variable `VITE_API_BASE_URL` to its `workers.dev` URL and rerun the Pages workflow so the frontend connects to the API. The forms are not operational until this variable and all Worker secrets are configured.

## Security and privacy notes

- API accepts only POST JSON from explicitly allowed origins.
- Contact fields are length- and format-validated; a hidden honeypot catches basic bot submissions.
- API responses disable caching and avoid reflecting submitted personal data.
- Do not add analytics until a privacy notice, retention policy and consent approach are ready.
- Review the published privacy notice and verify the email sender/domain configuration before promoting the forms.
- CORS is not authentication or a complete anti-abuse system. Add Cloudflare rate limiting/Turnstile before promoting public forms at scale.

## Content and claims

SUNTRAYA is described as an emerging company. Service disciplines are areas of focus and exploration, not claims of an existing commercial delivery record. No clients, offices, certifications, products, awards or active vacancies are claimed.

The SVG mark is a provisional interpretation of the S/sunrise concept. Replace it with the final, rights-cleared master artwork when available.

## Architecture

The broader proposed platform architecture baseline is documented in [docs/architecture/PLATFORM_ARCHITECTURE.md](docs/architecture/PLATFORM_ARCHITECTURE.md). It covers the company's software development, data solutions, and cybersecurity pillars; the shared SaaS foundation; hosting decisions; data and security boundaries; and phased delivery. Treat it as a proposed baseline and update it through reviewed documentation changes as implementation decisions are validated.
The proposed database entities, relationships, tenant-isolation rules, RLS policy matrix, API conventions, and acceptance tests are specified in [docs/architecture/DATA_MODEL_AND_ACCESS_CONTROL.md](docs/architecture/DATA_MODEL_AND_ACCESS_CONTROL.md).
The product scope, initial service workflows, CENTRAL and SCAN MVP requirements, exclusions, acceptance criteria, and release gates are in [docs/architecture/PRODUCT_REQUIREMENTS_AND_MVP.md](docs/architecture/PRODUCT_REQUIREMENTS_AND_MVP.md).
