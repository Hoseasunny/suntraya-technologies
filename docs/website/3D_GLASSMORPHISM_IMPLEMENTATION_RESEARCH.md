# SUNTRAYA 3D Glassmorphism — Technical Research & Implementation Plan

**Status:** Research complete; implementation decision proposed  
**Research date:** 14 December 2026  
**Repository:** `Hoseasunny/suntraya-technologies`  
**Scope:** Public company website visual experience only  
**Supersedes:** The editorial/Swiss-inspired visual direction in Section 3 of `WEBSITE_EXPERIENCE_AND_VISUAL_DESIGN_BLUEPRINT.md`. The company positioning, content rules, routes, service scope, accessibility requirements, contact flow and existing application architecture remain in force.

---

## 1. Executive recommendation

Rebuild the website's visual experience around **dark, immersive, 3D futuristic glassmorphism**. This is a material change to the visual system, not a small styling pass.

The recommended technical approach is:

- Keep the existing **React 18 + TypeScript + Vite + React Router** application.
- Add **Three.js + React Three Fiber (R3F)** for a small number of deliberate 3D scenes.
- Use **CSS glassmorphism** for most interface surfaces and panels.
- Use Three.js physically based materials selectively for hero objects that need real refraction, reflection and depth.
- Add **GSAP + ScrollTrigger** only for orchestrated page/scroll transitions where CSS or R3F alone is insufficient.
- Keep the existing content, service routes, contact integration, SEO, Markdown publishing and GitHub Pages deployment.
- Load 3D code lazily and provide a designed non-WebGL fallback.
- Treat performance, accessibility and responsive behaviour as part of the design—not as cleanup after the visual work.

The experience should feel like entering a crafted digital environment: layered midnight-navy space, translucent glass structures, controlled orange and electric-blue light, dimensional objects, connected data forms and precise interface details. It must still communicate a real software and data services company clearly.

### What this is not

- Not a full-screen 3D game or interactive product demo.
- Not a cyberpunk neon template.
- Not a page where every section is a floating glass card.
- Not a replacement of readable HTML with text embedded in WebGL.
- Not a reason to migrate the application to a different framework.
- Not permission to invent clients, outcomes, testimonials, staff or credentials.

---

## 2. Existing technical baseline and constraints

The repository currently uses:

| Area | Existing implementation | Decision |
|---|---|---|
| UI | React 18.3 | Keep |
| Language | TypeScript 5.6 | Keep |
| Build | Vite 6 | Keep |
| Routing | React Router 7 | Keep |
| Styling | Global CSS + page-specific CSS | Keep and extend |
| Icons | lucide-react | Keep for interface icons |
| Content | Markdown-powered pages | Keep |
| Hosting | GitHub Pages | Keep |
| Contact | Cloudflare Worker + Resend direction | Keep |
| Fonts | Manrope + Inter | Keep |
| Main brand colours | Navy, deep orange, bright orange, white | Keep; add electric blue/cyan only as a lighting accent |

The current homepage is in `src/HomePage.tsx` and `src/HomePage.css`. Global navigation, theme handling, routes and much of the existing page experience live in `src/App.tsx` and `src/styles.css`. The current homepage visual is mostly CSS/SVG and the current page system has both light and dark theme support.

The existing stack is sufficient. A React-to-Next.js migration, CMS migration, server migration or replacement of the contact API is not required to achieve this design.

### React Three Fiber compatibility decision

The project uses React 18. The R3F compatibility documentation states that **R3F v8 pairs with React 18**, while v9 pairs with React 19. Therefore, do not blindly install the newest R3F major. At implementation time, select the latest stable R3F v8 release and a compatible Drei release based on package peer dependencies. Do not adopt the v10 beta/alpha scheduler or a React 19-only package line without a separately justified React upgrade.

Source: https://r3f.docs.pmnd.rs/getting-started/introduction

---

## 3. Proposed visual identity

### 3.1 Art direction

**Design concept:** SUNTRAYA — a connected digital intelligence environment.

The design language should combine:

