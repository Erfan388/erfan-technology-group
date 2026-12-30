# Design System — Erfan Technology Group

> **Document status:** Initial specification  
> **Project:** Erfan Technology Group  
> **Purpose:** Define the visual language, interface standards, motion principles, and responsive behavior of the
> website.  
> **Theme:** Dark-only  
> **Design direction:** Premium, Minimal, Modern, Technology-oriented, and Professional

---

## 1. Design Philosophy

Erfan Technology Group should communicate technical expertise, reliability, innovation, and professional collaboration.

The website must feel like the digital presence of a serious technology company, not a generic agency template or an
overly futuristic experimental interface.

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
|---------------|----------------------|-----------|-------------------------------------------|
| Deep Charcoal | Primary Background   | `#101014` | Main page background                      |
| Dark Graphite | Secondary Background | `#181820` | Secondary sections and surfaces           |
| Elevated Card | Card Surface         | `#20202A` | Cards and elevated containers             |
| Violet        | Primary Brand        | `#8B5CF6` | Primary actions and brand emphasis        |
| Classic Blue  | Secondary Brand      | `#2563EB` | Secondary emphasis and selected gradients |
| Emerald       | Accent               | `#35D07F` | Limited highlights and status accents     |
| Soft White    | Primary Text         | `#F4F2F8` | Headings and primary text                 |
| Muted Gray    | Secondary Text       | `#A3A1AE` | Descriptions and supporting text          |
| Border        | Default Border       | `#30303B` | Borders and separators                    |

**Additional interface colors:**

The following tokens provide additional visual hierarchy and subtle separation within the dark interface.

| CSS Token | Hex | Purpose |
|---|---|---|
| `--color-text-muted` | `#777582` | Muted metadata, secondary labels, and low-emphasis text |
| `--color-border-subtle` | `#252530` | Subtle separators and low-contrast surface boundaries |

**Usage guidelines:**

- Use muted text only for content that does not require primary attention.
- Maintain sufficient readability when using muted text.
- Prefer subtle borders for separation between closely related interface elements.
- Use the default border token when stronger visual separation is necessary.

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

### 2.3 Gradient Guidelines

Gradients are an important supporting element of the visual identity. They should enhance depth, dimension, and visual
hierarchy without overwhelming the interface.

The primary gradient direction is based on the relationship between Violet and Classic Blue.

**Preferred gradient combinations:**

- Violet → Classic Blue.
- Classic Blue → Violet.
- Violet with transparent dark tones.
- Classic Blue with transparent dark tones.
- Subtle Emerald transitions for limited accent purposes.

**Color roles within gradients:**

- **Violet:** The primary brand color. It should establish the strongest visual identity and remain the dominant brand
  accent.
- **Classic Blue:** An important complementary color. It may have a noticeable presence in geometric decorations,
  background compositions, rings, lines, and layered visual elements.
- **Emerald:** A limited supporting accent. It should be used sparingly and must not compete with Violet or Classic
  Blue.
- **Dark Charcoal:** Provides visual depth and allows colored elements to stand out without excessive brightness.

**Gradient usage guidelines:**

- Prefer smooth, balanced transitions between Violet and Classic Blue.
- Use gradients to enhance geometric shapes, create atmospheric backgrounds, and establish visual depth.
- Gradients may be applied to selected geometric decorations, Hero compositions, visual highlights, and carefully chosen
  interactive elements.
- Use different gradient directions and proportions when appropriate to create visual variety.
- Allow Classic Blue to be visually recognizable rather than reducing it to an almost invisible secondary accent.
- Use transparency and darker color transitions to integrate gradients naturally into the dark theme.
- Avoid applying gradients to every component or section.
- Avoid excessive saturation, harsh transitions, and large areas of competing colors.
- Emerald must remain a limited accent.
- Maintain sufficient contrast and readability around all gradient compositions.

Gradients should contribute to a sophisticated, modern, and professional appearance while preserving the classic visual
character of the website.

### 2.4 Semantic Colors

Semantic colors communicate interface states and provide consistent feedback across the website. They must remain
distinct from the primary brand color system.

Use the following existing CSS tokens:

| CSS Token         | Hex       | Purpose                                            |
|-------------------|-----------|----------------------------------------------------|
| `--color-success` | `#35D07F` | Successful actions and positive feedback           |
| `--color-error`   | `#EF4444` | Validation errors and critical feedback            |
| `--color-warning` | `#F59E0B` | Warnings and attention-required states             |
| `--color-info`    | `#3B82F6` | Informational messages and neutral status feedback |

