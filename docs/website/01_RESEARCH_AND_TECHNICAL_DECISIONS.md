# SUNTRAYA — Fresh Website Research & Technical Decisions

**Status:** Implementation baseline for the clean-slate rebuild  
**Date:** 14 December 2026  
**Scope:** Public company website only

## 1. Strategic foundation

The existing company strategy research remains the source for positioning and service scope. The new site is for an emerging software and data solutions company serving Kenya and international customers. It must sell two current service divisions:

- **Software development:** business websites, custom web applications, internal tools, APIs, integrations and workflow automation.
- **Data solutions:** data preparation, pipelines, analytics, reporting, dashboards, database design and appropriately scoped data-science prototypes.

Cybersecurity SaaS is a future product direction, not a current launch service. The site must not invent clients, testimonials, staff, certifications, awards, partnerships, office locations, quantified outcomes or commercial maturity.

The commercial goal is a qualified project enquiry. The site must explain relevance, deliverables, process, genuine work and the next step.

## 2. Experience and visual research

### 2.1 Chosen visual language

The approved direction is **immersive 3D futuristic glassmorphism**. It must be a coherent visual system, not dark-mode agency styling with a decorative cube.

- Deep navy / blue-black foundation.
- Brand orange as the primary action and identity accent.
- Electric cyan/blue as controlled lighting and depth cue.
- Large, high-contrast Manrope display typography; Inter for body copy and interface labels.
- Translucent glass, reflective bevels, layered depth, volumetric-looking light and deliberate spatial composition.
- Strong asymmetry and varied section compositions; not every block becomes a card.
- Real 3D geometry is part of the art direction, but the offer and content remain the first priority.
- The 3D visual must not obscure copy, controls, or reading order.

### 2.2 Experience principles

1. **Clarity before spectacle:** visitors understand the company and its two service areas without interacting with the 3D scene.
2. **One coherent visual world:** lighting, grid, typography, edge treatment, motion and colour are consistent across sections.
3. **Depth with restraint:** use a small number of strong 3D moments and crafted static compositions; avoid endless particles and generic neon.
4. **Useful interaction:** hover, pointer response and scroll reveals reinforce hierarchy, not delay access.
5. **Trust through specificity:** describe outputs, constraints and process; do not use fabricated proof.
6. **Mobile is designed, not compressed:** the hero composition and 3D scene change deliberately at small widths.
7. **Accessibility is part of the visual system:** contrast, readable type, focus, keyboard operation and reduced motion are non-negotiable.

### 2.3 Homepage content sequence

1. Navigation with clear service/work/about/insights/contact paths.
2. Hero: concise company proposition, software + data labels, primary project CTA, secondary work CTA and a real 3D focal object.
3. Company point of view: why useful technology and good data matter to everyday operations.
4. Two service divisions with tangible deliverables and separate visual treatments.
5. Engagement process: Discover → Define → Build → Validate → Handover.
6. Selected work: only genuine, permissioned or transparently labelled demonstration/personal/collaborative work.
7. Insights preview from real published articles only.
8. Direct enquiry CTA and a concise footer.

Do not add empty testimonials, invented metrics, fake logos, fabricated client names or placeholder portfolio cards.

## 3. Technical architecture research

### 3.1 Static-first site architecture

**Decision: Astro static output, with content-driven pages and a narrowly isolated Three.js hero scene.**

Rationale:
- Astro's default output is static and it renders content to HTML at build time.
- Astro's islands architecture leaves non-interactive page components as HTML/CSS and loads browser JavaScript only for explicitly interactive islands.
- Its content collections provide structured, type-checked Markdown content for insights and project entries.
- File-based routing produces real static HTML pages, avoiding client-side-only route rendering and improving crawlability.
- GitHub Pages can serve the generated static output. Configure the repository project base path explicitly and publish the `dist` artifact through the existing Actions deployment workflow.

This is a deliberate change from the previous React SPA architecture, not an attempt to carry over its components. The retained contact Worker remains the enquiry backend.

### 3.2 Why not a full React SPA

The public site is content-led and mostly static. It does not need a client-side application runtime for navigation or content. A full SPA would ship more browser JavaScript and would require extra handling for static-host route refreshes. Astro keeps ordinary pages server-rendered at build time and reserves JavaScript for the 3D scene and the small mobile navigation interaction.

### 3.3 Why Three.js directly

Use Three.js directly inside a lazily imported browser module rather than adding a React rendering layer solely for one scene. This avoids shipping another UI renderer and gives precise control over renderer lifecycle, drawing-buffer sizing, context loss and render-loop suspension.

The scene is decorative and non-essential. Semantic HTML supplies all important information and actions.

## 4. Performance and WebGL implementation rules

