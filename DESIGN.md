# Front-End Design Principles

## Unified Login Preview

The account-access layout retains the Organic Editorial Healthcare identity and shared theme control.
The login form adds a native account selector for Alex Student, Jordan Reyes and Morgan Santos. Selecting
an account populates its fictional identifier, identifies the destination portal and submits to a brief
frontend-only loading state. Password entry is visual-only and no credential is validated.

The three portal previews share the application shell, account menu and logout action. A simulated
session stored in session storage preserves the selected account across refreshes within the browser
tab. Direct preview visits use a labeled preview fallback for the route role. The existing
development-only role switcher remains separate from login and is excluded from production behavior.
Logout clears the session and navigates to `/login`. These conventions are temporary and must be
replaced by backend-managed sessions and authorization.

## Clinic Personnel Portal Finalization

The personnel preview remains an operational development-only surface inside the shared application
shell. It uses compact panels, restrained status treatment, semantic borders and tabular queue numbers.
Visit records use searchable and filterable fictional administrative summaries, with category and
submission context visible only in the preview.

Appointments are separated by Medical and Dental service tabs. Queue management retains its existing
lane-based direction, while lane cards, overview panels and All Queues rows use consistent borders,
radii and stretching alignment. View All opens a native dialog with clearly fictional expanded entries.

The shared clinic QR surface is a placeholder pointing to `/clinic-registration-preview`; no QR library,
patient data, live generation or persistence is implied. Check-in contains only manual reference lookup
and walk-in registration previews, with UDM student and non-student applicant categories represented
without individual QR passes.

## Phase 03.09 Clinic Administrator Portal

The administrator portal remains a development-only surface inside the shared application shell.
Its modules use compact operational panels, semantic status treatment, responsive tables and
session-local preview interactions. The shell, sidebar, breadcrumbs, account menu and theme controls
remain shared with Patient and Clinic Personnel. The administrator overview prioritizes executive
summaries, Medical and Dental operations, requirements, personnel and recent administrative activity.

Administrator navigation uses Workspace, Insights, Configuration and Account groups. Its routes cover
Executive Overview, Personnel Management, Appointment Management, Queue Monitoring, Services
Management, Medical Requirements, Reports & Analytics and Clinic Settings. Permission templates,
appointment and service settings, requirement statuses, report filters and export previews are
fictional and session-local. No personal student QR, document upload, payment, billing or live
clinic monitoring is represented.

## Phase 03.07.1 Patient Portal Refinement

Patient pages now use the shared application-shell page header as the authoritative primary-heading
owner. Overview retains its custom greeting composition. Nested appointment, queue and visit routes
are matched centrally for navigation, breadcrumbs and active navigation semantics.

Notification preview state is shared across the sidebar badge, header indicator and notification page.
Queue presentation is state-driven rather than a simultaneous state gallery. Development-only scenario
controls switch one active fictional queue state at a time.

The profile uses a fictional initials avatar and a cohesive information summary. Appearance choices use
the existing theme provider and remain synchronized with the compact header theme control. Notification
preferences use theme-aware switches with native checkbox semantics.

Mobile uses the shared drawer, compact branded header, notification and account controls. Page-level
overflow is controlled through responsive grid and card layouts. Visual verification was performed at
representative desktop and mobile widths and in light and dark themes.

## Phase 03.07 Patient Portal

The patient portal is a development-only frontend preview under `/app-preview/patient`. It preserves
the reusable application shell and uses fictional student identity, appointment, visit, requirement,
event and notification data.

The overview retains the forest-green and sage direction with a time-aware greeting, appointment
booking entry, annual medical-requirement status and recent clinic updates. It does not show live
clinic hours or imply real-time availability. Medical Requirements presents annual submission and
verification progress only; no personal student QR is shown.

Patient pages share consistent semantic tokens, self-hosted typography, 44px controls, visible
focus states, semantic status text, and responsive card/list presentations. The route inventory
includes overview, appointment management and calendar booking, rescheduling and check-in previews,
My Queue, virtual walk-in, limited patient-facing visit summaries, annual medical requirements,
events and announcements, notifications and account settings.