**Color distinction:**

- `--color-brand-primary` (`#8B5CF6`) represents the primary brand identity.
- `--color-brand-secondary` (`#2563EB`) represents the secondary brand color.
- `--color-info` (`#3B82F6`) is reserved for semantic informational states.

Although the brand secondary color and informational color are both blue-based, they serve different purposes and must
remain separate tokens.

**Usage guidelines:**

- Use semantic colors only when their meaning is relevant.
- Do not use semantic colors as general decorative accents.
- Maintain sufficient contrast against dark surfaces.
- Do not communicate status through color alone.
- Pair important status colors with appropriate text, icons, or other visual indicators.

---

## 3. Typography

The typography system uses two primary font families.

### 3.1 Font Families

The typography system uses two primary font families defined through centralized CSS tokens.

| CSS Token | Font Family | Primary Usage |
|---|---|---|
| `--font-body` | Inter | Body text, navigation, buttons, forms, labels, and general interface content |
| `--font-display` | Space Grotesk | Display headings, Hero titles, and selected expressive visual statements |

**Typography guidelines:**

- Use Inter as the default interface and body font.
- Use Space Grotesk primarily for headings and selected display content.
- Maintain consistent font usage across all pages.
- Avoid introducing additional font families without a clear design requirement.
- Ensure both font families load correctly and have appropriate fallback fonts.

Typography must remain readable and consistent. Space Grotesk should not be used indiscriminately for every text element.

### 3.2 Typography Hierarchy

The typography system follows a consistent hierarchy based on the existing design tokens.

| Role         | CSS Token          | Desktop Reference | Usage                                       |
|--------------|--------------------|------------------:|---------------------------------------------|
| Display      | `--font-size-6xl`  |              60px | Large Hero titles and expressive statements |
| Heading 1    | `--font-size-5xl`  |              48px | Main page headings                          |
| Heading 2    | `--font-size-4xl`  |              36px | Major section headings                      |
| Heading 3    | `--font-size-3xl`  |              30px | Subsection headings                         |
| Heading 4    | `--font-size-2xl`  |              24px | Card and component headings                 |
| Heading 5    | `--font-size-xl`   |              20px | Small component headings                    |
| Body Large   | `--font-size-lg`   |              18px | Introductory descriptions                   |
| Body Regular | `--font-size-base` |              16px | General content                             |
| Body Small   | `--font-size-sm`   |              14px | Supporting information                      |
| Caption      | `--font-size-xs`   |              12px | Metadata and compact labels                 |

These values represent initial desktop references. Responsive adjustments are expected where necessary.

### 3.2.1 Font Weights

Use the following font-weight tokens:

| Token                    | Value | Typical Usage                                |
|--------------------------|------:|----------------------------------------------|
| `--font-weight-regular`  |   400 | Body text                                    |
| `--font-weight-medium`   |   500 | Navigation, labels, and secondary emphasis   |
| `--font-weight-semibold` |   600 | Headings and important interface elements    |
| `--font-weight-bold`     |   700 | Strong emphasis and selected display content |

Avoid using bold weights excessively.

### 3.2.2 Line Heights

| Token                   | Value | Usage                                     |
|-------------------------|------:|-------------------------------------------|
| `--line-height-tight`   |   1.1 | Large display headings                    |
| `--line-height-heading` |   1.2 | Standard headings                         |
| `--line-height-normal`  |   1.5 | General interface and body text           |
| `--line-height-relaxed` |   1.7 | Longer paragraphs and descriptive content |

Maintain comfortable readability and avoid excessively compressed text.

### 3.2.3 Responsive Typography

- Use fluid sizing or responsive adjustments when appropriate.
- Reduce large heading sizes on smaller screens.
- Prevent headings from creating horizontal overflow.
- Maintain readable paragraph line lengths.
- Preserve the visual hierarchy across all viewport sizes.
- Avoid unnecessarily small text on mobile devices.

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

### 4.1 Base Spacing Scale

The spacing system is based on a consistent 4px foundation.

Use the existing CSS spacing tokens throughout the application.

