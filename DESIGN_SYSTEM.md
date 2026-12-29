# Design System — Erfan Technology Group

> **Document status:** Initial specification  
> **Project:** Erfan Technology Group  
> **Purpose:** Define the visual language, interface standards, motion principles, and responsive behavior of the website.  
> **Theme:** Dark-only  
> **Design direction:** Premium, Minimal, Modern, Technology-oriented, and Professional

---

## 1. Design Philosophy

Erfan Technology Group should communicate technical expertise, reliability, innovation, and professional collaboration.

The website must feel like the digital presence of a serious technology company, not a generic agency template or an overly futuristic experimental interface.

### Core design principles

- **Premium:** High-quality presentation, carefully selected typography, polished visuals, and consistent spacing.
- **Minimal:** Avoid unnecessary decoration, excessive gradients, and visual clutter.
- **Modern:** Use contemporary layouts, subtle motion, geometric elements, and refined interactions.
- **Professional:** Maintain readability, clear information hierarchy, and predictable interactions.
- **Consistent:** All pages must follow the same design language while retaining their own visual identity.
- **Responsive:** The experience must remain usable and visually balanced across desktop, tablet, and mobile devices.

### Visual balance

The interface should primarily rely on dark surfaces, typography, spacing, and carefully composed content.

Decorative elements should support the content rather than compete with it.

Avoid:

- Excessive glow effects.
- Too many floating elements.
- Unnecessary animations.
- Overly rounded components everywhere.
- Excessive gradients.
- Generic layouts that make the website look like a prebuilt template.

---

## 2. Brand Identity and Color System

The website uses a single dark theme. A light/dark theme switch is not part of the current scope.

### 2.1 Brand colors

| Token         | Color                | Hex       | Purpose                                   |
| ------------- | -------------------- | --------- | ----------------------------------------- |
| Deep Charcoal | Primary Background   | `#101014` | Main page background                      |
| Dark Graphite | Secondary Background | `#181820` | Secondary sections and surfaces           |
| Elevated Card | Card Surface         | `#20202A` | Cards and elevated containers             |
| Violet        | Primary Brand        | `#8B5CF6` | Primary actions and brand emphasis        |
| Classic Blue  | Secondary Brand      | `#2563EB` | Secondary emphasis and selected gradients |
| Emerald       | Accent               | `#35D07F` | Limited highlights and status accents     |
| Soft White    | Primary Text         | `#F4F2F8` | Headings and primary text                 |
| Muted Gray    | Secondary Text       | `#A3A1AE` | Descriptions and supporting text          |
| Border        | Default Border       | `#30303B` | Borders and separators                    |

### 2.2 Color usage guidelines

- Deep Charcoal is the primary background color.
- Dark Graphite may be used to distinguish sections.
- Elevated Card is reserved for cards, panels, and other elevated surfaces.
- Violet is the primary brand color and should receive the strongest emphasis among accent colors.
- Classic Blue complements Violet and may be used for selected visual details and gradients.
- Emerald must remain a limited accent. It should not compete with the primary brand colors.
- Soft White is used for important content and headings.
- Muted Gray is used for secondary information.
- Borders should remain subtle and should not create unnecessary visual separation.

### 2.3 Gradient guidelines

Gradients are allowed when they improve visual depth or reinforce the brand identity.

Preferred combinations:

- Violet → Classic Blue
- Violet with transparent dark tones
- Classic Blue with transparent dark tones

Guidelines:

- Prefer subtle gradients over highly saturated transitions.
- Avoid applying gradients to every button, card, heading, or section.
- Use gradients primarily in selected backgrounds, decorative shapes, and visual highlights.
- Avoid introducing additional accent colors without a clear design reason.

### 2.4 Semantic colors

Semantic colors should communicate interface states rather than act as decorative brand colors.

Suggested roles:

- Success: Emerald-based.
- Error: A restrained red tone.
- Warning: A restrained amber tone.
- Information: Classic Blue-based.

Semantic colors must maintain sufficient contrast against their background surfaces.

---

## 3. Typography

The typography system uses two primary font families.

### 3.1 Font families

- **Inter:** Primary font for body text, navigation, buttons, forms, labels, and general interface content.
- **Space Grotesk:** Display font for selected headings, hero titles, and expressive visual statements.

Typography must remain readable and consistent. Space Grotesk should not be used indiscriminately for every text element.

