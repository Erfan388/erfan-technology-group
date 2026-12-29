# Development Roadmap — Erfan Technology Group

## 1. Purpose

This roadmap defines the development stages, implementation order, dependencies, and acceptance criteria for Erfan Technology Group.

Development must proceed incrementally.

Each stage should be reviewed and validated before dependent work begins.

Do not skip stages or start large implementation tasks without confirming that their prerequisites are ready.

## 2. Development Principles

- Build the project in small, reviewable stages.
- Follow the approved project documentation.
- Prioritize maintainability over unnecessary complexity.
- Keep the implementation aligned with the design system.
- Validate responsive behavior throughout development.
- Run the project's quality checks after meaningful changes.
- Do not introduce unapproved features or dependencies.
- Do not present fictional portfolio content as real client work.

## 3. Current Project Status

### Completed

**Stage 01 — Project Foundation**

- Vite + React + TypeScript setup
- React Compiler configuration
- Oxlint configuration
- Prettier configuration
- Development and production scripts
- TypeScript build checks

**Stage 02 — CSS Foundation**

- Design tokens
- CSS reset
- Global styles
- Typography foundation
- Global stylesheet integration
- Font loading configuration

**Stage 03 — Design System Preview**

- Initial visual preview
- Color palette validation
- Typography validation
- Spacing and surface review
- Initial component appearance review

The visual direction has been reviewed and accepted as a starting point.

### Validation Status

The latest `npm run check` completed successfully:

- Prettier: Passed
- Oxlint: 0 warnings and 0 errors
- TypeScript: Passed
- Vite production build: Passed

### Documentation In Progress

- `PROJECT.md`
- `BUSINESS.md`
- `DESIGN_SYSTEM.md`
- `ARCHITECTURE.md`
- `ROADMAP.md`

Documentation must be reviewed for consistency before the main application implementation begins.

## 4. Development Stages

## Stage 04 — Documentation Completion

### Objectives

Complete the project documentation required for reliable development.

### Tasks

- Finalize `PROJECT.md`.
- Finalize `BUSINESS.md`.
- Finalize `DESIGN_SYSTEM.md`.
- Finalize `ARCHITECTURE.md`.
- Finalize `ROADMAP.md`.
- Create `CONTENT_GUIDELINES.md`.
- Create `AGENTS.md`.
- Review and update `README.md`.
- Resolve conflicts between documentation files.

### Acceptance Criteria

- All core project requirements are documented.
- Page scope and route definitions are consistent.
- Business services and expertise categories are clearly distinguished.
- Design tokens and visual standards are consistent.
- Architecture and naming conventions are documented.
- Content authenticity rules are explicit.
- AI coding-agent instructions are clear.
- No unresolved major architectural decisions remain.

## Stage 05 — Repository and Application Audit

### Objectives

Inspect the existing repository before building the actual website.

### Tasks

- Review the existing source files.
- Inspect the current Vite and React configuration.
- Review CSS token usage.
- Inspect the Design System Preview implementation.
- Identify temporary preview code.
- Identify unused dependencies and files.
- Verify existing scripts and quality checks.
- Prepare an implementation plan based on the actual repository state.

### Acceptance Criteria

- The agent understands the existing repository.
- No existing configuration is replaced unnecessarily.
- Temporary and production code are clearly distinguished.
- The implementation plan reflects the actual source tree.
- The plan is approved before major implementation begins.

## Stage 06 — Application Architecture and Shared Foundation

### Objectives

Establish the reusable application structure.

### Tasks

- Configure the main application router.
- Implement `MainLayout`.
- Implement the shared Header.
- Implement the shared Footer.
- Implement the Container component.
- Implement the Button component.
- Implement the SectionHeading component.
- Establish reusable responsive layout patterns.
- Implement global interaction and focus conventions.

### Acceptance Criteria