| CSS Token    | Value |
|--------------|------:|
| `--space-1`  |   4px |
| `--space-2`  |   8px |
| `--space-3`  |  12px |
| `--space-4`  |  16px |
| `--space-6`  |  24px |
| `--space-8`  |  32px |
| `--space-10` |  40px |
| `--space-12` |  48px |
| `--space-16` |  64px |
| `--space-20` |  80px |
| `--space-24` |  96px |

### Spacing Usage Guidelines

- Use smaller spacing values for compact component elements.
- Use medium spacing values for internal component layouts.
- Use larger spacing values for section separation and major page compositions.
- Maintain consistent spacing between related elements.
- Use responsive adjustments when the available viewport requires a more compact layout.
- Prefer existing spacing tokens over arbitrary pixel values.
- Avoid introducing additional spacing values without a clear design requirement.

Spacing should establish a consistent visual rhythm while preserving sufficient negative space.

### 4.2 Container and Layout Dimensions

The website uses centralized layout tokens to maintain consistent content alignment and responsive horizontal spacing.

Use the following CSS tokens:

| CSS Token             | Value                       | Purpose                                     |
|-----------------------|-----------------------------|---------------------------------------------|
| `--container-width`   | `88rem`                     | Maximum width of primary content containers |
| `--container-padding` | `clamp(1.25rem, 4vw, 3rem)` | Responsive horizontal container padding     |
| `--header-height`     | `5rem`                      | Reference height for the primary header     |

**Container guidelines:**

- Use a centered container for primary page content.
- Respect the maximum width defined by `--container-width`.
- Use `--container-padding` for consistent horizontal spacing.
- Allow container dimensions to adapt naturally to smaller viewports.
- Maintain consistent alignment between headers, sections, and footers.
- Avoid hardcoded widths that cause horizontal overflow.
- Full-width backgrounds may extend beyond the primary content container when appropriate.

The header should use `--header-height` as its standard desktop height. Responsive header adjustments may be introduced
when required by the navigation layout.

Container dimensions should remain consistent across pages unless a specific layout requirement justifies an intentional
variation.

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

Geometric decorations are a defining part of the visual identity of Erfan Technology Group.

The website should use carefully composed geometric forms, refined color transitions, and subtle visual layers to create
a distinctive technology-oriented atmosphere.

The initial Design System Preview Hero section establishes the primary visual reference. Its simple geometric
composition, restrained gradients, and balanced use of negative space should be preserved as the foundation of the
visual language.

The overall appearance must remain modern, minimal, professional, and classic rather than experimental or excessively
futuristic.

### 5.1 Preferred Geometric Elements

The visual language may include a wider range of geometric forms while maintaining simplicity and visual consistency.

Preferred elements include:

- Large circles and partial circles.
- Thin circular outlines and concentric rings.
- Open rings and incomplete circular forms.
- Simple arcs and curved lines.
- Parallel lines and diagonal linear compositions.
- Intersecting lines and carefully arranged line patterns.
- Subtle grids and technical patterns.
- Rectangular and square geometric forms.
- Rounded geometric shapes.
- Layered circles and overlapping translucent forms.
- Abstract polygons and restrained angular compositions.
- Soft radial gradients and atmospheric light effects.
- Minimal geometric combinations with different scales and proportions.

More visually distinctive compositions are encouraged when they remain balanced, purposeful, and consistent with the
brand.

### 5.2 Color and Geometric Composition

Color must contribute to the structure and visual meaning of geometric decorations rather than being applied randomly.

**Violet**

- Represents the primary brand identity.
- May be used for important geometric shapes, rings, outlines, and visual focal points.
- Should provide the strongest brand recognition within a composition.

**Classic Blue**

- Acts as an important complementary color to Violet.
- May be used prominently in selected geometric shapes, circular outlines, arcs, parallel lines, and layered
  compositions.
- Can create contrast, depth, and visual balance alongside Violet.
- Should remain recognizable and should not be limited to barely visible details.

**Emerald**

- Should be used sparingly.
- May highlight a small geometric detail or provide a limited visual contrast.
- Must not compete with Violet and Classic Blue.

**Dark Background Tones**

- Should provide the main visual foundation.
- May be used within gradients, translucent layers, and overlapping shapes.
- Must preserve sufficient contrast and keep the composition integrated with the dark theme.

### 5.3 Visual Composition

