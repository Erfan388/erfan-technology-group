# Erfan Technology Group

A modern, responsive corporate portfolio website for a conceptual technology group focused on software development, specialized technology services, and technology consulting.

## Overview

Erfan Technology Group is a portfolio website project designed to present a professional technology-oriented brand, its service areas, technical expertise, and selected conceptual projects.

The website is intended to communicate the group's positioning and provide visitors with clear ways to explore its capabilities and initiate project inquiries.

This repository contains the frontend application and its supporting project documentation.

## Project Goals

- Present a clear and professional technology-group identity.
- Showcase service offerings and technical expertise.
- Display selected conceptual portfolio projects.
- Provide responsive and accessible user experiences.
- Establish a maintainable and reusable React architecture.
- Demonstrate modern frontend development practices.

## Pages

The initial version includes seven primary pages:

| Page | Route |
|---|---|
| Home | `/` |
| About Us | `/about` |
| Services | `/services` |
| Expertise | `/expertise` |
| Portfolio | `/portfolio` |
| Contact Us | `/contact` |
| Start a Project | `/start-project` |

## Technology Stack

| Technology | Purpose |
|---|---|
| React | UI development |
| TypeScript | Static typing |
| Vite | Development and build tooling |
| React Router | Client-side routing |
| CSS Modules | Component-level styling |
| React Hook Form | Form management |
| Zod | Form validation |
| React Compiler | React optimization |
| Oxlint | Code linting |
| Prettier | Code formatting |

## Getting Started

### Prerequisites

- Node.js compatible with the installed Vite version.
- npm.
- Git.

### Installation

Clone the repository:

```bash
git clone https://github.com/Erfan388/erfan-technology-group.git
```

Navigate to the project directory:

```bash
cd erfan-technology-group
```

Install dependencies:

```bash
npm install
```

### Development Server

Start the local development server:

```bash
npm run dev
```

Vite will display the local URL in the terminal.

### Production Build

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Run TypeScript checks and create a production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run Oxlint |
| `npm run lint:fix` | Automatically fix supported lint issues |
| `npm run typecheck` | Run TypeScript project checks |
| `npm run format` | Format project files with Prettier |
| `npm run format:check` | Check formatting without modifying files |
| `npm run check` | Run formatting, lint, and production build checks |

## Project Structure

The application follows a feature-oriented and reusable component structure.

```text
public/
src/
  assets/
  components/
  layouts/
  pages/
  data/
  routes/
  hooks/
  types/
  utils/
  constants/
  styles/
  App.tsx
  main.tsx
```

The structure may evolve as implementation progresses. Refer to `ARCHITECTURE.md` for detailed responsibilities and conventions.

## Design Direction

The website follows a dark-only visual system with:

- Deep charcoal and graphite surfaces.
- Violet as the primary brand color.
- Classic blue as a secondary accent.
- Emerald as a restrained accent.
- Inter for general interface typography.
- Space Grotesk for selected display headings.
- Spacious layouts and subtle geometric elements.
- Purposeful motion and responsive interactions.

Refer to `DESIGN_SYSTEM.md` for the complete visual specification.

## Business Areas

The conceptual business model combines:

1. Software Project Delivery
2. Specialized Technology Services
3. Technology Consulting

The service offerings and technical expertise categories are documented in `BUSINESS.md`.

## Content Authenticity

Portfolio entries are conceptual or illustrative unless explicitly identified otherwise.

The project must not present fictional clients, testimonials, certifications, employees, company history, or business achievements as real facts.

Refer to `CONTENT_GUIDELINES.md` for content standards.

## Project Scope

The initial version is a frontend-focused MVP using static content.

The following are outside the current MVP scope:

- Backend
- Database
- Authentication
- Admin panel
- CMS
- Real form submission integration
- Blog
- Careers page

These features require separate approval before implementation.

## Documentation

The repository includes the following project documents:

| File | Purpose |
|---|---|
| `PROJECT.md` | Product vision, scope, and requirements |
| `BUSINESS.md` | Business model, services, and expertise |
| `DESIGN_SYSTEM.md` | Visual and interaction standards |
| `ARCHITECTURE.md` | Application architecture and code conventions |
| `ROADMAP.md` | Development stages and acceptance criteria |
| `CONTENT_GUIDELINES.md` | Content strategy and writing standards |
| `AGENTS.md` | AI coding-agent instructions |
| `PROJECT_HANDOFF.md` | Consolidated project context and handoff instructions |

Read the relevant documentation before making substantial changes.

## Development Status

The initial project foundation and CSS styling foundation have been established.

The Design System Preview has been reviewed as an initial visual direction.

The main application implementation follows the staged development process in `ROADMAP.md`.

## License

No license has been specified yet. Do not assume that this repository grants permission for redistribution or reuse.