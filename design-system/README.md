
# GoJak Design System

## Purpose

GoJak Design System is the shared visual and interaction standard for all applications in Framework Lab.

It ensures that Laravel, Next.js, React, and Vue implementations remain visually and behaviorally consistent.

## Source of Truth

The design system is maintained in this directory.

| File | Responsibility |
|---|---|
| design-tokens.css | Shared design variables |
| ui-guidelines.md | Visual and interaction guidelines |
| component-catalog.md | Component inventory and responsibilities |
| responsive-rules.md | Responsive behavior |

## Core Principles

- One shared design language.
- Reusable components.
- Minimal CSS duplication.
- No uncontrolled overrides.
- Consistent desktop and mobile behavior.
- Accessible interactions.
- Framework-independent design decisions.

## Framework Implementation

Each framework may use its own component architecture and styling tools.

However, all implementations must follow the same tokens, visual rules, component specifications, and responsive behavior.

### Laravel

- Laravel 13
- Blade
- Tailwind CSS
- Vite

### Next.js

Use the appropriate Next.js component and styling architecture.

### React

Use reusable React components and the chosen styling tooling.

### Vue

Use reusable Vue components and the chosen styling tooling.

## Token Usage

`design-tokens.css` defines the shared design values.

Framework implementations should map these values into their own styling systems.

Do not independently redefine the same design values in multiple places.

## Component Governance

Before creating a component:

1. Check the component catalog.
2. Check whether an equivalent component already exists.
3. Reuse or extend the existing component when appropriate.
4. Document genuinely new shared components.
5. Keep framework implementations equivalent.

## Change Process

Changes to shared standards must be documented and propagated to all framework implementations.

A design change is not complete if only one framework has been updated.