- Prefer carefully composed geometric arrangements over complex illustrations.
- Use a limited number of elements with intentional positioning.
- Combine circles, rings, arcs, lines, and angular forms when they create a balanced composition.
- Use variations in scale, position, opacity, thickness, and spacing.
- Combine Violet and Classic Blue through gradients, overlapping forms, or separate geometric elements.
- Use transparency and subtle lighting to create depth without excessive glow.
- Allow selected geometric elements to extend beyond section boundaries when appropriate.
- Prefer asymmetrical but balanced compositions over repetitive and predictable arrangements.
- Maintain sufficient negative space around important content.
- Use geometric compositions to guide visual attention without distracting from the message.

### 5.4 Usage Guidelines

- Decorations must remain secondary to the main content.
- Use restrained opacity and controlled contrast.
- Avoid excessive glow, blur, and lighting effects.
- Avoid filling every available background area with decorative elements.
- Do not repeat identical geometric compositions across every page.
- Maintain a consistent visual language while allowing page-specific compositions.
- Use different geometric arrangements to give individual sections their own visual character.
- Avoid unnecessary complexity and decorative elements without a clear visual purpose.
- Avoid overly complex 3D objects and experimental futuristic visuals.
- Decorative elements must not interfere with text readability, navigation, or interaction.
- Ensure decorations do not create horizontal overflow on smaller screens.
- Reduce, reposition, or hide decorative elements when necessary on mobile devices.

### 5.5 Page-Specific Application

**Homepage**

- The Hero section may use the most distinctive geometric composition on the website.
- Large circles, rings, arcs, layered shapes, and parallel lines are preferred visual elements.
- Violet and Classic Blue may be combined to create the main geometric focal point.
- Subtle radial gradients and layered transparency may enhance depth.
- Other sections may use smaller and more restrained geometric details.
- Featured projects and important content must remain visually dominant.

**About, Services, and Expertise**

- Use subtle geometric decorations to establish visual rhythm and section identity.
- Prefer simple shapes, circular outlines, arcs, and linear compositions.
- Use Violet and Classic Blue selectively to complement section backgrounds.
- Avoid excessive decoration around text-heavy content.

**Portfolio**

- Project imagery must remain the primary visual focus.
- Geometric elements may be used as supporting background details.
- Use restrained compositions that do not compete with project visuals.
- Allow individual project presentations to have their own visual character while following the same design language.

**Contact and Start a Project**

- Use restrained geometric compositions and subtle gradients.
- Selected circular forms, arcs, and linear elements may provide visual interest.
- Maintain a clean and focused environment around forms and calls to action.
- Ensure that decorative elements never interfere with form usability or readability.

### 5.6 Visual Identity Consistency

All geometric decorations must contribute to a recognizable and consistent visual identity.

The combination of simple geometric forms, Violet and Classic Blue, dark backgrounds, restrained gradients, and
carefully controlled visual depth should become a recurring visual signature of Erfan Technology Group.

The goal is not to make every page look identical, but to ensure that different compositions still feel like parts of
the same brand.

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

### 6.3 Border Radius

The border-radius system provides consistent corner treatments across components and visual elements.

Use the existing radius tokens:

| CSS Token       |  Value | Typical Usage                                        |
|-----------------|-------:|------------------------------------------------------|
| `--radius-sm`   |    6px | Small controls and compact elements                  |
| `--radius-md`   |   12px | Buttons, inputs, and standard components             |
| `--radius-lg`   |   16px | Cards and medium-sized containers                    |
| `--radius-xl`   |   24px | Large cards and selected visual panels               |
| `--radius-2xl`  |   32px | Large visual containers and selected compositions    |
| `--radius-full` | 9999px | Pills, circular elements, and fully rounded controls |

### Border Radius Guidelines

- Use radius values consistently according to component size and purpose.
- Avoid applying maximum rounding to every component.
- Prefer moderate rounding for standard interface elements.
- Larger radii may be used for prominent visual containers.
- Use fully rounded shapes for pills and intentionally circular elements.
- Maintain consistency between related components.

### 6.4 Shadows

Shadows should create controlled depth and separation without introducing visual noise.

Use the existing shadow tokens:

| CSS Token              | Value                            | Usage                                  |
|------------------------|----------------------------------|----------------------------------------|
| `--shadow-card`        | `0 8px 32px rgb(0 0 0 / 20%)`    | Standard cards and subtle elevation    |
| `--shadow-elevated`    | `0 16px 48px rgb(0 0 0 / 30%)`   | Elevated panels, dialogs, and overlays |
| `--shadow-glow-violet` | `0 0 32px rgb(139 92 246 / 15%)` | Selected Violet brand highlights       |

