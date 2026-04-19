# Design System Documentation: The Editorial Engineer

## 1. Overview & Creative North Star
The Creative North Star for this design system is **"The Digital Curator."** 

This aesthetic moves beyond the generic "developer portfolio" by merging the raw, utilitarian honesty of a technical README.md with the sophisticated spacing and typographic rigor of a high-end Swiss design journal. We are not just building a website; we are crafting a digital monograph. 

The system rejects the "boxed-in" layout of traditional Bootstrap-style grids. Instead, it utilizes **intentional asymmetry**—shifting content blocks off-center, using oversized margins, and allowing monospace accents to act as structural anchors. This creates a rhythmic "visual pause," forcing the reader to slow down and engage with the content as a piece of curated thought rather than a data dump.

---

## 2. Colors
Our palette is rooted in a "Atmospheric Neutral" base, punctuated by a deep, authoritative emerald.

*   **Primary (`#004532`):** Used sparingly for high-impact brand moments and primary actions. It represents the "Signature" of the developer.
*   **Surface Hierarchy:** We utilize the `surface_container` tokens to build a sense of physical architecture.
*   **The "No-Line" Rule:** To achieve a premium editorial feel, **1px solid borders are strictly prohibited for sectioning.** Boundaries must be defined through tonal shifts. For example, a content area using `surface_container_low` (`#f2f4f6`) sitting atop a `background` (`#f7f9fb`) provides a sophisticated, "borderless" containment that feels integrated rather than partitioned.
*   **The "Glass & Gradient" Rule:** For floating navigation or modals, utilize Glassmorphism. Apply `surface_container_lowest` at 80% opacity with a `24px` backdrop-blur. To add "soul," primary buttons should use a subtle linear gradient from `primary` (`#004532`) to `primary_container` (`#065f46`) at a 145-degree angle.

---

## 3. Typography
Typography is the skeletal structure of this system. We pair the human-centric **Inter** with the technical precision of **Space Grotesk**.

*   **Display & Headlines (Inter):** These should be set with tight letter-spacing (-0.02em) to feel like a printed magazine. Use `display-lg` (3.5rem) for hero statements to create an immediate editorial impact.
*   **The Technical Soul (Space Grotesk):** All `label-md` and `label-sm` tokens utilize Space Grotesk. This font serves as the "Dev Accent." Use it for metadata, breadcrumbs, code snippets, and "README" style annotations. 
*   **Hierarchy as Identity:** By oversized-scaling headlines against a minimalist background, we convey a sense of confidence and authority.

---

## 4. Elevation & Depth
We eschew "material" shadows in favor of **Tonal Layering** and **Ambient Light.**

*   **The Layering Principle:** Hierarchy is achieved by "stacking."
    1.  Base: `background` (#f7f9fb)
    2.  Sectioning: `surface_container_low` (#f2f4f6)
    3.  Interactive Cards: `surface_container_lowest` (#ffffff)
*   **Ambient Shadows:** If an element must float (e.g., a dropdown or a "pinned" post), use an extra-diffused shadow: `0 20px 40px rgba(25, 28, 30, 0.05)`. The shadow is not gray; it is a tinted version of `on_surface` at 5% opacity.
*   **Ghost Borders:** If accessibility requires a container definition (like an input field), use a "Ghost Border." Apply the `outline_variant` token at 15% opacity. This provides a visual hint without breaking the "No-Line" Rule.

---

## 5. Components

### Buttons
*   **Primary:** A solid `primary` (#004532) fill with `on_primary` text. Use `md` (0.375rem) roundedness. No border.
*   **Secondary:** Use `surface_container_high` (#e6e8ea) as the background. This creates a "recessed" look that suggests a secondary action without competing with the primary.
*   **Tertiary (The "Mono" Action):** A text-only button using `label-md` (Space Grotesk) with a trailing `→` character. 

### Cards & Post Lists
*   **Forbid Dividers:** Do not use `<hr>` or border-bottoms between list items. Use vertical whitespace (e.g., `3rem` gaps) and `title-lg` typography to separate thoughts.
*   **The "Markdown" Card:** For blog posts or project previews, use `surface_container_lowest`. Add a small `label-sm` tag in the top-right using `secondary` color to denote the "version" or "date," mimicking a document header.

### Code Blocks (Jekyll Specific)
*   Use `surface_container_highest` (#e0e3e5) for the code container background.
*   Typography must be a true monospace font (e.g., JetBrains Mono or Fira Code), but labels *about* the code use `label-sm` (Space Grotesk).

### Input Fields
*   Background: `surface_container_low`. 
*   Active State: Shift background to `surface_container_lowest` and add a 1px "Ghost Border" using `primary`.

---

## 6. Do's and Don'ts

### Do
*   **Embrace the Asymmetric:** Align your main content column to the left but place your "metadata" (date, tags) in a wide right margin to create a dynamic, non-standard layout.
*   **Use White Space as a Tool:** If a section feels crowded, do not add a border. Add `48px` of padding.
*   **Maintain Tonal Consistency:** Only use `primary` for things that are truly interactive or brand-essential.

### Don't
*   **No High-Contrast Borders:** Never use `outline` at 100% opacity for boxes. It kills the premium "editorial" feel.
*   **No "Pure" Black:** Always use `on_surface` (#191c1e) for text. Pure black is too harsh for the "Atmospheric Neutral" palette.
*   **No Crowding:** Do not let the "README" aesthetic lead to cramped text. Just because a README is dense doesn't mean your UI should be. Maintain the `body-lg` line-height for readability.

---

## 7. Signature Element: The "Annotation"
To bridge the gap between "Professional" and "README," use the `tertiary` color (#652925) for small, handwritten-style annotations or side-notes using `label-sm`. These should be positioned absolutely, slightly overlapping the main content containers, as if a human has proofread the digital document and left a note in the margin.