### 3.2 Typography hierarchy

| Role         | Suggested size | Usage                          |
| ------------ | -------------: | ------------------------------ |
| Display      |           60px | Large hero titles              |
| Heading 1    |           48px | Main page headings             |
| Heading 2    |           36px | Major section headings         |
| Heading 3    |           28px | Subsection headings            |
| Heading 4    |           22px | Card and component headings    |
| Body Large   |           18px | Introductory descriptions      |
| Body Regular |           16px | General content                |
| Caption      |        13–14px | Metadata and supporting labels |

These sizes are initial desktop references, not fixed requirements for every viewport.

### 3.3 Typography rules

- Use Space Grotesk primarily for display headings and selected section titles.
- Use Inter for general interface content.
- Maintain a clear distinction between headings, descriptions, labels, and metadata.
- Avoid excessively long line lengths.
- Use comfortable line heights for paragraphs.
- Use responsive typography where appropriate.
- Avoid using font size alone to create hierarchy; weight, spacing, and contrast also matter.

---

## 4. Spacing and Layout System

A consistent spacing scale must be used throughout the website.

### 4.1 Base spacing scale

The initial spacing scale is based on multiples of 4px:

| Token reference | Value |
| --------------- | ----: |
| 1               |   4px |
| 2               |   8px |
| 3               |  12px |
| 4               |  16px |
| 6               |  24px |
| 8               |  32px |
| 12              |  48px |
| 16              |  64px |
| 20              |  80px |
| 24              |  96px |

Use the existing CSS tokens where available. Do not introduce duplicate values unnecessarily.

### 4.2 Container

- Maximum content width: approximately `88rem`.
- Horizontal padding should adapt to viewport width.
- Use a centered container for primary page content.
- Avoid hardcoded widths that cause overflow.
- Maintain consistent alignment between headers, sections, and footers.

### 4.3 Section spacing

- Use generous vertical spacing between major sections.
- Maintain a consistent rhythm across pages.
- Reduce vertical spacing on smaller screens where appropriate.
- Avoid compressing content simply to fit more information above the fold.

### 4.4 Grid system

Use CSS Grid and Flexbox according to the layout requirements.

Typical patterns:

- Two-column layouts for hero sections.
- Multi-column grids for services and expertise.
- Responsive card grids for portfolio items.
- Flexible layouts for navigation and footer content.

The number of columns must adapt to available space rather than rely on fixed widths.

---

## 5. Backgrounds and Geometric Decorations

Background decorations are an important part of the website's visual identity.

The geometric shapes used in the initial Design System Preview Hero section were approved as a visual direction and should inspire selected sections throughout the website.

### 5.1 Decorative elements

Possible elements include:

- Large, low-opacity circles.
- Subtle blurred gradients.
- Thin geometric outlines.
- Abstract rings and arcs.
- Soft radial light effects.
- Fine grid patterns.
- Simple geometric compositions.
- Subtle lines and abstract technical patterns.

### 5.2 Usage rules

- Decorative elements must remain behind the content.
- Use low opacity and restrained contrast.
- Avoid placing too many shapes in one section.
- Shapes should complement the layout and reinforce visual balance.
- Do not use the same decorative composition on every page.
- Different sections may use different compositions while following the same visual language.
- Avoid decorations that reduce text readability or interfere with interactions.
- Decorative elements must not create horizontal overflow on mobile.

### 5.3 Page-specific application

**Homepage**

- The Hero section may use the most distinctive geometric composition.
- Other sections may use smaller and more subtle decorative elements.
- Featured projects and major content areas should remain clean and readable.

**About, Services, and Expertise**

- Use subtle background details to separate sections and establish visual rhythm.
- Avoid excessive decoration around text-heavy content.

**Portfolio**

- Project imagery should remain the main visual focus.
- Background decorations must not compete with project screenshots or previews.

**Contact and Start a Project**

- Use subtle shapes and gradients to create visual interest without distracting from the forms.

---

## 6. Surfaces, Cards, Borders, and Shadows

### 6.1 Cards

Cards should feel refined, spacious, and purposeful.

Guidelines:

- Use Elevated Card or an appropriate dark surface.
- Maintain consistent internal padding.
- Use subtle borders where needed.
- Avoid unnecessary shadows.
- Use consistent typography and spacing.
- Apply hover effects only when the card is interactive.
- Do not make every card visually identical if its content requires a different hierarchy.

