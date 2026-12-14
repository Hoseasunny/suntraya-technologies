# SUNTRAYA TECHNOLOGIES — Public Website

The public website is being rebuilt from a clean slate.

## Stack
- Astro static output and file-based routes.
- Three.js for the isolated, lazy-loaded hero scene.
- Markdown-ready static content architecture.
- Cloudflare Worker for project enquiries.

## Requirements
- Node.js 22.23.4 or later.
- npm.

## Local development
```powershell
npm install
npm run dev
```

## Production build
```powershell
npm run build
npm run preview
```

The project-site base path is configured as `/suntraya-technologies/` for GitHub Pages. The contact form reads the public `PUBLIC_API_BASE_URL` build variable and posts to its `/contact` endpoint. In GitHub Actions this is populated from the existing `VITE_API_BASE_URL` repository variable.

## Worker tests
```powershell
npm run test:worker
```

## Project documents
- `docs/website/00_CLEAN_SLATE_PROJECT_BRIEF.md`
- `docs/website/01_RESEARCH_AND_TECHNICAL_DECISIONS.md`
- `docs/website/02_INFORMATION_ARCHITECTURE_AND_CONTENT.md`
- `docs/website/03_DESIGN_SYSTEM_AND_PAGE_BLUEPRINT.md`

The existing Worker implementation and tests are retained. Do not change production hosting or merge the rebuild before rendered desktop/mobile review and explicit approval.
