# SUNTRAYA Website: 3D Futuristic Glassmorphism Research & Technical Direction

**Research date:** 14 December 2026  
**Status:** Research recommendation — implementation requires visual review  
**Applies to:** Public SUNTRAYA company website  
**Related documents:** [Website research and strategy](./WEBSITE_RESEARCH_AND_STRATEGY.md), [Experience and visual design blueprint](./WEBSITE_EXPERIENCE_AND_VISUAL_DESIGN_BLUEPRINT.md), [Implementation status](./WEBSITE_IMPLEMENTATION_STATUS.md)

---

## 1. Executive recommendation

Adopt a **3D futuristic glassmorphism** direction: a dark, immersive navy environment; a distinctive dimensional hero scene; translucent glass materials with controlled reflections and edge lighting; restrained electric-blue and orange light; and subtle interaction tied to pointer movement or scroll.

This is a visual-system change, not a reason to rebuild the website's information architecture or replace its application stack.

The recommended implementation is a **hybrid rendering system**:

1. Use one real-time 3D scene as the visual centrepiece of the home hero.
2. Use CSS for the majority of glass panels, navigation, service surfaces, buttons, and content layouts.
3. Use SVG/CSS for diagrams, fine technical lines, and lightweight ambient details.
4. Keep all essential copy, links, service information, navigation and forms as normal semantic HTML.
5. Provide a visually coherent static fallback when WebGL is unavailable, constrained, or disabled by the user.

The 3D scene should communicate connected software systems and useful data—not become a generic spinning planet, random particle cloud, or decorative dashboard.

## 2. What the research indicates

### 2.1 A restrained 3D focal point is preferable to a 3D-heavy page

Three.js uses WebGL 2 for its WebGL renderer. Real-time 3D is therefore dependent on browser graphics support and available GPU resources. The Three.js responsive-design guidance warns that high device-pixel ratios can multiply rendering work dramatically, especially on high-density mobile screens. MDN's WebGL best-practices guidance recommends batching draw calls and considering a smaller drawing buffer when performance is constrained.

**Design implication:** concentrate 3D in one carefully composed hero scene. Do not create multiple independent full-screen canvases or make every service card a 3D object. Use CSS perspective and transforms for smaller dimensional details.

### 2.2 React Three Fiber is an option, not an automatic requirement

React Three Fiber provides a React renderer for Three.js. Its performance guidance recommends reusing assets, limiting draw calls, using instancing for repeated geometry, and using demand rendering where a scene does not need continuous updates.

For SUNTRAYA, the scene is a relatively small branded composition rather than a large interactive 3D application. The implementation should first evaluate a small, isolated Three.js scene loaded on demand. React Three Fiber should be selected only if its declarative component model materially simplifies the scene or future interaction. Avoid adding both a 3D framework and helper libraries without a demonstrated need.

### 2.3 Glassmorphism needs restraint and a solid fallback

The CSS `backdrop-filter` property blurs or otherwise filters pixels behind a partially transparent element. It is now broadly available in modern browsers, but MDN notes that older devices or browsers may not support it. Applying backdrop blur over a WebGL canvas can also expose browser/GPU compositing performance issues; Chromium has documented a reproducible performance issue involving backdrop filters and WebGL on some devices.

**Design implication:**
- Use translucent fills, subtle gradients, fine borders and highlight layers to create the glass material.
- Reserve backdrop blur for a small number of high-value surfaces.
- Do not animate blur radius.
- Avoid stacking many large blurred panels over the 3D canvas.
- Use a readable opaque/semi-opaque fallback when backdrop filtering is unavailable or costly.
- Keep text contrast independent of whatever happens to be behind the glass.

### 2.4 Motion must respect user preferences

MDN documents `prefers-reduced-motion` as the browser mechanism for detecting a user's system preference to minimise non-essential motion. W3C guidance identifies this as a technique for preventing interaction-triggered animation from being displayed.

**Design implication:** reduced-motion mode must disable continuous rotation, parallax, floating, camera drift, and scroll-linked movement. It should retain the same content and visual hierarchy with a stable scene or static artwork. Do not make motion necessary to understand a service or operate a control.

### 2.5 Performance remains a product requirement

Google's Core Web Vitals guidance recommends:
- LCP at or below 2.5 seconds,
- INP below 200 milliseconds,
- CLS below 0.1.

web.dev explains that code splitting reduces the JavaScript required during initial page load and can improve responsiveness by keeping non-essential code off the startup path.

**Design implication:** lazy-load the 3D module, keep the hero's text and primary CTA immediately available, reserve canvas dimensions to avoid layout shift, and do not let 3D initialization block navigation or page content.

### 2.6 Accessibility must survive the visual treatment

WCAG 2.2 AA requires at least 4.5:1 contrast for normal text and 3:1 for large text, with separate non-text contrast requirements for meaningful interface components and graphics. Glass surfaces can make contrast unpredictable because the backdrop changes.

