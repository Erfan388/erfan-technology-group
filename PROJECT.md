# Project Overview — Erfan Technology Group

## 1. Project Identity

**Project Name:** Erfan Technology Group  
**Project Type:** Corporate Website & Technology Portfolio  
**Primary Purpose:** Present a fictional technology group, its capabilities, services, and selected projects.  
**Website Language:** English  
**Development Communication Language:** Persian  
**Current Theme:** Dark-only  
**Repository:** https://github.com/Erfan388/erfan-technology-group

Erfan Technology Group is a fictional technology company created as a professional website and portfolio project.

The website is intended to demonstrate modern frontend engineering, professional UI/UX design, reusable architecture, responsive development, and practical software development standards.

The project must be developed as a complete, functional website rather than a static visual mockup.

---

## 2. Project Vision

Build a polished, modern, and professional website that represents a technology group capable of delivering software projects, specialized technology services, and technology consulting.

The website should communicate:

- Technical expertise.
- Professionalism and reliability.
- Innovation and problem-solving.
- High-quality engineering.
- Clear communication.
- Long-term collaboration.
- The ability to work with businesses of different sizes.

The final result should feel like a credible technology company's digital presence rather than a generic agency template.

---

## 3. Project Goals

### Primary goals

1. Introduce the company and its business identity.
2. Present its services and technical capabilities.
3. Showcase selected projects through a professional portfolio.
4. Explain its working approach and values.
5. Provide clear contact opportunities.
6. Allow potential clients to submit project inquiries.
7. Deliver a consistent experience across desktop, tablet, and mobile.

### Technical goals

- Use a maintainable React and TypeScript architecture.
- Create reusable UI components.
- Separate content data from presentation components.
- Implement client-side routing.
- Use modular and maintainable CSS.
- Follow accessibility standards.
- Optimize performance and loading behavior.
- Provide responsive layouts.
- Apply consistent interaction and animation patterns.
- Maintain clean code and documentation.

### Portfolio goals

The implementation should demonstrate the ability to:

- Structure a multi-page React application.
- Build reusable components.
- Manage static content using TypeScript.
- Implement forms and validation.
- Design responsive interfaces.
- Organize a scalable frontend project.
- Apply modern React development practices.
- Test and refine a complete website.

---

## 4. Target Audience

The website is designed to address three primary audience groups:

1. Startups & Entrepreneurs
2. Small and Medium-sized Businesses (SMBs)
3. Large Enterprises

The primary communication emphasis should be on professional organizations and businesses seeking reliable technology solutions and long-term technical collaboration.

The content should remain understandable to non-technical decision-makers while demonstrating sufficient technical depth for technical audiences.

---

## 5. Website Scope — MVP

The first version includes seven main pages.

| Page            | Route            | Main Purpose                                    |
| --------------- | ---------------- | ----------------------------------------------- |
| Home            | `/`              | Introduce the company and its value proposition |
| About Us        | `/about`         | Explain the company, values, and approach       |
| Services        | `/services`      | Present services delivered to clients           |
| Expertise       | `/expertise`     | Present technical capabilities                  |
| Portfolio       | `/portfolio`     | Showcase selected projects                      |
| Contact Us      | `/contact`       | Provide contact information and inquiry form    |
| Start a Project | `/start-project` | Collect structured project inquiries            |

### Future scope

The following pages are not part of the initial MVP:

- Careers
- Blog

They may be considered in a later development phase.

---

## 6. Functional Scope

The initial website should support:

- Client-side navigation between all main pages.
- Responsive navigation.
- Reusable page layouts.
- Service and expertise presentation.
- Portfolio project listing.
- Portfolio category filtering.
- Featured project presentation.
- Project information and detail views, subject to the final routing design.
- Contact form UI and validation.
- Start a Project form UI and validation.
- Accessible interactive components.
- Appropriate loading, error, and success states for form interactions.

The exact behavior of individual components must be defined before implementation.

---

## 7. Content Strategy

All visible website content must be written in English.

The writing style should be:

- Professional.
- Clear.
- Concise.
- Confident.
- Technically informed.
- Client-oriented.

Avoid:

- Unnecessary technical jargon.
- Empty marketing statements.
- Exaggerated claims.
- Repetitive descriptions.
- Unsupported company achievements.

Content should explain the value delivered to clients rather than simply listing technologies.

### Authenticity requirements

Erfan Technology Group is a fictional company.

Any fictional or illustrative content must be clearly identified.

Examples include:

- Concept Project
- Illustrative Project
- Experimental Project
- Sample Data

Do not present invented information as real-world evidence.

This includes:

- Client names.
- Customer testimonials.
- Employee profiles.
- Company history.
- Project results.
- Performance statistics.
- Partnerships.
- Certifications.
- Business achievements.

The website may use realistic sample content for presentation, but it must not misrepresent fictional information as verified facts.