- All seven primary routes are accessible.
- Shared navigation works without full page reloads.
- Header and Footer are consistent across pages.
- Components follow the architecture and design system.
- Responsive behavior is established.
- Keyboard navigation and visible focus states work.
- Quality checks pass.

## Stage 07 — Core UI Components

### Objectives

Build the reusable interface elements needed by the pages.

### Tasks

- Implement reusable cards.
- Implement the slider or carousel where needed.
- Implement modal or dialog patterns where required.
- Establish consistent form field components.
- Establish reusable section layouts.
- Implement loading, empty, hover, active, and disabled states where applicable.

### Acceptance Criteria

- Components are reusable and appropriately typed.
- Components follow design tokens.
- Interaction states are consistent.
- Components work across relevant screen sizes.
- Components support keyboard and accessibility requirements.
- No unnecessary abstraction is introduced.

## Stage 08 — Data Models and Static Content

### Objectives

Separate structured content from page presentation.

### Tasks

- Define shared TypeScript data types.
- Create the company data module.
- Create the services data module.
- Create the expertise data module.
- Create the portfolio projects data module.
- Prepare project categories and filtering data.
- Review all initial English content.

### Acceptance Criteria

- Data is separated from presentation components.
- Data structures are properly typed.
- Services and Expertise have distinct descriptions and purposes.
- Portfolio entries are clearly identified as conceptual or illustrative.
- No fictional client, testimonial, employee, or achievement is presented as real.

## Stage 09 — Main Page Implementation

Implement the pages in this order:

### 9.1 Home

Objectives:

- Introduce the company.
- Communicate the main value proposition.
- Present key services.
- Highlight selected expertise.
- Showcase featured portfolio projects.
- Provide clear calls to action.

Acceptance Criteria:

- The page communicates the company's positioning clearly.
- Hero layout and visual hierarchy are polished.
- Featured content uses reusable components.
- Animations are subtle and purposeful.
- The page works across supported viewport sizes.

### 9.2 About Us

Objectives:

- Present the company concept and philosophy.
- Explain the approach to technology and collaboration.
- Communicate the company's positioning honestly.

Acceptance Criteria:

- Content aligns with `BUSINESS.md`.
- No unsupported company history or team claims are introduced.
- Page sections follow the design system.

### 9.3 Services

Objectives:

- Present the seven service categories.
- Explain what customers can receive.
- Guide visitors toward relevant next steps.

Acceptance Criteria:

- Services match the approved business definitions.
- Each service has a clear and distinct description.
- Service cards and sections are responsive.
- Calls to action work correctly.

### 9.4 Expertise

Objectives:

- Present the technical knowledge areas.
- Communicate technical capabilities separately from service offerings.

Acceptance Criteria:

- All approved expertise categories are represented.
- The distinction between Services and Expertise is preserved.
- Content avoids unsupported proficiency or certification claims.

### 9.5 Portfolio

Objectives:

- Showcase illustrative projects.
- Implement project cards and featured projects.
- Implement category filtering.
- Establish project detail presentation.

Acceptance Criteria:

- Filtering works correctly.
- Project cards use consistent layouts.
- Project details are structured and readable.
- Conceptual projects are clearly labeled.
- No invented client relationship or commercial success is claimed.

### 9.6 Contact Us

Objectives:

- Provide clear contact-oriented information.
- Present a contact form interface.
- Validate user input.

Acceptance Criteria:

- Form fields are accessible.
- React Hook Form and Zod are used.
- Validation messages are clear.
- No fake successful submission is displayed.
- No backend integration is assumed.

### 9.7 Start a Project

Objectives:

- Provide a dedicated project inquiry experience.
- Collect relevant project information through a structured form.
- Guide visitors through the inquiry process.

Acceptance Criteria:

- Form structure is clear and easy to use.
- Validation is implemented.
- Required and optional fields are appropriately defined.
- Form state and error handling work correctly.
- Submission is not represented as delivered without a connected service.

## Stage 10 — Motion and Interaction Polish

### Objectives