**Design implication:** place readable text on a sufficiently opaque stable surface; test contrast against the actual worst-case background; keep controls semantic and keyboard-operable; provide visible focus; and ensure the 3D scene is decorative to assistive technology unless it conveys information that is also available in text.

---

## 3. Recommended SUNTRAYA visual language

### 3.1 Environment and palette

- **Base environment:** deep navy/blue-black with layered gradients, not pure black.
- **Brand anchor:** retain the established SUNTRAYA navy and orange identity.
- **Cool light:** electric blue/cyan used for depth, edges and data-flow highlights.
- **Warm light:** orange used selectively for active signals, key nodes and calls to action.
- **Glass:** dark translucent navy surfaces with a restrained blur, a fine cool border, and a narrow specular highlight.
- **Depth:** foreground, midground and background layers with deliberate scale and perspective.

Electric blue is a lighting accent, not a replacement brand colour. Orange remains the recognisable brand signal.

### 3.2 Hero scene concept

Build a custom **connected systems core**:
- A central translucent geometric structure or faceted glass core.
- A small number of orbiting planes/rings or connected nodes.
- Distinct visual pathways representing software systems and data movement.
- Fine illuminated edges and restrained internal glow.
- Slow, subtle movement that responds slightly to pointer position on capable desktop devices.
- No aggressive camera movement, rapid rotation, flashing, or excessive particle density.

The hero copy remains the primary message: SUNTRAYA builds software and data solutions. The scene supports that proposition rather than obscuring it.

### 3.3 Page-wide composition

- Header: compact, legible navigation with a lightly translucent surface; do not blur the entire viewport.
- Hero: one major 3D focal scene paired with a concise value proposition and clear project CTA.
- Services: two distinct capability environments—software systems and data intelligence—with dimensional diagrams and selective glass surfaces.
- Process: a connected sequence or timeline with depth cues, not a row of identical cards.
- Work: actual project interfaces and diagrams in framed, dimensional compositions. Retain honest personal/collaborative labels.
- Closing CTA: a strong glass/lighting composition with high-contrast text and a clear action.
- Footer and long-form pages: prioritise readability over visual effects.

Do not apply the same glass-card pattern to every section. Variation in composition is necessary to preserve hierarchy.

---

## 4. Technical implementation strategy

### 4.1 Rendering layers

| Layer | Recommended technology | Responsibility |
|---|---|---|
| Main content and controls | Semantic React/HTML + CSS | Copy, links, forms, navigation, accessibility |
| Hero 3D object | Three.js, dynamically imported | One branded interactive scene |
| Smaller diagrams | SVG and CSS | Software/data flows, labels, line work |
| Glass surfaces | CSS gradients, borders, selective `backdrop-filter` | Material appearance |
| Ambient background | CSS gradients and limited pseudo-elements | Atmosphere without another rendering engine |

The existing React 18 + TypeScript + Vite application should remain. The current `package.json` does not include Three.js or React Three Fiber. Do not add a dependency until the scene implementation and bundle impact have been assessed.

### 4.2 Loading and lifecycle

- Keep the hero text, links and CTA renderable without waiting for the 3D module.
- Load the scene through a dynamic import and a React lazy boundary or equivalent.
- Show a designed static fallback while the scene loads.
- Do not render a large canvas on every route.
- Start or resume rendering only while the scene is visible and the page is active.
- Prefer event-driven/on-demand rendering when the scene is static between user interactions.
- Clean up animation loops, observers, listeners, geometries, materials and renderer resources on unmount.
- Handle WebGL context loss and renderer creation failure by preserving the fallback.
- Respect page visibility and reduced-motion preferences.

### 4.3 Rendering budget and adaptation

Use conservative defaults, then profile real devices:
- Cap device pixel ratio rather than blindly using the full hardware value.
- Reduce canvas resolution and scene complexity on small or constrained devices.
- Keep geometry and material counts low; reuse geometry/materials and batch repeated objects.
- Avoid expensive real-time reflections, multiple shadow-casting lights, heavy post-processing, and large particle systems unless profiling proves they are affordable.
- Avoid continuous full-frame animation when only a small element changes.
- Do not run pointer-driven updates when the pointer is idle.
- Avoid large `backdrop-filter` regions layered over the WebGL canvas.

### 4.4 Responsive behaviour

- **Wide desktop:** full hero scene, subtle pointer response, layered depth.
- **Laptop/tablet:** reduce scene scale, detail and motion; maintain a balanced copy/visual composition.
- **Mobile:** use a simpler scene or a high-quality static render; do not force a desktop 3D scene into a narrow viewport.
- **Small/low-power devices:** static fallback is an acceptable first-class experience, not an error state.

### 4.5 Interaction model

- Pointer movement may influence scene rotation by a small bounded amount.
- Scroll may alter depth or lighting only if it remains subtle and does not compete with reading.
- Hover effects should clarify affordances, not be required to reveal essential content.
- No cursor replacement, forced scrolling, sound, autoplay video, or motion that delays access to the CTA.
- Touch users must not lose content or functionality that desktop users receive.