The development-only shared registration preview at `/clinic-registration-preview` demonstrates
students and non-student admission applicants using the shared clinic QR entrypoint and UDM-C daily
sequence. Each preview submission increments an in-memory sample number starting at UDM-C-001; it
does not create a real queue record, persist state, or provide concurrency protection. Online
appointment references use STU and remain separate. No applicant portal or account is created.

Fictional preview interactions must not be interpreted as server-confirmed clinic transactions.
Booking, rescheduling, cancellation, queue joining, requirement statuses, shared registration,
notification reads and preference controls are frontend-only simulations. No data is submitted or
persisted. Exact operational values and policies remain pending institutional approval.

## Phase 03.01-03.03 Visual Foundation

This is a provisional UDM-inspired visual identity. It is not a verified official institutional
brand and uses no unverified official UDM logo or asset.

The Contemporary Hybrid direction combines institutional restraint, modern healthcare usability,
calm presentation, restrained decoration and strong operational hierarchy.

### Final palette

Light theme:

- Main background: `#F7F8F4`
- Primary surface: `#FFFFFF`
- Primary text: `#172B21`
- Secondary text: `#606B65`
- Border: `#DDE4DE`
- Forest green: `#123D2C`
- Deep forest: `#0B291E`
- Emerald: `#287A56`
- Soft sage: `#DCE9DF`
- Muted gold: `#C4A66A`

Dark theme:

- Main background: `#101C16`
- Primary surface: `#1A2B21`
- Secondary surface: `#22362A`
- Elevated surface: `#294536`
- Primary text: `#E4EEE6`
- Secondary text: `#A6BAAD`
- Border: `#304438`
- Primary interactive accent: `#8AC5A2`
- Muted gold: `#C4A66A`

The final implementation uses OKLCH values for semantic color behavior and equivalent visual
relationships. The proposed foreground, border and status values were adjusted where needed to
keep text and controls usable across surfaces.

### Semantic tokens

The centralized token layer in `client/src/index.css` exposes semantic values for background,
foreground, surfaces, card, popover, primary, secondary, muted, accent, border, input, focus ring,
destructive, success, warning, information, critical, disabled, navigation, selected navigation,
chart data and queue presentation.

Components consume semantic names rather than theme-specific values. Raw brand hex values are limited
to palette examples in the development preview.

### Typography

Heading and prominent text use a `Plus Jakarta Sans` preference with local system fallbacks.
Body, form, navigation and table text use an `Inter` preference with local system fallbacks.
Both families are now self-hosted from the Open Font License assets distributed by the official
Google Fonts repositories. WOFF2 variable assets and the combined SIL OFL license notice are under
`client/public/fonts/`. The browser loads them through local `@font-face` declarations with
`font-display: swap`; no external font CDN or runtime font request is used.

The scale uses display, page, section, component, body, small and caption roles. Numeric queue,
timer, table and count text uses tabular-figure support where the platform provides it.

### Spacing and layout

The base spacing rhythm uses 4px increments with optical adjustments. Component touch targets target
44px or larger for mobile controls, ordinary controls use 6-10px radii, content is responsive, and
safe-area behavior remains available for future mobile navigation.

### Interaction and motion

Ordinary state transitions use 120-180ms durations and a restrained exponential ease. Motion is
limited to meaningful feedback and loading-state communication. `prefers-reduced-motion` disables
nonessential animation and transitions. Layout-changing animation is not used by this foundation.

### Component conventions

Buttons provide primary, secondary and quiet variants with accessible labels and visible focus.
Form fields use native HTML controls, explicit labels, semantic states and 44px targets.
Status indicators include text and icon-like dot treatment rather than relying on color alone.
Cards use borders and tonal separation before shadows. Tables use stable density and tabular numeric
presentation. Future library additions should use semantic tokens and composable primitive APIs.

### Theme management

The theme provider supports `light`, `dark` and `system`, defaults first-time visitors to light,
presents theme preference as a local-only value, and applies the resolved theme before React renders
through an inline startup script. System mode follows media-query changes. Storage failures degrade
to a usable in-session light or selected theme without sensitive data.

### Development preview

In development, open `http://localhost:5173/design-preview`. The preview is fictional, excluded from
production routing, and demonstrates palette, typography, surfaces, controls, focus, status, table,
loading, empty and error states.

The temporary homepage and shared application header also provide development-only portal switching.
The role selector navigates among `/app-preview/patient`, `/app-preview/personnel` and
`/app-preview/admin` while preserving theme and sidebar preferences.