### 6.2 Borders

- Use the Border token for subtle separation.
- Avoid high-contrast borders around every component.
- Maintain consistency between card, input, and panel borders.
- Use stronger borders only for focus, selected, or important states.

### 6.3 Border radius

Initial radius references:

- Small: 6px
- Medium: 12px
- Large: 16px
- Extra Large: 24px
- Full: 9999px

Use radius values consistently according to component type.

Do not apply maximum rounding to every component.

### 6.4 Shadows

Shadows should create depth rather than visual noise.

Use:

- Subtle card shadows.
- Stronger shadows for elevated overlays and dialogs.
- Restrained Violet glow for selected brand elements.

Avoid strong shadows around every card or section.

---

## 7. Components and UI Patterns

All shared components should follow the same design principles.

### 7.1 Buttons

Button variants:

- Primary: Violet background with readable text.
- Secondary: Transparent or dark surface with a subtle border.
- Outline: Border-based secondary action.
- Text/Ghost: Minimal button for low-emphasis actions.

Button states:

- Default
- Hover
- Active
- Focus-visible
- Disabled
- Loading, when applicable

Guidelines:

- Use consistent heights and padding.
- Provide clear visual feedback.
- Maintain sufficient contrast.
- Use semantic button elements.
- Do not use buttons for navigation when a link is more appropriate.

### 7.2 Navigation

- The main navigation should be clear and predictable.
- Header may use a sticky or semi-transparent appearance.
- Navigation links must have visible hover and active states.
- Mobile navigation must be usable with keyboard and touch input.
- Use React Router navigation components rather than manually triggering page reloads.

### 7.3 Cards

Cards may be used for:

- Services
- Expertise
- Portfolio projects
- Company information
- Featured content

Cards should have consistent visual foundations but may use different layouts according to their content.

### 7.4 Forms

Forms should be accessible and easy to understand.

Guidelines:

- Every input must have a meaningful label.
- Validation errors must be clear and associated with the relevant input.
- Required fields must be identifiable.
- Focus states must be visible.
- Buttons must provide clear submission feedback.
- Form layouts must adapt to smaller screens.
- Use React Hook Form and Zod for form handling and validation where appropriate.

### 7.5 Modal and Dialog

- Use semantic dialog behavior.
- Maintain appropriate focus handling.
- Support keyboard interaction.
- Provide a clear close action.
- Prevent background interaction when a modal dialog is open.
- Ensure the dialog fits within smaller viewports.

### 7.6 Sliders and Carousels

Use sliders only when they provide a meaningful browsing experience.

Preferred use:

- Featured projects on the Homepage.
- Selected visual showcases where horizontal browsing improves the experience.

Guidelines:

- Provide accessible controls.
- Avoid automatic movement that distracts users.
- Support keyboard interaction where practical.
- Ensure touch interaction works on mobile.
- Avoid hiding essential content behind a difficult-to-use carousel.

---

## 8. Motion and Animation System

Motion is part of the website's experience and must be considered during component and page development.

The objective is to make the interface feel responsive and polished, not animated for the sake of animation.

### 8.1 Motion principles

- Subtle
- Smooth
- Purposeful
- Consistent
- Non-distracting
- Performance-conscious

Avoid excessive movement, long animations, and animations that delay access to important content.

### 8.2 Motion duration

Initial duration references:

| Token    |  Duration | Usage                                  |
| -------- | --------: | -------------------------------------- |
| Fast     |     150ms | Hover and small UI changes             |
| Normal   |     250ms | Buttons, cards, and common transitions |
| Slow     |     400ms | Larger visual transitions              |
| Entrance | 500–700ms | Selected page entrance animations      |

These are initial design references. Actual durations should be adjusted according to the interaction.

### 8.3 Easing

Use consistent easing functions.

Preferred references:

- Standard ease-out for entrance animations.
- Ease-in-out for transitions between states.
- Short ease-out transitions for hover interactions.

Avoid abrupt or overly elastic motion unless a specific interaction requires it.

### 8.4 Page entrance animations

When a user navigates to a new page, selected page elements may appear progressively.

Suggested order:

1. Main page heading or Hero content.
2. Supporting description.
3. Primary actions.
4. Main visual or illustration.
5. Subsequent content sections.
6. Cards and secondary details.