1. **Immersive space:** layered dark navy backgrounds, soft atmospheric light, subtle depth grids and distant points of light.
2. **Glass architecture:** floating translucent panels, faceted glass forms, clear and smoked glass, edge highlights and controlled reflections.
3. **Dimensional systems:** connected nodes, data paths, orbital structures, abstract compute forms and carefully composed 3D objects.
4. **Luminous accents:** warm orange for brand identity and focal points; electric blue/cyan for secondary technical light.
5. **Precision UI:** compact labels, small technical annotations, clear navigation, strong typography and restrained micro-interactions.

The 3D objects should be abstract but meaningful. They should suggest connected software, data movement, structure and transformation—not generic decorative planets.

### 3.2 Brand palette

| Token | Proposed value | Use |
|---|---|---|
| Midnight navy | `#07111F` | Main immersive background |
| Deep navy | `#14243D` | Structural surfaces and existing brand continuity |
| Glass blue | `#183653` | Tinted glass surfaces |
| Deep orange | `#B84A0E` | Primary brand accent and important actions |
| Bright orange | `#E87524` | Emissive focal points, active states and edge lighting |
| Electric blue | `#48B9FF` | Secondary light, data paths and technical highlights |
| Ice/cyan | `#A8E7FF` | Small specular highlights only |
| White | `#FFFFFF` | High-contrast text and selected glass reflections |

Electric blue and cyan are lighting accents, not replacements for the established orange/navy brand. Avoid making the whole site orange-blue neon.

### 3.3 Material language

Use several material families rather than one repeated glass style:

- **Clear glass:** low-opacity, high-transparency surfaces with bright edge highlights; reserve for focal 3D objects.
- **Smoked glass:** dark translucent panels with restrained blur; use for navigation, floating labels and selected content panels.
- **Frosted glass:** CSS backdrop blur over a visibly textured/coloured background; use for interface cards and overlays.
- **Metallic structure:** dark graphite/navy with controlled specular highlights for frames and connectors.
- **Emissive details:** small orange or cyan elements that identify active points, not large glowing surfaces.

Glass needs a background to refract or blur. A transparent card placed over a flat solid colour will look like a translucent rectangle, not convincing glass. Build depth behind the panel using light gradients, scene geometry, texture or layered shapes.

### 3.4 Typography and layout

Keep Manrope for display/headings and Inter for body/UI. Use large concise headlines, readable paragraph widths, clear hierarchy and sufficient spacing. Technical labels can be small, but core copy and navigation must remain readable. The 3D environment must frame the message rather than compete with it.

Default to the dark immersive theme. Retain the existing theme toggle; the light theme should be a coherent glass/bright environment rather than an unstyled inversion.

---

## 4. Technology choices and why

### 4.1 Three.js + React Three Fiber — recommended

Three.js provides the WebGL renderer, geometry, materials, cameras, lighting and post-processing. React Three Fiber is a React renderer for Three.js, so scenes can be expressed as React components and integrated with the existing component architecture.

Recommended packages to evaluate at implementation:

- `three`
- `@react-three/fiber` — stable v8 line for this React 18 application
- `@react-three/drei` — helpers and abstractions; select a release compatible with R3F v8
- `@react-three/postprocessing` only if a measured visual need justifies it; native Three.js post-processing is also available

Use R3F for scene structure and interaction, not for normal page content. Keep headings, paragraphs, navigation, links, buttons, forms and service descriptions as semantic HTML.

Official references:
- R3F introduction and React compatibility: https://r3f.docs.pmnd.rs/getting-started/introduction
- R3F Canvas, fallback, DPR and frame-loop options: https://r3f.docs.pmnd.rs/api/canvas
- Three.js WebGLRenderer: https://threejs.org/docs/pages/WebGLRenderer

### 4.2 CSS backdrop-filter — recommended for interface glass

CSS `backdrop-filter` blurs or adjusts pixels behind a translucent element. It is the correct base for most frosted-glass interface panels. MDN marks it Baseline 2024, while still noting that older devices/browser versions may not support it.

Use:
- A translucent background colour.
- A thin low-opacity border.
- A restrained backdrop blur.
- A subtle inner highlight.
- A soft shadow for separation from the background.

