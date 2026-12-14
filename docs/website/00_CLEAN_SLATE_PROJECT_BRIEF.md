# SUNTRAYA TECHNOLOGIES — Clean-Slate Website Project Brief

**Status:** New project baseline; implementation has not started  
**Created:** 14 December 2026  
**Branch:** `rebuild/suntraya-clean-slate`

## 1. Reset decision

The previous public website frontend has been removed from this branch. The replacement is a new project, not a restyle, patch, or continuation of the old homepage.

The previous frontend source, route implementation, styles, build configuration, static assets, old page content, old README, and superseded visual/implementation documents were deleted in a dedicated reset commit. The contact API and its tests, company strategy research, and future-platform architecture documents were retained because they are separate assets and remain useful.

The production `main` branch and deployed GitHub Pages website have not been changed. The reset exists only on this isolated branch until the replacement is reviewed and approved.

## 2. Company and launch scope

SUNTRAYA TECHNOLOGIES is an emerging software and data solutions company serving Kenya and international customers.

The launch website has two commercial service divisions:

1. **Software Development** — business websites, custom web applications, internal business tools, APIs, integrations and workflow automation.
2. **Data Solutions** — data preparation, pipelines, analytics, reporting, dashboards, database design and appropriately scoped data-science prototypes.

The launch website is a company presentation and customer-enquiry platform. It is not a SaaS portal and must not present future cybersecurity SaaS products as currently available services.

The site must not invent clients, testimonials, company size, staff, offices, certifications, awards, partnerships, delivery outcomes, revenue figures or contact details. Personal, collaborative, open-source and demonstration work must be labelled accurately.

## 3. Visual and experience direction

**Chosen direction: immersive 3D futuristic glassmorphism.**

The design must be unmistakably dimensional and technically expressive—not a conventional agency template with dark colours and a few translucent cards.

### Visual principles

- Deep navy / blue-black environment with intentional depth and lighting.
- SUNTRAYA orange remains the brand accent; electric blue/cyan is a secondary illumination colour, not a replacement brand identity.
- A real 3D visual centrepiece with meaningful geometry, materials, lighting and spatial composition.
- Frosted/translucent glass surfaces with reflective edges, internal light, depth and restrained blur.
- Strong, legible typography and clear commercial messaging.
- Distinct compositions across sections; do not turn every section into the same glass card.
- Software and data services should have their own visual metaphors and compositions.
- Work examples should be shown as convincing project artefacts, not fabricated client case studies.
- Motion should be purposeful, restrained and responsive to the user's capabilities and preferences.

### What this must not become

- A generic SaaS landing page.
- A cyberpunk dashboard or neon-heavy template.
- A flat editorial website with a decorative 3D object added to the hero.
- A CSS cube described as a real 3D experience.
- A full-screen WebGL experiment that hides the company's offer or makes the site slow.
- A page full of tiny text, weak contrast, repetitive cards or excessive empty space.

## 4. Experience requirements

The site must make these answers obvious:

1. What does SUNTRAYA build?
2. Which business problems can its software and data services address?
3. What does a customer receive?
4. How does a project move from discovery to delivery?
5. What genuine work can a visitor inspect?
6. How can a prospect start a conversation?

Primary conversion: a qualified project enquiry.

The content architecture should include Home, About, Services, Work, Insights and Contact, with focused service pages only where there is enough substance to explain the capability and deliverables.

The first viewport must communicate the company, its two service divisions and a clear project CTA without waiting for the 3D scene to load.

## 5. Technical baseline and boundaries

The existing contact API is retained in `worker/`. Its tests and Cloudflare configuration are not part of the visual reset. Preserve the API contract unless a demonstrated requirement justifies a separately reviewed change.

The new frontend architecture is not yet selected. It must be chosen deliberately after reviewing hosting constraints, accessibility, SEO, content authoring, route behaviour, build output and maintainability. Do not inherit a framework or component structure merely because the previous site used it.

GitHub Pages remains the current production host unless a researched, justified change is proposed and approved. Do not move hosting as an incidental part of the visual rebuild.

## 6. Real 3D requirements

The visual centrepiece must use an actual browser 3D rendering approach (for example Three.js/WebGL), not only CSS transforms. The 3D scene must remain a supporting visual, while all essential copy, navigation, forms and actions remain semantic DOM content.

Requirements:
- Lazy-load the 3D runtime and keep the main message and CTA available immediately.
- Reserve layout dimensions to avoid layout shift.
- Cap drawing-buffer resolution and adapt to viewport/device capability.
- Avoid expensive full-scene post-processing and unbounded particle systems without profiling evidence.
- Provide a designed static fallback when WebGL is unavailable, fails or is not appropriate.
- Respect `prefers-reduced-motion`; reduced-motion mode must not run continuous rotation, parallax or camera drift.
- Handle WebGL context loss and clean up rendering resources.
- On mobile, simplify the scene or use the static artwork rather than forcing a desktop scene into a narrow viewport.
- Do not use large animated blur layers over the WebGL canvas.

## 7. Quality gates

No implementation is accepted based on a successful build alone.

### Visual
- The result must visibly meet the 3D futuristic glassmorphism brief.
- Desktop and mobile must be inspected as rendered pages.
- The hero must have real spatial depth and a distinctive focal object.
- Typography, service hierarchy, project proof and CTA must remain clear.

### Accessibility
- WCAG 2.2 AA is the target.
- Normal text contrast at least 4.5:1; large text at least 3:1.
- Keyboard-operable navigation and controls with visible focus.
- 3D artwork is decorative to assistive technology unless an equivalent text description is provided.
- Reduced-motion behaviour is verified, not merely declared in CSS.

### Responsive
Test at 320, 375, 768, 1024, 1280 and 1600 CSS pixels, including 200% text zoom.

### Performance
Measure the actual build and rendered page. Target Core Web Vitals: LCP ≤ 2.5s, INP < 200ms, CLS < 0.1. These are targets, not claims until measured. Test a mid-range mobile device, WebGL fallback and a throttled connection.

### Functional
- All navigation and route refreshes work.
- Contact flow retains the existing Worker API contract.
- No dead links, fabricated content or placeholder controls.
- SEO metadata, sitemap, robots and 404 handling are correct for the eventual hosting path.
- Existing Worker tests continue to pass.

## 8. Research references

- [Three.js — Responsive design and drawing-buffer sizing](https://threejs.org/manual/pages/responsive.html)
- [Three.js — WebGLRenderer documentation](https://threejs.org/docs/pages/WebGLRenderer.html)
- [MDN — WebGL best practices](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices)
- [W3C — WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [W3C — prefers-reduced-motion technique](https://www.w3.org/WAI/WCAG22/Techniques/css/C39)
- [Google — Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals)
- [Web.dev — Code splitting JavaScript](https://web.dev/learn/performance/code-split-javascript)
- [MDN — WebGL context loss](https://developer.mozilla.org/en-US/docs/Web/API/WebGLRenderingContext/isContextLost)

The sources inform the constraints; they do not replace measurement on the finished website.

## 9. Delivery sequence

1. Complete the clean-slate product, visual and technical research.
2. Produce a new information architecture, page content plan, visual system and architecture specification as new documents.
3. Validate the proposed visual direction with a high-fidelity homepage concept before implementing the full site.
4. Build the new frontend in new files on this branch.
5. Add real 3D, static fallback, responsive behaviour and accessible interactions.
6. Reconnect the retained contact API and content workflow.
7. Run automated checks and inspect actual browser renders across desktop and mobile.
8. Present the complete working preview for review.
9. Merge and deploy only after explicit user approval.

**No production merge or deployment is authorised by this brief.**
