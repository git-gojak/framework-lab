
# Framework Lab GoJak — Agent Instructions

## 1. Project Identity

This repository contains four implementations of the GoJak TechOps application:

- Laravel
- Next.js
- React
- Vue

All implementations must follow the same application specification, business rules, database structure, initial dataset, UI/UX standards, and testing scenarios.

The purpose of this project is to compare frameworks fairly, not to create four different applications.

## 2. Mandatory Reading

Before modifying or creating application code, read:

1. `README.md`
2. `docs/spesifikasi-aplikasi.md`
3. `docs/standar-pengujian.md`
4. `docs/skenario-pengujian.md`
5. `docs/standar-ui-ux.md`
6. `design-system/README.md`
7. `design-system/ui-guidelines.md`
8. `design-system/component-catalog.md`
9. `design-system/responsive-rules.md`

These documents are the authoritative project references.

If implementation conflicts with these documents, follow the documented standard and report the conflict before changing an approved requirement.

## 3. Framework Independence

The four frameworks must implement the same design and behavior.

Shared standards:

- Design tokens
- Color palette
- Typography
- Spacing
- Component appearance
- Component behavior
- Navigation
- Responsive breakpoints
- Accessibility
- Page structure
- Business rules

Framework-specific implementation is allowed, but visual and functional output must remain equivalent.

## 4. UI/UX Rules

- Use the shared GoJak Design System.
- Prefer reusable components.
- Do not duplicate existing components.
- Do not create page-specific CSS when a shared component or token can solve the requirement.
- Do not accumulate CSS overrides.
- Do not use arbitrary values when an approved design token exists.
- Maintain consistent spacing, typography, color, radius, and interaction behavior.
- Keep desktop and mobile experiences consistent across all frameworks.

## 5. CSS Rules

- `design-system/design-tokens.css` is the shared design-token reference.
- Each framework must translate or consume these tokens using its supported styling mechanism.
- Maintain one main styling entry point per application unless the framework requires another structure.
- Avoid separate CSS files for individual pages.
- Avoid duplicate selectors and conflicting declarations.
- Never solve a styling problem by repeatedly overriding previous rules.
- Prefer fixing the original component or token.

Tailwind CSS is the styling approach for the Laravel implementation. Other frameworks may use their appropriate tooling, provided they follow the same design tokens and component standards.

## 6. Component Rules

Build components in layers:

1. Design foundations
2. Primitive components
3. Composite components
4. Application layout
5. Page-level composition

A component should have one clear responsibility and be reusable where appropriate.

## 7. Responsive Rules

Every implementation must support:

- Desktop
- Laptop
- Mobile portrait
- Mobile landscape

Tablet-specific optimization is not a project priority.

Mobile portrait uses bottom navigation where specified by the shared navigation standard.

Mobile landscape must provide accessible navigation without hiding essential content.

Prevent unintended horizontal overflow.

## 8. Business Logic

Do not invent, simplify, or independently change business rules.

Follow the approved application specification and existing GoJak TechOps rules.

Evaluation and ink-request calculations are application logic, not database tables.

Maintenance records follow the approved append-only rule.

## 9. Database Safety

The training database is:

- Neon project: `gojak`
- Branch: `inventory-lab`
- Database: `neondb`

Never access or modify the production branch or production database.

Do not execute migrations, schema changes, destructive SQL, or seed operations without explicit user approval.

Use public views for public-facing data. Do not expose raw sensitive table data to public users.

Never commit database credentials, API keys, passwords, tokens, or session secrets.

## 10. Repository Safety

- Do not modify unrelated repositories.
- Do not modify production repository `git-gojak/gojak`.
- Do not modify existing approved documentation unnecessarily.
- Do not remove existing functionality without explicit approval.
- Do not claim code is committed, deployed, or tested unless verified.

## 11. Implementation Workflow

For every implementation task:

1. Inspect the existing code.
2. Read relevant project documentation.
3. Identify reusable components and existing utilities.
4. Plan the smallest coherent change.
5. Implement without duplicating existing code.
6. Check desktop and mobile behavior.
7. Check for CSS duplication and overrides.
8. Run available tests and report actual results.
9. Identify any unverified behavior honestly.

Do not repeat completed work unnecessarily.

## 12. User Workflow

The user commits changes manually through GitHub.

Provide complete file contents and exact file paths when requesting manual changes.

Do not assume local development changes are committed to GitHub.

Do not require unnecessary terminal operations when GitHub's interface can accomplish the task.

## 13. Final Principle

One application specification.
One business-rule standard.
One design system.
Four framework implementations.

All four applications must remain comparable, consistent, maintainable, and independently testable.