Always provide a fallback background/border for browsers without backdrop-filter. Do not place dozens of large, heavily blurred, full-screen layers on top of each other; blur can increase paint/compositing cost.

Reference: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/backdrop-filter

### 4.3 Three.js physical glass materials — use selectively

Three.js `MeshPhysicalMaterial` supports transmission for physically based transparent materials. It can create convincing glass, but transmission requires additional rendering work. The WebGLRenderer exposes `transmissionResolutionScale`; lowering it can significantly improve performance.

Recommendation:
- Use real transmission on one or a few hero focal objects only.
- Start with moderate transmission, thickness and roughness.
- Reduce transmission render resolution where acceptable.
- Use layered geometry, Fresnel-like edge treatment and CSS highlights for secondary objects.
- Do not use expensive physical transmission on every card, icon or small decorative element.

References:
- Three.js MeshPhysicalMaterial: https://threejs.org/docs/pages/MeshPhysicalMaterial.html
- Three.js WebGLRenderer transmission resolution: https://threejs.org/docs/pages/WebGLRenderer.html

### 4.4 GSAP + ScrollTrigger — optional, not foundational

GSAP ScrollTrigger is useful for sequenced entrances, scroll-linked movement, pinned storytelling and transitions between content sections. It should be introduced only where it produces a clear effect that CSS and R3F cannot handle cleanly.

Use `@gsap/react` and its `useGSAP` hook for scoped setup and automatic cleanup in React. Ensure timelines and ScrollTriggers are reverted when components unmount. Avoid scroll hijacking, long pinned sections and animations that delay access to content.

References:
- ScrollTrigger: https://gsap.com/docs/v3/Plugins/ScrollTrigger/
- GSAP React guidance: https://gsap.com/resources/React/

### 4.5 3D asset format

Prefer procedural Three.js geometry for the first hero scene so we can tune the composition directly in code and avoid shipping an unnecessary large model. If a custom authored object materially improves the result, create it in Blender and export it as GLB/glTF.

glTF is designed for efficient runtime delivery of 3D scenes and supports geometry, materials, textures, animation and extensions. Three.js GLTFLoader supports Draco geometry compression and KTX2 texture loading.

References:
- Khronos glTF overview: https://www.khronos.org/gltf/
- Three.js GLTFLoader: https://threejs.org/docs/pages/GLTFLoader.html

---

## 5. Proposed site experience

### 5.1 Global shell

- Dark immersive background with layered navy tones and subtle ambient lighting.
- Header/navigation as a restrained smoked-glass surface.
- Existing route structure and clear CTA preserved.
- Small active indicators and hover edge-light, not large glowing buttons.
- Search, menu, theme toggle and keyboard behaviours remain functional.
- Content pages use the same material and lighting system, but not every section needs to float.

### 5.2 Homepage hero — primary 3D scene

Build one distinctive scene with:
- A central faceted glass core or layered translucent geometric structure.
- Interconnected orbit paths or data filaments.
- A small number of floating nodes representing software and data.
- Orange light at the central focal point and blue/cyan light on secondary paths.
- A dark depth grid or atmospheric backdrop.
- Slow, subtle idle movement.
- Very small pointer parallax on desktop; no aggressive camera movement.
- A clear text/CTA column in semantic HTML, always readable over the scene.

The visual should communicate that software systems and data connect to create useful outcomes. Do not make the visitor decode an abstract artwork before understanding the company.

### 5.3 Services

Present Software Development and Data Solutions as two different glass environments:
- Software: dimensional application/window layers, structured panels, connected components and a clear build-system visual.
- Data: data streams, nodes, analytical surfaces and a dimensional chart/flow visual.

Each service section must still explain what the company delivers, the problems addressed and where to learn more. The visuals should not replace content.

### 5.4 Process and work

- Delivery process: a connected sequence of illuminated stages, with clear text labels.
- Work: use layered project preview frames, interface mockups and selective depth. Retain accurate personal/collaborative project labels.
- No fake client logos, client counts, testimonials or impact metrics.