---

## 5. Accessibility and visual acceptance criteria

The redesign is not acceptable unless all of the following hold:

1. All essential text and controls remain normal DOM content, not baked into a canvas or image.
2. Normal text meets WCAG AA contrast of at least 4.5:1; large text meets at least 3:1.
3. Keyboard users can reach and operate every control with a clearly visible focus state.
4. The 3D canvas is hidden from assistive technology when decorative.
5. `prefers-reduced-motion: reduce` removes non-essential continuous and interaction-triggered motion.
6. Content remains understandable if WebGL fails, is disabled, or never loads.
7. Glass surfaces have a stable opaque fallback and do not rely on blur for readability.
8. Layout remains usable at 320px through 1600px and at 200% text zoom.
9. No content is revealed only by hover.
10. Light/dark theme behaviour remains deliberate and legible; if the visual direction becomes dark-first, the theme control must still reflect a real supported theme rather than a decorative toggle.

---

## 6. Performance and quality gates

Measure the site before and after the redesign. The 3D effect must not be accepted solely because it looks good on the developer's desktop.

### Required targets

| Measure | Target / requirement |
|---|---|
| LCP | ≤ 2.5 seconds |
| INP | < 200 ms |
| CLS | < 0.1 |
| Initial page | Main message and CTA available before 3D finishes loading |
| 3D module | Loaded separately from the initial route bundle |
| Fallback | Available for unsupported/failed WebGL and reduced-motion users |
| Mobile | Tested on real mid-range mobile hardware, not only desktop emulation |
| Accessibility | WCAG 2.2 AA checks for contrast, keyboard, focus and motion |
| Runtime | No persistent console errors, unhandled context-loss failure, or leaked render loop |

Record actual Lighthouse and browser performance results. Do not claim the targets have been met until measured.

### Test matrix

- Viewports: 320, 375, 768, 1024, 1280 and 1600 CSS pixels.
- Input: mouse, keyboard and touch.
- Preferences: normal motion and reduced motion.
- Rendering: WebGL available, WebGL unavailable/failure fallback.
- Themes: every supported theme.
- Browsers: current Chrome/Edge, Firefox and Safari where available.
- Network: throttled mobile connection and cached repeat visit.
- Accessibility: contrast, keyboard-only flow, focus visibility, screen-reader reading order and 200% text zoom.

---

## 7. Implementation sequence

1. Inspect the existing app, route structure, theme system, CSS tokens and build output before selecting dependencies.
2. Create a small proof of concept for the hero scene and compare it against a static fallback.
3. Measure the additional dependency and initial/async bundle impact.
4. Establish glass tokens, lighting, depth, border and typography rules.
5. Implement the hero composition and fallback first.
6. Rework service and project visuals using the same visual language without duplicating the hero effect everywhere.
7. Add reduced-motion, low-power and responsive behaviour.
8. Run production build, existing tests, accessibility checks and performance profiling.
9. Deploy a preview for visual review at desktop and mobile sizes.
10. Merge and promote only after the actual site has been reviewed and the acceptance gates pass.

Do not alter service scope, invent proof, replace working routes, or change the contact integration as part of the visual redesign.

---

## 8. Decision record

**Recommended direction:** one lazily loaded Three.js hero scene plus CSS/SVG glassmorphism and dimensional layouts elsewhere.

**Not recommended:** a full-page WebGL experience, multiple 3D canvases, blanket backdrop blur, continuous scroll-jacking, or adding React Three Fiber and several helper packages before proving they are needed.

**Dependency decision:** deferred until a proof of concept is benchmarked. The current site uses React 18, TypeScript and Vite; the present package manifest contains no 3D renderer.

**Release decision:** this research document does not authorise merging or production deployment. The next deliverable should be an implementation preview that can be judged on the actual site.

---

## 9. Research references

Primary technical and standards sources consulted:

1. [Three.js — Responsive design](https://threejs.org/manual/pages/responsive.html)
2. [Three.js — WebGLRenderer](https://threejs.org/docs/pages/WebGLRenderer)
3. [React Three Fiber — Scaling performance](https://r3f.docs.pmnd.rs/advanced/scaling-performance)
4. [MDN — WebGL best practices](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices)
5. [MDN — CSS backdrop-filter](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/backdrop-filter)
6. [MDN — prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/prefers-reduced-motion)
7. [W3C — WCAG 2.2](https://www.w3.org/TR/WCAG22/)
8. [Google Search Central — Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals)
9. [web.dev — Code split JavaScript](https://web.dev/learn/performance/code-split-javascript)
10. [MDN — WebGL context loss](https://developer.mozilla.org/en-US/docs/Web/API/WebGLRenderingContext/isContextLost)
11. [Chromium issue — backdrop-filter compositing with WebGL](https://issues.chromium.org/issues/414525204)

These references support the technical constraints and implementation recommendations. They do not replace profiling and testing on the target site and devices.