Use subtle opacity and transform transitions.

Avoid making users wait for all content to animate before interacting with the page.

### 8.5 Homepage animations

The Homepage may have a more distinctive entrance experience.

Possible effects:

- Progressive Hero content appearance.
- Subtle movement of background geometric shapes.
- Gentle reveal of featured project content.
- Small transitions as sections enter the viewport.
- Refined hover effects on interactive cards.

Homepage animations must remain lightweight and should not interfere with page performance.

### 8.6 Micro-interactions

Use small interactions for:

- Button hover and active states.
- Card hover.
- Navigation state changes.
- Modal opening and closing.
- Slider controls.
- Form feedback.
- Interactive icons.

Each animation should provide useful feedback or improve the perceived quality of the interface.

### 8.7 Reduced motion

Respect `prefers-reduced-motion`.

When reduced motion is enabled:

- Remove or minimize nonessential movement.
- Avoid large transforms and continuous animations.
- Keep important state changes understandable.
- Never rely on animation alone to communicate information.

### 8.8 Implementation principles

- Prefer CSS transitions and animations for simple effects.
- Use a dedicated animation library only if the project genuinely requires more complex orchestration.
- Avoid unnecessary JavaScript-driven animation.
- Use `transform` and `opacity` where possible.
- Avoid animating layout properties when a transform-based alternative is suitable.
- Ensure animations do not cause layout shifts.
- Do not introduce multiple animation systems without a clear reason.

---

## 9. Responsive Design

Responsive design is mandatory across all pages and components.

The initial visual priority is desktop, but the implementation must remain fully responsive.

### 9.1 Design reference viewports

| Device category | Reference viewport |
| --------------- | ------------------ |
| Large Desktop   | 1920 × 1080        |
| Desktop         | 1440 × 900         |
| Laptop          | 1366 × 768         |
| Tablet          | 768 × 1024         |
| Mobile          | 390 × 844          |

These are testing references, not the only supported dimensions.

### 9.2 Initial breakpoint references

The following values are initial guidelines and may be refined during implementation:

| Breakpoint    |            Width | Typical purpose                             |
| ------------- | ---------------: | ------------------------------------------- |
| Large Desktop | 1440px and above | Spacious desktop layouts                    |
| Desktop       |           1200px | Standard desktop adjustments                |
| Tablet        |            900px | Reduced columns and navigation changes      |
| Mobile        |            640px | Single-column layouts and mobile navigation |
| Small Mobile  |            480px | Compact spacing and typography              |

Use CSS media queries when the layout genuinely needs to change.

Prefer fluid sizing, `clamp()`, flexible containers, Grid, and Flexbox where they can solve the problem without unnecessary breakpoints.

### 9.3 Mobile guidelines

Mobile layouts must be intentionally designed rather than simply scaled down.

Pay particular attention to:

- Navigation and menu interaction.
- Hero composition and text hierarchy.
- Heading sizes and line lengths.
- Button size and touch targets.
- Card layout and spacing.
- Image proportions.
- Form usability.
- Footer organization.
- Modal and dialog dimensions.
- Horizontal overflow.
- Background decoration positioning.

### 9.4 Responsive behavior

Examples:

- Multi-column card grids may become two-column or single-column layouts.
- Desktop navigation may become a mobile menu.
- Two-column Hero layouts may stack vertically.
- Large decorative elements may be resized, repositioned, or hidden.
- Project cards may change their image-to-content proportions.
- Section spacing and typography may scale fluidly.

Do not force all sections into the same responsive pattern.

### 9.5 Responsive acceptance criteria

- No unintended horizontal scrolling.
- No clipped content.
- No overlapping text or controls.
- Images maintain suitable proportions.
- Navigation remains accessible.
- Buttons and form controls remain usable.
- Content hierarchy remains clear.
- Decorative elements do not obstruct content.
- Layout works between the defined reference sizes, not just at the exact test dimensions.

---

## 10. Images, Illustrations, and Icons

### 10.1 Images

Images must support the professional identity of the company.

Preferred visual direction:

- High-quality technology and workspace imagery.
- Clean software and product screenshots.
- Abstract technical illustrations.
- Carefully selected project visuals.
- Consistent image treatment and composition.

Guidelines:

