# SUNTRAYA — 3D Glassmorphism Design System & Page Blueprint

**Status:** Visual implementation specification  
**Direction:** Immersive, dimensional, futuristic glassmorphism  
**Brand:** Navy, orange, white; cyan as a lighting accent

## 1. Creative concept

**Working concept: The space between systems.**

The visual world represents software and data as connected structures. The centrepiece is a suspended, faceted glass form with layered internal planes, luminous edges and controlled orange/cyan light. It should feel engineered, precise and physical—not like a generic AI orb or neon cyberpunk dashboard.

The page uses dark architectural space, dimensional objects, measured grids and strong typography. The experience is expressive but commercially legible.

## 2. Design tokens

### Colour
- `--ink-950: #050B15` — deepest background.
- `--ink-900: #081321` — primary page background.
- `--ink-850: #0D1B2B` — raised surface.
- `--ink-800: #13263A` — secondary surface.
- `--glass: rgba(133, 184, 218, 0.075)` — glass fill.
- `--glass-strong: rgba(153, 202, 235, 0.13)` — raised glass.
- `--line: rgba(174, 215, 241, 0.20)` — structural edge.
- `--text: #F3F7FC` — primary text.
- `--muted: #A9B9CA` — secondary text.
- `--orange: #E87524` — brand action.
- `--orange-deep: #B84A0E` — brand depth.
- `--cyan: #69D7F5` — light accent only.
- `--success: #77D6B0` — status only.

Orange is the brand signal. Cyan is illumination and technical detail. Do not let cyan replace orange in primary CTAs.

### Typography
- Display and headings: Manrope, weight 600–800.
- Body and interface: Inter, weight 400–600.
- Display sizes use a fluid clamp scale, with a large but controlled hero heading.
- Body text minimum 16px at desktop and mobile; supporting metadata should remain comfortably readable (avoid tiny uppercase labels).
- Paragraph measure: approximately 55–70 characters.
- Use tabular numerals for technical metadata only.

### Layout
- Content max width: approximately 1320px.
- Desktop horizontal gutters: 48–72px; tablet 32px; mobile 20–24px.
- 12-column desktop grid, 8-column tablet, 4-column mobile.
- Section spacing should vary with composition, not use one enormous gap token everywhere.
- Use asymmetric layouts deliberately, maintaining alignment anchors and readable line lengths.

### Glass and depth
- Glass uses a translucent fill, a subtle inner highlight, a crisp border and restrained backdrop blur.
- Use different glass levels only when there is actual hierarchy.
- Create depth with overlapping planes, edge lighting, occlusion, shadow and perspective.
- Never put long body copy on low-contrast glass.
- Avoid blur on large full-screen surfaces; keep blur confined to compact focal elements.

## 3. 3D scene specification

### Hero composition
A large central prismatic structure made from nested transparent and semi-transparent geometric shells, separated inner planes and a luminous central spine. A few orbiting structural rings and small anchored markers establish scale and connection. Warm orange light enters from one side; cool cyan rim light defines the glass edges.

The object is not a cube with a logo. It must have a memorable silhouette and visible internal depth. Avoid text baked into geometry; brand copy remains HTML.

### Camera and framing
- Three-quarter view, slightly above centre.
- Main object occupies roughly 48–58% of the hero visual area on wide screens.
- Preserve breathing room around the object; don't crop its focal silhouette.
- Keep copy in a separate DOM column with a controlled overlap only if contrast remains clear.
- On mobile, use a composed still or simplified geometry, not a scaled-down desktop camera that becomes illegible.

### Materials and lighting
- Physically based transparent glass with measured transmission and thickness.
- Thin bevel/edge geometry to catch light.
- Two principal area/point lights: cool rim and warm accent.
- A restrained environment reflection; avoid expensive high-resolution environment maps at launch.
- Minimal shadowing; fake grounding/contact shadow if dynamic shadow maps prove expensive.
- Use a dark transparent canvas so the site background remains continuous.

### Motion
- Slow object rotation and tiny float movement only.
- Pointer response is subtle and clamped; no aggressive camera chase.
- No scroll-controlled 3D movement.
- Pause outside viewport and when tab is hidden.
- No continuous motion under reduced-motion preference.
- Static fallback retains the same silhouette and lighting language.

## 4. Component language

- **Navigation:** compact, architectural header; wordmark and navigation sit on a lightly translucent rail. Mobile menu is a real button with accessible expanded state.
- **Buttons:** solid orange primary with clear contrast; secondary is text/outline. Large target area, visible focus.
- **Section markers:** small orange line or numbered marker, not tiny unreadable text.
- **Service composition:** each service receives its own visual panel—software uses layered interface planes and connected paths; data uses a clear chart/data-plane composition. Do not repeat the same card layout.
- **Process:** a connected sequence with visible progress logic and concise descriptions.
- **Work:** large project panels with a clear status label and readable summary; imagery/artefacts only when genuine.
- **CTA:** a focused high-contrast close with a luminous structural accent.
- **Footer:** quieter, structured and useful.

## 5. Motion system

- Entrance transitions: opacity + short 8–16px translate, 350–650ms.
- Hover: small border/light response, no large scaling.
- Hero object: slow rotation measured in tens of seconds, not fast loops.
- Scroll reveal: optional and progressive; content is visible by default if JS fails.
- Respect `prefers-reduced-motion` by removing non-essential transitions and all continuous scene motion.
- Never hide important text until an animation finishes.

## 6. Page blueprints

### Home
1. Hero and 3D centrepiece.
2. Point of view statement.
3. Software and data service compositions.
4. Delivery process.
5. Selected work.
6. Insights, only when content exists.
7. Project CTA.
8. Footer.

### About
- Company purpose and stage.
- Operating principles.
- How software and data fit together.
- Honest note about how engagements are scoped and delivered.

### Services overview
- Two service divisions.
- Practical deliverables and links to detailed pages.
- Clear scope boundaries.

### Software Development
- Outcome-led intro.
- Service capability areas.
- Deliverables and engagement model.
- Relevant work.
- CTA.

### Data Solutions
- Outcome-led intro.
- Data workflow: source → prepare → analyse → communicate.
- Deliverables and engagement model.
- Relevant work.
- CTA.

### Work
- Only verified items.
- Filters only if enough work exists to make them useful.
- Clear status labels and accurate role/contribution.

### Insights
- Real articles, date and topic.
- No empty placeholder states in public production.

### Contact
- Clear invitation.
- Accessible enquiry form.
- Honest expectations and privacy explanation.

## 7. Responsive behaviour

- **320–374px:** single column, no horizontal overflow, static hero visual.
- **375–767px:** stacked copy/art, simplified scene or still, menu drawer.
- **768–1023px:** compact two-column hero where space allows, reduced scene complexity.
- **1024–1279px:** full composition with controlled depth.
- **1280–1600px:** expanded spatial layout with content width capped.
- **200% zoom:** navigation wraps/collapses, controls remain visible, no clipped text.

## 8. Acceptance criteria

A screenshot should immediately communicate:
- A distinctive 3D glass visual, not a CSS cube or flat illustration.
- Clear orange-led brand identity with cyan as secondary light.
- Large, readable, confident typography.
- Two commercial services with distinct compositions.
- Clear project enquiry action.
- Purposeful, coherent spatial design.

Reject the result if it looks like a generic dark SaaS template, uses repetitive glass cards, relies on unreadable microcopy, hides the commercial offer, or sacrifices performance/accessibility for spectacle.