### 5.5 Inner pages

Use a consistent visual shell:
- Deep navy page environment.
- Glass breadcrumb or section navigation where useful.
- Clear page title and body content in normal HTML.
- Selected glass panels for service details, process, related work and CTA.
- Article pages should prioritize reading comfort and not force glass effects behind long text.

---

## 6. Motion and interaction specification

### Global motion

- Ambient light slowly shifts in intensity/position.
- Small particles or nodes drift very subtly.
- Glass edges respond to hover with a restrained highlight.
- Content enters with short opacity/transform transitions.
- The hero object may rotate or float slowly; avoid continuous rapid spinning.
- Scroll-linked movement should be subtle and never determine whether content is visible.

### Interaction

- Desktop pointer movement may produce a small parallax response on the hero group.
- Hovering a service panel can lift it slightly and reveal a light edge.
- Click/tap actions remain normal HTML interactions with obvious focus and pressed states.
- Touch devices must not depend on hover.
- No forced cursor replacement, scroll hijacking, auto-rotating carousels or motion that obscures text.

### Animation implementation rules

web.dev recommends animating `transform` and `opacity` where possible because these can remain on the compositing stage. Avoid animating layout-affecting properties such as width, height, top/left or expensive blur values every frame. Use `will-change` sparingly.

References:
- https://web.dev/articles/animations-guide
- https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Performance/CSS

---

## 7. Performance and resilience strategy

3D can become expensive quickly, particularly on mobile GPUs. The implementation must be progressive and adaptive.

### 7.1 Loading strategy

- Dynamically import the 3D hero component so its code is not part of the initial route bundle.
- Render the HTML hero copy and a static visual fallback immediately.
- Mount the WebGL Canvas only when the hero is near/inside the viewport and the device can support it.
- Show a designed fallback if WebGL is unavailable or context creation fails.
- Do not create a separate WebGL Canvas for every service card.
- Avoid loading 3D assets before they are needed.

### 7.2 Rendering strategy

- Use a single primary Canvas on the homepage.
- Use `dpr` as a bounded range rather than rendering at unrestricted device pixel ratio; start testing around `[1, 1.5]` and adjust based on measurements.
- Use `frameloop="demand"` for scenes that can rest and invalidate on interaction/state changes.
- If subtle idle motion is required, use a controlled continuous loop only while the hero is visible and the page is active; pause when offscreen or when the tab is hidden.
- Reduce particle count, shadows, transmission resolution and post-processing on mobile or when frame performance drops.
- Prefer simple geometry and reuse shared materials/geometries.
- Instance repeated objects rather than creating many individual meshes.
- Dispose of unused textures, geometries and materials when their owning scene is removed.

R3F documents on-demand rendering, instancing and adaptive performance:
- https://r3f.docs.pmnd.rs/advanced/scaling-performance
- https://r3f.docs.pmnd.rs/api/canvas

Three.js responsive rendering guidance explains canvas sizing and why unrestricted high-DPI rendering can multiply GPU work:
- https://threejs.org/manual/pages/responsive.html

### 7.3 Context loss and fallback

WebGL context loss can occur because of GPU/resource pressure or driver problems. Handle context loss gracefully and retain a usable HTML/CSS experience if the canvas cannot render. Test the fallback deliberately rather than assuming WebGL always exists.

References:
- https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/webglcontextlost_event
- https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices

### 7.4 Performance targets

Existing project targets remain:
- LCP: 2.5 seconds or less.
- INP: under 200 ms.
- CLS: under 0.1.

Additional project acceptance targets for the 3D experience:
- Text and primary CTA render without waiting for WebGL.
- No layout shift when the Canvas loads or fails.
- 3D scene is lazy-loaded and does not block navigation or contact functionality.
- Aim for stable 50–60 FPS on a representative modern desktop and at least 30 FPS on the agreed mid-range mobile test device; simplify effects if this cannot be sustained.
- No persistent rendering loop when the scene is offscreen, the tab is hidden or reduced motion is enabled.
- Measure actual bundle impact, scene load time, GPU frame performance and mobile battery/thermal behaviour before release.