### Phase 03.01.1 refinement measurements

Dark-theme supporting text, labels and application-server status now use semantic foreground tokens.
The legacy hardcoded foundation block that applied white surfaces and low-contrast text was removed.
Dark borders and inputs use a deliberate, restrained lighter forest-neutral tone rather than globally
brightening every surface.

Measured semantic OKLCH contrast ratios:

- Light primary text / light background: `13.38:1`
- Light secondary text / surface: `5.60:1`
- Light primary button: `11.48:1`
- Light focus ring / surface: `6.47:1`
- Dark primary text / dark background: `14.52:1`
- Dark secondary text / dark surface: `7.56:1`
- Dark primary button: `8.74:1`
- Dark primary button hover: `10.56:1`
- Dark focus ring / dark surface: `7.50:1`
- Dark warning status / dark surface: `7.98:1`
- Dark information status / dark surface: `6.69:1`
- Dark critical status / dark surface: `5.62:1`
- Dark success status / dark surface: `7.62:1`
- Dark border / dark surface: `3.08:1`

These measurements cover the targeted foundation states. Complete WCAG conformance was not claimed
and requires a full interaction/state audit across future application screens.

### 20 design principles

1. Kerning: heading and brand labels use intentional negative tracking.
2. Optical centre: icon, text and control groups are aligned by perceived visual balance.
3. Tabular numbers: numeric table and queue presentation establishes tabular-figure usage.
4. Layout shift: theme startup applies before render and preview/loading regions reserve stable state.
5. Tracking: headings and small labels use deliberate letter spacing.
6. Optimistic update: not applicable; this foundation does not perform authoritative operations.
7. X-height: system fallback stacks and a 65-75ch body measure preserve readability.
8. Touch target: controls and theme options preserve at least 44px targets.
9. Leading: component and body line heights are established explicitly.
10. Origin-aware animation: no popovers or menus are introduced; future implementations must animate
    from the trigger origin.
11. OKLCH: semantic colors use perceptual OKLCH values.
12. Widow prevention: headings use balance or pretty wrapping.
13. Safe area: the foundation reserves viewport-safe layout and future navigation must add safe-area
    inset handling.
14. Stagger: not applicable; no sequenced entrance animation is used.
15. Line length: explanatory text is constrained to readable measures.
16. Affordance: native controls and variants use clear visual interaction cues.
17. Combobox: established for future long-option selection; native selects are used in this batch.
18. Interruptible animation: short transitions use nonblocking CSS behavior and reduced-motion support.
19. Progressive disclosure: preview grouping keeps inspection areas separate; future complex surfaces
    should reveal advanced controls only when needed.
20. Shared element transition: not applicable until route or object states exist in later phases.

### Phase 03.04-03.05 application shell

The shared shell uses one composed `AppShell` for every preview role. Desktop navigation is
248px expanded and 72px collapsed, with a persisted local sidebar preference. The mobile drawer
appears below 960px, contains the same navigation configuration, dismisses with Escape or backdrop,
manages focus and locks page scrolling while open.

Navigation is centralized in `client/src/config/navigation.js`. Patient, clinic personnel and clinic
administrator labels reconcile against the three approved roles and keep the public queue viewer
outside authentication roles.

Minimal reusable primitives include the existing button and status indicator plus form-field,
alert, empty-state, dialog and icon-button conventions. Native HTML semantics and native dialog
focus behavior are preferred over speculative custom replacements.

### Phase 03.02.1 application-shell refinement

The reusable `.table-wrap` foundation uses a full-width responsive table, 14px vertical and 16px
horizontal cell padding, 640px minimum width for horizontal scrolling, distinct muted header
surface, consistent row separators and tabular numeric cells.

Desktop sidebar toggles use `PanelLeftClose` and `PanelLeftOpen` Lucide icons rather than generic
directional arrows. The 248px/72px dimensions and local preference remain unchanged.

Information, success, warning and critical alerts use dedicated semantic surface, border and
foreground tokens in both themes. Information surfaces remain blue rather than inheriting red or
pink error tints.

Buttons, form labels, navigation items and status labels use slightly reduced weight where these
roles do not require heavy emphasis.

### Phase 03.06 Organic Editorial Healthcare account access

