# Front-End Design Principles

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