Make the website feel refined and responsive without compromising usability.

### Tasks

- Implement page entrance transitions.
- Add controlled section reveal animations.
- Add homepage-specific entrance effects.
- Implement card and button micro-interactions.
- Refine navigation transitions.
- Add suitable slider and modal interactions.
- Respect `prefers-reduced-motion`.

### Acceptance Criteria

- Animations are consistent with the design system.
- Motion does not interfere with content accessibility.
- No excessive or distracting movement is introduced.
- Animations remain performant.
- Reduced-motion preferences are respected.

## Stage 11 — Responsive Refinement

### Objectives

Validate and refine the complete website across desktop, tablet, and mobile layouts.

### Reference Viewports

- 1920 × 1080
- 1440 × 900
- 1366 × 768
- 768 × 1024
- 390 × 844

### Tasks

- Refine desktop layouts.
- Refine tablet layouts.
- Refine mobile navigation.
- Review typography and spacing at smaller widths.
- Review cards, sliders, forms, and footer layouts.
- Check touch target sizes.
- Detect and resolve horizontal overflow.
- Test long text and unusual content lengths.

### Acceptance Criteria

- No unintended horizontal scrolling.
- No overlapping or clipped interface elements.
- Navigation remains usable on mobile.
- Typography remains readable.
- Forms and interactive components work on touch devices.
- Layouts remain consistent with the design system.

## Stage 12 — Quality, Accessibility, and Performance

### Objectives

Prepare the website for a reliable production build.

### Tasks

- Review semantic HTML.
- Review keyboard navigation.
- Review color contrast.
- Review accessible form feedback.
- Review image optimization.
- Review loading behavior.
- Review React rendering and unnecessary work.
- Review browser console errors.
- Run all project quality checks.

### Acceptance Criteria

- No known critical accessibility issues remain.
- No known critical runtime errors remain.
- Images use suitable formats and dimensions.
- Unnecessary dependencies and assets are removed.
- TypeScript and lint checks pass.
- Production build succeeds.

## Stage 13 — Final Review and MVP Completion

### Objectives

Perform a complete review of the application.

### Tasks

- Review all seven pages.
- Test all navigation links.
- Test all interactive components.
- Test forms and validation.
- Review responsive layouts.
- Review content consistency.
- Review page metadata and SEO fundamentals.
- Update README and project documentation.
- Verify the production build.

### Acceptance Criteria

The MVP is considered complete when:

- All seven primary pages are implemented.
- Navigation and interactions work as intended.
- Responsive behavior is validated.
- Visual implementation follows `DESIGN_SYSTEM.md`.
- Content follows `BUSINESS.md` and `CONTENT_GUIDELINES.md`.
- No fictional achievements are presented as facts.
- Accessibility and performance requirements have been reviewed.
- All quality checks pass.
- Production build succeeds.

## 5. Future Scope

The following features are outside the initial MVP unless separately approved:

- CMS or Admin Panel
- Backend and database
- Authentication
- Real form submission integration
- Careers page
- Blog
- Advanced analytics
- Additional portfolio features
- Additional languages
- Light theme

These features must not be introduced during MVP development without explicit approval.

## 6. AI Agent Workflow

The AI coding agent must:

1. Read the project documentation before implementation.
2. Inspect the existing repository.
3. Identify dependencies and unresolved decisions.
4. Present an implementation plan.
5. Wait for approval before major stages.
6. Implement one clearly defined task at a time.
7. Avoid unrelated changes.
8. Run relevant quality checks.
9. Report modified files and validation results.
10. Identify remaining issues before moving to dependent tasks.

Do not claim a task is complete unless its acceptance criteria have been checked.

## 7. Change Management

When a requirement changes:

- Identify affected documentation.
- Update the relevant source-of-truth document.
- Review dependencies and affected stages.
- Obtain approval for major scope changes.
- Keep the implementation and documentation synchronized.

The roadmap is a living document and should be updated as the project progresses.