---

## 8. Content Management Strategy

The MVP uses static content.

There is no requirement for:

- A custom backend.
- An admin panel.
- A CMS.
- Authentication.
- User accounts.
- A database.

Content should be organized in separate TypeScript data files where appropriate.

The architecture should remain maintainable and open to future integration with external content services if the project scope changes.

Do not introduce a CMS or backend simply for architectural complexity.

---

## 9. Forms and Inquiry Handling

The initial forms are frontend implementations.

The intended technologies are:

- React Hook Form
- Zod

Forms should include:

- Appropriate labels.
- Input validation.
- Clear validation messages.
- Required-field indicators where applicable.
- Accessible focus behavior.
- Submission feedback.
- Loading, success, and error states.

Actual submission to an external service is a later integration task.

Do not claim that form submissions are delivered to the company until a real submission service has been configured and tested.

---

## 10. Design Direction

The website follows the visual principles documented in `DESIGN_SYSTEM.md`.

The overall direction is:

- Premium.
- Minimal.
- Modern.
- Professional.
- Technology-oriented.
- Subtly futuristic.

The interface uses a dark-only theme.

The visual identity is based on:

- Deep charcoal backgrounds.
- Violet as the primary brand accent.
- Classic Blue as a secondary accent.
- Limited Emerald highlights.
- Clean typography.
- Spacious layouts.
- Subtle geometric background decorations.
- Refined cards and interactive components.
- Purposeful animations.

The website must remain visually consistent without making every page identical.

---

## 11. Technical Foundation

The project uses the following stack:

| Technology      | Responsibility                |
| --------------- | ----------------------------- |
| React           | UI development                |
| TypeScript      | Type safety                   |
| Vite            | Development and build tooling |
| React Router    | Client-side routing           |
| CSS Modules     | Component-level styling       |
| React Hook Form | Form state and handling       |
| Zod             | Form validation               |
| React Compiler  | React optimization            |
| Oxlint          | Code linting                  |
| Prettier        | Code formatting               |

Additional libraries must be evaluated according to actual requirements.

Avoid unnecessary dependencies.

Tailwind CSS and prebuilt UI frameworks are not part of the current stack.

---

## 12. Quality Standards

The final website must satisfy the following requirements.

### Code quality

- Strict TypeScript.
- Maintainable components.
- Consistent naming.
- Clear separation of responsibilities.
- Reusable code where appropriate.
- No unnecessary abstraction.
- Consistent formatting and linting.

### User experience

- Clear navigation.
- Consistent interface behavior.
- Responsive layouts.
- Accessible forms and controls.
- Appropriate feedback for user actions.
- Purposeful animations.

### Performance

- Optimized images.
- Appropriate lazy loading.
- Efficient rendering.
- Avoidance of unnecessary dependencies.
- Lightweight animations.
- No avoidable layout shifts.

### Accessibility

- Semantic HTML.
- Keyboard navigation.
- Visible focus states.
- Appropriate contrast.
- Accessible form labels and errors.
- Reduced-motion support.

### SEO

- Meaningful page titles.
- Appropriate meta descriptions.
- Semantic heading hierarchy.
- Descriptive links.
- Appropriate image alternative text.

---

## 13. Development Approach

The project must be implemented in controlled phases.

Each phase follows this workflow:

1. Define the objective.
2. Inspect existing implementation.
3. Prepare an implementation plan.
4. Obtain user approval for major changes.
5. Implement the required functionality.
6. Run validation checks.
7. Perform visual and functional review.
8. Fix identified issues.
9. Update documentation when necessary.
10. Commit the completed work when approved.

Do not implement the entire website in one uncontrolled operation.

The user will review and refactor the generated code.

---

## 14. Definition of MVP Completion

The MVP can be considered complete when:

- All seven pages are implemented.
- Main navigation works correctly.
- Shared components are used consistently.
- Content is properly organized.
- Portfolio filtering works.
- Forms provide proper validation and feedback.
- Responsive behavior is verified.
- Animations follow the design system.
- Accessibility requirements have been reviewed.
- SEO basics are implemented.
- Production build succeeds.
- No known critical functional or visual issues remain.

A successful production build alone does not mean the website is complete.

---

## 15. Project Documentation

The following documents support the development process:

- `PROJECT.md`: Product identity, goals, scope, and requirements.
- `BUSINESS.md`: Business model, audiences, services, and expertise.
- `DESIGN_SYSTEM.md`: Visual and interaction standards.
- `ARCHITECTURE.md`: Code organization and technical architecture.
- `ROADMAP.md`: Development phases and acceptance criteria.
- `AGENTS.md`: AI coding agent instructions.
- `CONTENT_GUIDELINES.md`: Website content and authenticity rules.
- `README.md`: Repository overview and setup instructions.

Documentation must remain aligned with the actual implementation.

---

**End of Project Overview**