### 6.5 Z-Index System

The website uses a centralized z-index scale to maintain predictable stacking behavior.

Use the existing CSS tokens:

| CSS Token      | Value | Usage                                      |
|----------------|------:|--------------------------------------------|
| `--z-base`     |     0 | Default content layer                      |
| `--z-dropdown` |    10 | Dropdowns and floating menus               |
| `--z-sticky`   |    20 | Sticky headers and navigation elements     |
| `--z-overlay`  |    30 | Background overlays                        |
| `--z-modal`    |    40 | Modal dialogs and prominent overlays       |
| `--z-toast`    |    50 | Toast notifications and temporary feedback |

### Z-Index Guidelines

- Use existing z-index tokens instead of arbitrary numeric values.
- Maintain a predictable stacking hierarchy.
- Keep dropdowns above normal content.
- Ensure sticky navigation remains above standard page sections.
- Place modal dialogs above their associated overlays.
- Keep toast notifications visible above other interface layers.
- Avoid unnecessary stacking contexts.
- Do not increase z-index values without identifying the actual stacking requirement.

The stacking system should remain simple, consistent, and maintainable.

### Shadow Guidelines

- Use shadows to establish visual depth and hierarchy.
- Avoid applying strong shadows to every card or section.
- Use elevated shadows only when an element requires additional visual separation.
- Apply Violet glow selectively to important brand elements.
- Avoid excessive glow around geometric decorations.
- Prefer subtle shadows that integrate naturally with the dark background.
- Do not use shadows as a replacement for appropriate surface contrast or borders.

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

### 8.2 Motion Duration

The motion system uses centralized duration tokens to maintain consistent timing across interface interactions.

Use the existing CSS tokens:

| CSS Token           |   Value | Typical Usage                          |
|---------------------|--------:|----------------------------------------|
| `--duration-fast`   | `150ms` | Hover states and small UI changes      |
| `--duration-normal` | `250ms` | Buttons, cards, and common transitions |
| `--duration-slow`   | `400ms` | Larger visual transitions              |

**Extended duration references:**

Page entrance animations may use durations between `500ms` and `700ms` when appropriate. This is a design reference, not
an existing CSS token.

**Usage guidelines:**

- Prefer existing duration tokens for standard interactions.
- Use shorter durations for small interface changes.
- Use longer durations only when the visual transition requires additional time.
- Avoid unnecessarily long animations.
- Keep related interactions consistent.
- Do not introduce additional duration tokens without a clear implementation requirement.

Actual animation duration should be selected according to the importance, complexity, and context of the interaction.

### 8.3 Easing

Use the existing standard easing token for consistent motion behavior.

**Standard easing token:**

`--ease-standard: cubic-bezier(0.2, 0.8, 0.2, 1)`

### Easing Guidelines

- Use the standard easing token for common interface transitions.
- Prefer smooth ease-out behavior for entrance animations.
- Use controlled transitions for hover, focus, and active states.
- Avoid abrupt motion and excessive elastic effects.
- Keep easing behavior consistent between related components.
- Introduce alternative easing functions only when a specific interaction requires a clearly different motion behavior.

The easing system should make interactions feel smooth, responsive, and professional.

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
|-----------------|--------------------|
| Large Desktop   | 1920 × 1080        |
| Desktop         | 1440 × 900         |
| Laptop          | 1366 × 768         |
| Tablet          | 768 × 1024         |
| Mobile          | 390 × 844          |

These are testing references, not the only supported dimensions.

### 9.2 Initial breakpoint references

The following values are initial guidelines and may be refined during implementation:

| Breakpoint    |            Width | Typical purpose                             |
|---------------|-----------------:|---------------------------------------------|
| Large Desktop | 1440px and above | Spacious desktop layouts                    |
| Desktop       |           1200px | Standard desktop adjustments                |
| Tablet        |            900px | Reduced columns and navigation changes      |
| Mobile        |            640px | Single-column layouts and mobile navigation |
| Small Mobile  |            480px | Compact spacing and typography              |

Use CSS media queries when the layout genuinely needs to change.

Prefer fluid sizing, `clamp()`, flexible containers, Grid, and Flexbox where they can solve the problem without
unnecessary breakpoints.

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

### 9.6 Minimum Viewport Support

The website must support viewport widths starting from `320px`.

The global CSS foundation defines a minimum width of `320px` for both the HTML document and the body.