These FPS values are project targets, not universal browser guarantees.

---

## 8. Accessibility and responsive requirements

### Accessibility

- All important text and controls remain in semantic HTML.
- Maintain WCAG 2.2 AA contrast for body text, navigation, labels and interactive controls.
- Never put essential copy only inside a Canvas or 3D texture.
- Provide meaningful accessible names for decorative/interactive scene wrappers; mark purely decorative Canvas content as hidden from assistive technology.
- Maintain keyboard access, visible focus, skip navigation, form labels and existing menu/search behaviour.
- Respect `prefers-reduced-motion`: stop or greatly reduce non-essential 3D motion, pointer parallax, scroll animation and ambient movement. Use a static composition where appropriate.
- Do not use flashing effects or rapid high-contrast transitions.

References:
- WCAG 2.2: https://www.w3.org/TR/WCAG/
- MDN prefers-reduced-motion: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/prefers-reduced-motion
- MDN accessibility media queries: https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Media_queries/Using_for_accessibility

### Responsive behaviour

Support the existing 320–1600px range:
- **320–430px:** simplified hero composition, fewer/no particles, reduced scene detail, text-first layout, no horizontal overflow.
- **431–767px:** compact glass elements and reduced camera framing.
- **768–1023px:** balanced tablet layout; scene must not obscure copy.
- **1024–1439px:** full desktop composition.
- **1440–1600px:** controlled maximum content width; avoid stretching text and oversized objects.

Do not merely scale the desktop 3D scene down. Recompose camera, object placement and information hierarchy for mobile.

---

## 9. Implementation sequence

Do not redesign all pages in one unreviewed jump. Build in coherent stages and review the actual browser experience.

### Phase 0 — technical preparation

1. Inspect the existing global theme, navigation, route and CSS architecture.
2. Check current package peer dependencies and install a React 18-compatible R3F/Drei combination.
3. Add lazy-loaded 3D scene boundary, WebGL fallback and reduced-motion detection.
4. Confirm the current production build and Worker tests pass before visual changes.

### Phase 1 — visual proof of concept

Build only the homepage hero:
1. Establish the dark navy environment, light sources and depth.
2. Create the central glass structure and connected software/data elements.
3. Add the HTML copy, CTA and glass header.
4. Add desktop pointer parallax and restrained idle motion.
5. Add mobile composition and static fallback.
6. Validate on desktop and mobile before expanding the system.

**Review gate:** the hero must clearly demonstrate the agreed 3D glassmorphism direction before the same language is applied to every page.

### Phase 2 — reusable glass design system

Create reusable tokens/components for:
- Glass surface variants.
- Edge highlights and focus states.
- Background atmosphere.
- Buttons and navigation.
- Section containers and typography.
- Reduced-motion and fallback modes.

Avoid a universal glass-card component that gets used everywhere without visual judgement.

### Phase 3 — homepage sections

Rework services, process, work and CTA with selective 3D/CSS visuals. Keep content, service descriptions and project labels accurate.

### Phase 4 — inner pages

Apply the same design system to About, Services, Work, Insights and Contact. Preserve route behaviour, search, theme toggle, forms, SEO metadata and content publishing.

### Phase 5 — quality and release

Run production build, Worker tests, dependency audit, keyboard/contrast/reduced-motion review, responsive checks, Lighthouse and performance profiling. Verify contact delivery separately; the visual redesign does not make the contact service production-ready.

---

## 10. Acceptance checklist

### Visual direction
- [ ] Clearly reads as 3D futuristic glassmorphism at first view.
- [ ] Dark immersive environment with dimensional lighting and layered depth.
- [ ] Real 3D geometry/materials in the hero, not only flat SVG/CSS shapes.
- [ ] Frosted glass is visible because it sits over a textured/luminous environment.
- [ ] Orange remains the primary brand accent; blue/cyan are supporting light accents.
- [ ] Glass, lighting and animation are varied and purposeful rather than repetitive.
- [ ] The site does not resemble a generic dashboard or cyberpunk game UI.