The account-access direction is a full-height organic split composition. The institutional region
uses a forest-green field and an original four-layer SVG of coordinated Bézier curves. The editorial
headline and text-based UDM identity remain isolated from the form region, and no official university
seal or institutional branding is claimed.

Login, activation, registration and recovery share `AccountAccessLayout`. A shared password field
provides visibility controls, labels and validation descriptions. Forms use native controls,
autocomplete attributes, keyboard submission, 44-48px targets and stable inline feedback.

Desktop uses a 55/45 institutional and form proportion. Tablet narrows the proportions and preserves
readable copy. Mobile converts the institutional region into a compact green header and places the
form below it with natural page scrolling and safe-area padding.

The account interfaces use light, dark and system theme tokens. Dark mode adjusts the institutional
layers and form surfaces rather than simply inverting the light composition. Entrance and artwork
motion is limited to short opacity and transform behavior and is disabled for reduced-motion users.

### Phase 03.06 Batch 03.1.1 organic account-access boundary correction

The page uses the shared semantic background behind transparent account regions. Four nested SVG
silhouettes form the forest, deep forest, emerald and narrow sage layers; smooth alternating curves
define the branding edge and extend beyond the desktop and tablet branding column without clipping.
Mobile uses a matching horizontal wave as the compact branding header's lower silhouette.

The editorial headline is reduced to a responsive 3rem–4.75rem range and moved upward within the
institutional region. Account controls retain 48px field heights and 44px theme, password and
account-link targets.

Login places Forgot password? directly below the password field and separates it from the activation
and registration actions below the primary sign-in button. The theme selector uses compact
icon-only choices with accessible names and tooltips.

This document establishes mandatory interface quality requirements. The institutional palette,
typography family, and final visual identity remain unresolved and require user approval.

## Project Direction

The interface must feel calm, trustworthy, accessible, and intentionally designed for a university
clinic. Use clear hierarchy, purposeful typography, accessible contrast, responsive layouts, and
meaningful feedback. Avoid generic dashboard templates, random gradients, excessive rounded cards,
glassmorphism, decorative icons, unnecessary pills, repetitive grids, excessive shadows, and
unnecessary entrance motion.

## Mandatory Principles

1. **Kerning:** Maintain appropriate character spacing, especially in headings and branding.
2. **Optical centre:** Visually align icons, labels, controls, and other elements as users perceive
   them, not merely by bounding-box geometry.
3. **Tabular numbers:** Use consistent-width digits for queue numbers, timers, and numerical statistics.
4. **Layout shift:** Reserve space and avoid content movement during loading, updates, or responses.
5. **Tracking:** Apply intentional letter spacing according to typography hierarchy.
6. **Optimistic update:** Use immediate feedback only for safe, reversible operations and roll back
   failures. Appointment confirmations, queue assignments, priority changes, and completed
   transactions require confirmed server responses.
7. **X-height:** Prefer readable typefaces and maintain legible small text.
8. **Touch target:** Provide comfortable interaction areas, targeting at least 44 x 44 CSS pixels for
   mobile controls where practical.
9. **Leading:** Use intentional, readable line heights.
10. **Origin-aware animation:** Animate popovers, menus, and related elements from appropriate origins.
11. **OKLCH:** Use perceptually consistent color tokens where supported, with compatibility fallbacks.
12. **Widow:** Prevent awkward single-word endings in important headings and key copy.
13. **Safe area:** Respect device safe-area insets and mobile navigation regions.
14. **Stagger:** Use restrained sequential motion only when it improves comprehension.
15. **Line length:** Keep prose and data explanations within readable widths.
16. **Affordance:** Make interactive controls communicate purpose clearly.
17. **Combobox:** Use accessible searchable selectors for genuinely long option lists.
18. **Interruptible animation:** Allow transitions to respond naturally to changed user interactions.
19. **Progressive disclosure:** Reveal advanced information only when needed.
20. **Shared element transition:** Preserve visual continuity for related interface states when appropriate.

Do not force every principle onto every component. Apply principles only where they improve the
specific interaction.

## Accessibility

Target WCAG 2.2 AA. Use semantic HTML, keyboard navigation, visible focus indicators, accessible
forms and validation, sufficient contrast, reduced-motion support, meaningful status announcements,
and responsive layouts. Never rely exclusively on color for queue status or errors.