- Import Three.js dynamically only when the hero scene is eligible to load.
- Use `IntersectionObserver` to defer scene creation until the hero is near the viewport.
- Check `prefers-reduced-motion`, coarse pointer, viewport size and WebGL availability before starting animation.
- Reserve canvas dimensions in CSS to prevent layout shift.
- Cap pixel ratio (initial ceiling 1.5 desktop and 1.0 mobile; profile before tuning).
- Keep geometry, material count, draw calls and lights intentionally low.
- No heavy post-processing pipeline, real-time shadow maps, giant texture maps or large particle fields in the initial scene.
- Pause rendering when the hero is outside the viewport or the document is hidden.
- Use `renderer.setAnimationLoop` and cancel it when paused.
- Handle `webglcontextlost` and `webglcontextrestored`; show the designed fallback while unavailable.
- Dispose geometries, materials, textures and renderer resources on teardown.
- On mobile and reduced-motion settings, render a static composition or one non-animated frame.
- A failed dynamic import or WebGL initialisation must never break the hero copy or CTA.

Three.js documentation explicitly warns that high-DPI rendering can multiply GPU pixel work, recommends limiting drawing-buffer size for heavy scenes, documents `setAnimationLoop`, and requires disposal of GPU resources. These directly inform the implementation constraints.

## 5. Accessibility and motion

Target WCAG 2.2 AA:
- Keyboard access for all interactive controls; no keyboard traps.
- Visible focus indicators that are not obscured.
- Text contrast at least 4.5:1 for normal text and 3:1 for large text.
- Semantic landmarks, heading hierarchy, labels and descriptive link names.
- Navigation usable without hover.
- Motion responds to `prefers-reduced-motion: reduce`; in this mode, no auto-rotating scene, parallax, animated reveals or smooth-scroll requirement.
- Do not rely on colour or 3D visuals alone to convey information.
- Maintain usable layouts at 320px and at 200% text zoom.

WCAG 2.2 includes keyboard operability, pause/stop/hide requirements for qualifying motion, and focus visibility criteria. MDN explains that reduced-motion preferences are commonly used to remove or replace non-essential movement.

## 6. Hosting and URL strategy

Keep GitHub Pages for this launch. The existing deploy workflow already builds and uploads `dist`; update it only where Astro requires a different install/build setup or validation. Set Astro `base` to `/suntraya-technologies` for the current project-site URL. Ensure all internal links, assets, canonical URLs and sitemap entries use the configured base correctly.

Generate actual static pages for Home, About, Services, Work, Insights, Contact and Privacy. Do not depend on a JavaScript catch-all route or an SPA fallback. Add a static 404 page.

## 7. Contact integration

Keep the retained Cloudflare Worker contract unchanged:
- `POST /contact`
- JSON fields: `name`, optional `company`, `email`, `service` (`software`, `data`, `not-sure`), `timeline` (`flexible`, `two-weeks`, `one-month`, `one-three-months`, `three-plus-months`), `message`, and honeypot `website`.
- The Worker checks exact allowed origins, request size, content type, field lengths, email and enum values, then sends a plain-text notification through Resend.
- Frontend validation improves usability but is not a security boundary.
- Show accessible pending, success and failure states; never claim a message was sent until the API returns success.
- Do not add estimated budget because the current API does not accept it.

## 8. Quality and release gates

### Responsive review widths
320, 375, 768, 1024, 1280 and 1600 CSS pixels; include 200% text zoom.

### Performance targets
Core Web Vitals targets: LCP ≤ 2.5s, INP < 200ms, CLS < 0.1 at the 75th percentile when real field data exists. Before launch, use repeatable lab tests and record actual results. Do not claim field compliance based only on a build.

### Required checks
- Astro production build.
- Existing Worker test suite.
- Link and route checks for every generated page.
- Metadata, canonical, sitemap, robots and 404 checks.
- Keyboard-only review and reduced-motion review.
- WebGL unavailable/context-loss fallback review.
- Desktop and mobile rendered screenshots.
- Performance audit on a throttled connection and a mid-range mobile profile.
- Contact form happy path, validation errors, network failure and server error.

## 9. Source references

- Three.js responsive rendering and drawing-buffer sizing: https://threejs.org/manual/pages/responsive.html
- Three.js WebGLRenderer lifecycle, animation loop and disposal: https://threejs.org/docs/pages/WebGLRenderer
- React Three Fiber compatibility (considered, not selected): https://r3f.docs.pmnd.rs/getting-started/introduction
- Astro islands architecture: https://docs.astro.build/en/concepts/islands/
- Astro content collections: https://docs.astro.build/en/guides/content-collections/
- Astro Markdown content: https://docs.astro.build/en/guides/markdown-content/
- Astro static output and base configuration: https://docs.astro.build/en/reference/configuration-reference/
- Vite / GitHub Pages deployment base-path guidance: https://vite.dev/guide/static-deploy
- WCAG 2.2: https://www.w3.org/TR/WCAG22/
- MDN reduced-motion guidance: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/prefers-reduced-motion
- Core Web Vitals: https://web.dev/articles/defining-core-web-vitals-thresholds

## 10. Implementation acceptance statement

A passing build is necessary but insufficient. The replacement is accepted only when the actual browser-rendered site demonstrates the approved 3D glass visual direction, readable service messaging, truthful proof, functional enquiry path, responsive layouts, accessible operation, reduced-motion behaviour, and a reliable non-WebGL fallback.