### Content and functionality
- [ ] Software Development and Data Solutions remain the current service pillars.
- [ ] No invented clients, testimonials, credentials or outcomes.
- [ ] All routes, navigation, search, theme toggle and contact form remain functional.
- [ ] Existing SEO, sitemap, structured data and Markdown publishing remain intact.

### Accessibility
- [ ] Essential content is available without WebGL.
- [ ] Keyboard navigation and focus states work.
- [ ] Text contrast meets WCAG 2.2 AA.
- [ ] Reduced-motion users receive a static/reduced scene.
- [ ] Mobile interactions do not depend on hover.

### Performance
- [ ] 3D scene is lazy-loaded.
- [ ] Canvas failure has a deliberate fallback.
- [ ] DPR and effects are capped/adaptive.
- [ ] Rendering pauses when offscreen or when the page is hidden.
- [ ] Core Web Vitals targets are retained and measured.
- [ ] No persistent GPU loop when the scene is idle and motion is not required.

---

## 11. Risks and decisions to avoid

| Risk | Mitigation |
|---|---|
| 3D bundle delays first paint | Dynamic import and HTML-first hero |
| Glass blur becomes expensive | Limit large blur regions; use translucent fallback |
| Physical glass slows mobile GPUs | Restrict transmission to focal objects; reduce transmission resolution |
| Scene competes with company message | Keep copy/CTA in HTML with contrast-safe placement |
| Motion causes discomfort | Honour reduced-motion and provide static composition |
| Mobile composition feels cramped | Use a separate simplified camera/layout |
| WebGL unavailable/context lost | CSS/SVG fallback and graceful error boundary |
| Visual system becomes repetitive | Use glass as a material, not as the only layout component |
| Dependency incompatibility | Keep R3F major aligned with React 18; verify peer dependencies before install |
| Overbuilding the 3D scene | Prove the hero first; expand only after visual review |

---

## 12. Research sources

The following primary technical sources informed the recommendation:

1. React Three Fiber introduction and React-version compatibility — https://r3f.docs.pmnd.rs/getting-started/introduction
2. React Three Fiber Canvas, DPR, frameloop and fallback — https://r3f.docs.pmnd.rs/api/canvas
3. React Three Fiber performance scaling, instancing and on-demand rendering — https://r3f.docs.pmnd.rs/advanced/scaling-performance
4. Three.js WebGLRenderer and transmission resolution — https://threejs.org/docs/pages/WebGLRenderer
5. Three.js MeshPhysicalMaterial — https://threejs.org/docs/pages/MeshPhysicalMaterial
6. Three.js post-processing — https://threejs.org/manual/pages/post-processing.html
7. Three.js responsive rendering and high-DPI guidance — https://threejs.org/manual/pages/responsive.html
8. MDN backdrop-filter — https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/backdrop-filter
9. web.dev high-performance animations — https://web.dev/articles/animations-guide
10. MDN CSS performance — https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Performance/CSS
11. GSAP ScrollTrigger — https://gsap.com/docs/v3/Plugins/ScrollTrigger/
12. GSAP React integration — https://gsap.com/resources/React/
13. Khronos glTF delivery format — https://www.khronos.org/gltf/
14. Three.js GLTFLoader — https://threejs.org/docs/pages/GLTFLoader.html
15. MDN WebGL best practices — https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices
16. MDN WebGL context-lost event — https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/webglcontextlost_event
17. W3C WCAG 2.2 — https://www.w3.org/TR/WCAG/
18. MDN prefers-reduced-motion — https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/prefers-reduced-motion

---

## 13. Final implementation decision

Proceed with **React 18 + TypeScript + Vite + Three.js + React Three Fiber v8 + compatible Drei**, CSS backdrop-filter glass surfaces, selective physical glass materials, and optional GSAP ScrollTrigger.

Start with a single bespoke homepage hero scene and its fallback. Do not expand the 3D layer across the entire site until the hero proves the visual direction, responsive behaviour and performance on real devices.

The existing business strategy and application architecture remain valid. The previous editorial visual direction is superseded by this document.