**Requirements:**

- Maintain usable layouts at widths of `320px` and above.
- Prevent unintended horizontal overflow.
- Ensure navigation, buttons, forms, and cards remain usable.
- Adjust typography and spacing when necessary.
- Resize, reposition, or hide decorative elements that create overflow.
- Avoid fixed-width components that exceed the available viewport.

Viewport widths below `320px` are outside the current minimum support target.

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

### Focus Indicator Specification

The global interface uses a consistent visible focus indicator for keyboard-accessible elements.

**Current implementation reference:**

- Outline width: `2px`
- Outline style: `solid`
- Outline color: `--color-brand-primary`
- Outline offset: `4px`

Use the `:focus-visible` pseudo-class to display focus indicators when keyboard navigation requires them.

Focus indicators must remain clearly visible against the surrounding interface and must not be removed without an accessible alternative.

### Reduced Motion Implementation

The global stylesheet includes a reduced-motion media query based on `prefers-reduced-motion: reduce`.

When this preference is active, global animation and transition durations are reduced to `0.01ms`, animation iteration is limited to one, and smooth scrolling is disabled.

Components must not introduce motion behavior that ignores this global accessibility requirement.

Important interface state changes must remain understandable without animation.

### Global Interface Defaults

The global stylesheet establishes consistent browser-level visual behavior across the application.

**Current implementation reference:**

- Color scheme: Dark-only using `color-scheme: dark`.
- Default font family: `--font-body`.
- Font synthesis: Disabled.
- Text rendering: Optimized for readability.
- Font smoothing: Enabled for supported platforms.
- Global background: `--color-background`.
- Default text color: `--color-text-primary`.
- Text selection background: `--color-brand-primary`.
- Text selection foreground: `--color-text-primary`.

**Implementation guidelines:**

- Maintain a consistent dark color scheme across all pages.
- Avoid unnecessary local overrides of global typography defaults.
- Ensure selected text remains readable.
- Preserve consistent global text and background colors.
- Introduce global overrides only when a specific requirement justifies them.

### Browser Reset and Element Defaults

The global reset stylesheet establishes predictable baseline behavior across supported browsers.

**Current implementation reference:**

- Universal `box-sizing: border-box`.
- Consistent default margin removal.
- Minimum document and body width of `320px`.
- Minimum body height of `100vh`.
- Smooth scrolling by default.
- Standardized text scaling behavior.
- Responsive maximum width for images, pictures, videos, canvas, and SVG elements.
- Block-level rendering for common media elements.
- Inherited font settings for form controls.
- Inherited text color for buttons and form controls.
- Pointer cursor for buttons.
- Removal of default link decoration.
- Removal of default list markers and padding.

**Implementation guidelines:**

- Preserve predictable sizing behavior across components.
- Ensure media elements remain responsive.
- Avoid unnecessary browser-default styling inconsistencies.
- Maintain usable form controls and interactive elements.
- Do not override native browser behavior when it provides better accessibility or usability.

Any additional reset rule should have a clear cross-browser or design-system justification.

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

React Compiler is configured in the project. Components should follow React's supported patterns and should not
introduce unnecessary manual memoization without a clear reason.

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

When a new design requirement conflicts with an existing token or guideline, evaluate the impact and update this
document when the change is intentional.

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

This document defines the intended design language, visual standards, and interface behavior of Erfan Technology Group.

The implementation must remain aligned with the following CSS foundation:

| File | Responsibility |
|---|---|
| `src/styles/tokens.css` | Centralized design tokens, including colors, typography, spacing, layout, shadows, motion, and stacking values |
| `src/styles/reset.css` | Browser normalization, box sizing, default element behavior, and minimum viewport constraints |
| `src/styles/global.css` | Global typography, theme configuration, base colors, focus indicators, and accessibility-related global behavior |

**Source of truth rules:**

- `tokens.css` is the implementation reference for centralized design token values.
- This document defines the intended design decisions and usage guidelines.
- Shared component styles should consume existing tokens whenever appropriate.
- If a token changes, update the relevant implementation and this document.
- If a new design requirement conflicts with an existing token or guideline, evaluate the impact before changing either.
- Do not assume that a documented design guideline has already been implemented.
- Do not introduce undocumented global design values without a clear reason.

The Design System is a living specification and may evolve as the website is implemented, reviewed, and tested.

Any intentional deviation from this specification should be documented and justified.
