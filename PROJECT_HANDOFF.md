# Project Handoff — Erfan Technology Group

## 1. Handoff Purpose

This document provides a consolidated overview of the Erfan Technology Group project for AI coding agents and future development sessions.

It explains the project's identity, goals, approved scope, technology stack, design direction, existing implementation status, and expected development workflow.

This document is an entry point, not a replacement for the individual project specifications.

The detailed documents remain the source of truth for their respective areas.

## 2. Repository

**Project:** Erfan Technology Group

**Repository:**

https://github.com/Erfan388/erfan-technology-group

**Project type:** Corporate portfolio website

**Product status:** Initial foundation and design system established; main application implementation is pending the documentation and planning stages.

## 3. Project Identity

Erfan Technology Group is a conceptual technology group combining:

1. Software Project Delivery
2. Specialized Technology Services
3. Technology Consulting

The website should communicate a professional organization capable of presenting technology solutions, specialized services, and technical capabilities.

The target audiences are:

- Startups and Entrepreneurs
- Small and Medium-Sized Businesses
- Large Enterprises

The content should place particular emphasis on organizations and professional collaboration.

## 4. Primary Website Pages

The initial website contains seven primary pages:

| Page            | Route            |
| --------------- | ---------------- |
| Home            | `/`              |
| About Us        | `/about`         |
| Services        | `/services`      |
| Expertise       | `/expertise`     |
| Portfolio       | `/portfolio`     |
| Contact Us      | `/contact`       |
| Start a Project | `/start-project` |

Blog and Careers are future possibilities, not part of the current MVP.

## 5. Approved Business Content

### Services

The approved service categories are:

1. Software Development
2. AI Solutions
3. Data Analytics & Business Intelligence
4. Game Development
5. UI/UX Design
6. Cloud & Infrastructure
7. Technology Consulting

### Expertise

The approved technical expertise categories are:

1. Front-end Engineering
2. Back-end Engineering
3. Full-stack Development
4. Artificial Intelligence & Machine Learning
5. Data Science
6. Game Development
7. DevOps

Services describe what the company offers.

Expertise describes the technical disciplines supporting those services.

Do not merge these two concepts.

Refer to `BUSINESS.md` for the approved definitions and descriptions.

## 6. Approved Technology Stack

The current stack is:

- Vite
- React
- TypeScript
- React Router
- CSS Modules
- React Hook Form
- Zod
- React Compiler
- Oxlint
- Prettier

Do not replace or extend the stack without a justified requirement and approval.

## 7. Design Direction

The approved visual direction is:

- Dark theme only.
- Premium and minimal.
- Professional and modern.
- Subtly futuristic without excessive experimentation.
- Spacious layouts.
- Consistent visual hierarchy.
- Restrained geometric background elements.
- Purposeful animations and micro-interactions.
- Responsive layouts across desktop, tablet, and mobile.

### Brand Palette

| Role             | Color     |
| ---------------- | --------- |
| Background       | `#101014` |
| Surface          | `#181820` |
| Elevated Surface | `#20202A` |
| Primary Violet   | `#8B5CF6` |
| Secondary Blue   | `#2563EB` |
| Accent Emerald   | `#35D07F` |
| Primary Text     | `#F4F2F8` |
| Secondary Text   | `#A3A1AE` |
| Border           | `#30303B` |

### Typography

- Inter for general text and interface elements.
- Space Grotesk for selected display headings.

The exact CSS custom properties are defined in `src/styles/tokens.css`.

Refer to `DESIGN_SYSTEM.md` for the complete design requirements.

## 8. Current Implementation Status

### Completed Foundation

The repository already contains:

- Vite + React + TypeScript setup.
- React Compiler configuration.
- Prettier configuration.
- Oxlint configuration.
- Development and production scripts.
- TypeScript build checks.
- CSS design tokens.
- CSS reset.
- Global styles.
- Global stylesheet integration.
- Font loading configuration.

### Design System Preview

A temporary Design System Preview has been created and reviewed locally.

Its purpose is to validate the visual direction and foundational UI patterns.

It is not the final homepage.

Do not automatically convert it into the production homepage or delete it without reviewing its existing implementation and the project roadmap.

### Last Reported Validation

The latest reported `npm run check` completed successfully:

- Prettier: Passed.
- Oxlint: 0 warnings and 0 errors.
- TypeScript: Passed.
- Vite production build: Passed.

Always verify the current repository before relying on this historical status.

## 9. MVP Scope

The first version uses static content.

It does not include:

- Backend
- Database
- Authentication
- Admin panel
- CMS
- Real form submission integration
- Blog
- Careers

Forms use React Hook Form and Zod for client-side state management and validation.

Do not display a successful real-world submission unless a connected service confirms it.

Portfolio entries must be labeled as conceptual or illustrative where applicable.

Never invent real clients, testimonials, employees, certifications, company history, or commercial achievements.

## 10. Required Project Documentation

Read the following files before substantial implementation:

| Document                | Responsibility                               |
| ----------------------- | -------------------------------------------- |
| `PROJECT.md`            | Product identity, goals, audience, and scope |
| `BUSINESS.md`           | Business model, services, and expertise      |
| `DESIGN_SYSTEM.md`      | Visual design and interaction rules          |
| `ARCHITECTURE.md`       | Code organization and technical conventions  |
| `ROADMAP.md`            | Development stages and acceptance criteria   |
| `CONTENT_GUIDELINES.md` | Content and writing standards                |
| `AGENTS.md`             | AI coding-agent rules                        |
| `README.md`             | Repository overview and developer setup      |

If any document is missing or incomplete, identify that before relying on it.

## 11. Expected Agent Workflow

The AI agent must:

1. Read the required project documentation.
2. Inspect the actual repository and source files.
3. Understand the current implementation.
4. Identify missing prerequisites and conflicts.
5. Prepare a staged implementation plan.
6. Explain expected file changes.
7. Request approval before major implementation stages.
8. Implement only the approved task.
9. Run relevant validation checks.
10. Report modified files, results, and remaining work.

Do not assume that all planned directories and components already exist.

Do not recreate existing working configurations unnecessarily.

Do not make major architectural changes without approval.

## 12. Immediate Next Steps

The project should continue from the documentation completion stage.

Recommended order:

1. Verify all documentation files exist and are consistent.
2. Review the current repository structure.
3. Inspect the CSS tokens and Design System Preview.
4. Identify temporary files and production files.
5. Prepare and approve the implementation plan.
6. Begin the shared application foundation.
7. Continue according to `ROADMAP.md`.

The agent must not skip the repository audit and start implementing all seven pages immediately.

## 13. Definition of Successful Handoff

A successful handoff means that a new agent can:

- Understand the project's purpose.
- Identify the approved business model.
- Understand the visual direction.
- Recognize the existing technology stack.
- Distinguish completed work from planned work.
- Identify the current MVP boundaries.
- Find the detailed specifications.
- Continue from the correct roadmap stage without guessing.

When information is missing, inspect the repository or ask a focused clarification question instead of inventing details.
