# Architecture — Erfan Technology Group

## 1. Purpose

This document defines the application architecture, source-code organization, component responsibilities, data flow, routing strategy, and implementation conventions for Erfan Technology Group.

The architecture must prioritize:

- Maintainability
- Reusability
- Clear separation of concerns
- Type safety
- Scalability without unnecessary complexity
- Consistent development practices

The architecture should remain practical for the current MVP. Do not introduce abstractions, folders, dependencies, or design patterns without a clear requirement.

## 2. Technology Stack

The approved technology foundation is:

| Area               | Technology      |
| ------------------ | --------------- |
| Build Tool         | Vite            |
| UI Library         | React           |
| Language           | TypeScript      |
| Routing            | React Router    |
| Styling            | CSS Modules     |
| Form Management    | React Hook Form |
| Validation         | Zod             |
| React Optimization | React Compiler  |
| Linting            | Oxlint          |
| Formatting         | Prettier        |

Do not introduce a CSS framework, component library, state-management library, backend, database, or CMS without discussing the requirement and obtaining approval.

## 3. Application Structure

Use the following structure as the architectural target:

```text
public/
  images/
  favicon/

src/
  assets/
    images/
      projects/
      backgrounds/
      illustrations/
    icons/
    fonts/

  components/
    common/
      Button/
      Container/
      SectionHeading/
    navigation/
      Header/
      Footer/
    ui/
      Card/
      Modal/
      Slider/

  layouts/
    MainLayout/

  pages/
    Home/
    About/
    Services/
    Expertise/
    Portfolio/
    Contact/
    StartProject/

  data/
    projects.ts
    services.ts
    expertise.ts
    company.ts

  routes/
    AppRouter.tsx

  hooks/
  types/
  utils/
  constants/

  styles/
    tokens.css
    reset.css
    global.css

  App.tsx
  main.tsx
```

This is a target structure, not a requirement to create every directory immediately.

Create folders and files only when they are needed.

## 4. Architectural Responsibilities

### 4.1 Pages

Pages represent complete route-level views.

Responsibilities:

- Compose sections and reusable components.
- Retrieve and organize the data required by the page.
- Define page-level layout and content structure.
- Avoid containing large amounts of reusable UI logic.

Each primary route should have a dedicated page directory.

### 4.2 Components

Components represent reusable interface elements.

Use three conceptual groups:

**Common Components**

Shared elements used across multiple pages, such as:

- Button
- Container
- SectionHeading

**Navigation Components**

Application-wide navigation elements, such as:

- Header
- Footer

**UI Components**

Reusable interface patterns, such as:

- Card
- Modal
- Slider

Do not create a reusable component simply because a small piece of JSX appears more than once. Reuse should improve clarity and maintainability.

### 4.3 Layouts

Layouts define the shared structure surrounding pages.

`MainLayout` is responsible for application-wide elements such as:

- Header
- Main content area
- Footer

Page-specific content belongs inside the layout's content area.

### 4.4 Data

Keep structured content separate from presentation components.

Use TypeScript data modules for content such as:

- Services
- Expertise categories
- Portfolio projects
- Company information

Components should consume typed data rather than duplicating content across multiple files.

Do not place large content datasets directly inside page components.

### 4.5 Types

Keep shared TypeScript types in the `types/` directory when they are used across multiple modules.

Types that are only relevant to one component or feature may remain close to that component.

Avoid unnecessary global types.

### 4.6 Hooks

Use custom hooks to encapsulate reusable stateful behavior or logic that is shared across components.

Do not create custom hooks for trivial one-line operations without a clear benefit.

### 4.7 Utilities and Constants

Use `utils/` for reusable pure helper functions.

Use `constants/` for shared configuration values and fixed application constants.

Avoid using these directories as general-purpose storage for unrelated code.

## 5. Routing Strategy

Use React Router for client-side navigation.

Primary routes:

| Page            | Route            |
| --------------- | ---------------- |
| Home            | `/`              |
| About Us        | `/about`         |
| Services        | `/services`      |
| Expertise       | `/expertise`     |
| Portfolio       | `/portfolio`     |
| Contact Us      | `/contact`       |
| Start a Project | `/start-project` |

Requirements:

- Use `Link` and `NavLink` for internal navigation.
- Avoid manual page reloads for internal routes.
- Keep route definitions centralized in `AppRouter.tsx`.
- Use the shared application layout.
- Handle unknown routes with a suitable Not Found page.
- Keep navigation accessible through keyboard interaction.

Portfolio project detail routes may be introduced after the initial portfolio structure is established and approved.

## 6. Styling Architecture

Use CSS Modules for component-specific and page-specific styles.

Global styles should be limited to:

- Design tokens
- CSS reset
- Global typography
- Base element styles
- Application-wide styling rules

The following files are the initial global styling foundation:

- `src/styles/tokens.css`
- `src/styles/reset.css`
- `src/styles/global.css`

Rules:

- Reuse design tokens instead of repeating raw values.
- Avoid global selectors that unintentionally affect unrelated components.
- Avoid inline styles for ordinary visual styling.
- Use semantic and consistent CSS class names.
- Prefer layout techniques such as Grid and Flexbox.
- Use fluid sizing where appropriate.
- Avoid unnecessary specificity and deeply nested selectors.

## 7. State Management

Use React's built-in state management capabilities for local UI state.

Examples include:

- Mobile navigation state
- Modal visibility
- Active slider item
- Portfolio filters
- Form interaction state

Do not introduce a global state-management library unless a real application requirement justifies it.

Static content should remain in typed data files rather than being unnecessarily stored in React state.

## 8. Forms and Validation

Use React Hook Form for form state and submission handling.

Use Zod for schema-based validation.

Requirements:

- Keep validation rules separate from visual presentation where practical.
- Provide accessible labels and error messages.
- Validate user input consistently.
- Use appropriate input types and autocomplete attributes.
- Keep submission behavior independent from future backend integration.

During the MVP, forms provide client-side validation and interface behavior only.

Do not simulate successful delivery of a message or project request when no real submission service is connected.

## 9. Component Design Principles

Components should:

- Have clear and focused responsibilities.
- Prefer explicit and well-defined props.
- Avoid unnecessary prop drilling where a simpler composition pattern is appropriate.
- Avoid duplicated logic.
- Support responsive layouts.
- Include accessible interaction states.
- Follow the design system.

Prefer composition over building components with excessive configuration props.

## 10. TypeScript Standards

Use TypeScript consistently.

Requirements:

- Avoid `any` unless there is a documented and justified reason.
- Define explicit types for shared data structures.
- Prefer narrow and meaningful types.
- Handle nullable and optional values intentionally.
- Avoid unnecessary type assertions.
- Keep component props clearly defined.

## 11. Performance and Accessibility

Performance:

- Optimize images and use suitable formats.
- Lazy-load appropriate non-critical images.
- Avoid unnecessary dependencies.
- Avoid unnecessary component state and rendering work.
- Use React Compiler as configured.
- Avoid animations that cause unnecessary layout recalculation.

Accessibility:

- Use semantic HTML.
- Support keyboard navigation.
- Provide visible focus states.
- Maintain appropriate color contrast.
- Associate form labels and validation messages with inputs.
- Respect `prefers-reduced-motion`.
- Provide meaningful alternative text for informative images.

## 12. Naming Conventions

| Item                  | Convention                                  | Example                  |
| --------------------- | ------------------------------------------- | ------------------------ |
| React components      | PascalCase                                  | `ProjectCard`            |
| Component directories | PascalCase                                  | `ProjectCard/`           |
| Variables             | camelCase                                   | `activeProject`          |
| Functions             | camelCase                                   | `handleSubmit`           |
| Types and interfaces  | PascalCase                                  | `ProjectData`            |
| Constants             | UPPER_SNAKE_CASE                            | `DEFAULT_FILTER`         |
| CSS Module files      | PascalCase                                  | `ProjectCard.module.css` |
| CSS classes           | camelCase or consistent BEM-inspired naming | `projectCard__title`     |
| Utility files         | kebab-case                                  | `format-date.ts`         |

Follow the existing repository conventions when they are already established and consistent.

## 13. Dependency Management

Before adding a dependency:

1. Identify the specific requirement.
2. Check whether the existing stack can solve it.
3. Evaluate the dependency's maintenance, size, and complexity.
4. Explain why it is necessary.
5. Obtain approval before adding major or unplanned dependencies.

Avoid installing packages for functionality that can be implemented cleanly with existing tools.

## 14. Architecture Change Policy

Do not make major architectural changes without approval.

Major changes include:

- Replacing the routing strategy
- Introducing global state management
- Adding a backend or CMS
- Changing the styling architecture
- Adding a UI framework
- Changing the established folder structure substantially

Small implementation decisions may be made independently when they remain consistent with this document.

## 15. Source of Truth

Use the project documentation together:

- `PROJECT.md` — Product purpose and scope
- `BUSINESS.md` — Business model and service definitions
- `DESIGN_SYSTEM.md` — Visual and interaction standards
- `ARCHITECTURE.md` — Application architecture
- `ROADMAP.md` — Development stages and acceptance criteria
- `CONTENT_GUIDELINES.md` — Content and writing standards
- `AGENTS.md` — AI coding-agent instructions

If implementation decisions conflict with these documents, stop and identify the conflict before proceeding.