- Avoid unrelated stock imagery.
- Avoid low-quality or inconsistent image styles.
- Use appropriate aspect ratios.
- Optimize image sizes.
- Use lazy loading for noncritical below-the-fold images.
- Provide meaningful alternative text for informative images.
- Use empty alternative text for purely decorative images.

### 10.2 Portfolio authenticity

The initial portfolio may contain conceptual projects.

Any fictional or illustrative project must be clearly identified as a concept project or illustrative example.

Do not present invented clients, testimonials, employees, company history, or performance statistics as real.

### 10.3 Icons

- Use a consistent icon family and visual weight.
- Prefer clean, simple, line-based icons.
- Avoid mixing unrelated icon styles.
- Use icons to support meaning, not as unnecessary decoration.
- Interactive icons must have accessible labels.

---

## 11. Accessibility

Accessibility is a core implementation requirement.

### Requirements

- Use semantic HTML.
- Maintain logical heading hierarchy.
- Provide keyboard navigation.
- Use visible focus states.
- Associate form labels with their inputs.
- Provide accessible names for interactive controls.
- Maintain sufficient text and control contrast.
- Do not communicate information through color alone.
- Respect reduced-motion preferences.
- Ensure dialogs and menus support keyboard interaction.
- Use appropriate alternative text for images.
- Avoid inaccessible custom controls when native elements are sufficient.

Accessibility must be considered during implementation rather than postponed until the final stage.

---

## 12. Performance and Rendering

The visual experience must not compromise performance.

Guidelines:

- Avoid unnecessary dependencies.
- Avoid excessive animation.
- Optimize images and other static assets.
- Lazy-load noncritical content where appropriate.
- Avoid unnecessary component re-renders.
- Keep CSS modular and maintainable.
- Prefer simple solutions over unnecessary abstraction.
- Avoid large visual assets when lightweight alternatives are sufficient.

React Compiler is configured in the project. Components should follow React's supported patterns and should not introduce unnecessary manual memoization without a clear reason.

---

## 13. Design Consistency Rules

- Use existing design tokens instead of repeatedly writing arbitrary values.
- Keep component styles consistent across pages.
- Avoid introducing new colors without documenting their purpose.
- Avoid introducing new typography styles without a clear hierarchy.
- Reuse shared components where appropriate.
- Do not create abstractions that make simple components unnecessarily complex.
- Keep page-specific visual treatments consistent with the overall brand.
- Do not sacrifice usability for visual effects.

When a new design requirement conflicts with an existing token or guideline, evaluate the impact and update this document when the change is intentional.

---

## 14. Design System Validation

Before considering the Design System complete, verify the following:

### Visual validation

- [ ] Dark theme is consistent.
- [ ] Brand colors are used according to their roles.
- [ ] Typography hierarchy is clear.
- [ ] Spacing is consistent.
- [ ] Cards, buttons, and forms share a coherent visual language.
- [ ] Geometric background elements remain subtle.
- [ ] Gradients are used selectively.
- [ ] Shadows and borders do not create visual clutter.

### Motion validation

- [ ] Motion durations are consistent.
- [ ] Page entrance animations follow a clear hierarchy.
- [ ] Hover and active states are defined.
- [ ] Homepage motion is purposeful.
- [ ] Reduced-motion preferences are respected.
- [ ] Animations do not block interaction.

### Responsive validation

- [ ] Large desktop layout is balanced.
- [ ] Standard desktop layout works.
- [ ] Tablet layout is usable.
- [ ] Mobile layout is intentionally designed.
- [ ] Small mobile layout does not overflow.
- [ ] Navigation, cards, forms, and dialogs work across screen sizes.

### Accessibility validation

- [ ] Semantic HTML is used.
- [ ] Keyboard interaction works.
- [ ] Focus states are visible.
- [ ] Text contrast is sufficient.
- [ ] Form labels and errors are accessible.
- [ ] Images have appropriate alternative text.

---

## 15. Source of Truth

This document defines the intended design language of Erfan Technology Group.

The actual CSS implementation must remain aligned with:

- `src/styles/tokens.css`
- `src/styles/reset.css`
- `src/styles/global.css`

If a token is changed, update the relevant implementation and this document when necessary.

Do not assume that a design guideline has already been implemented merely because it is documented here.

The Design System is a living specification and may be refined as the website is implemented and tested.

---

**End of Design System Specification**
