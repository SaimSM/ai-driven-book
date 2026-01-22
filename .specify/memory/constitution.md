<!--
Sync Impact Report:
- Version change: 0.0.0 -> 1.0.0
- List of modified principles: N/A (Initial creation)
- Added sections: Core Principles, Standards, Constraints, Governance
- Removed sections: N/A
- Templates requiring updates:
  - ⚠ pending .specify/templates/plan-template.md
  - ⚠ pending .specify/templates/spec-template.md
  - ⚠ pending .specify/templates/tasks-template.md
- Follow-up TODOs: None
-->

# Constitution for AI-Native Driven Development – Premium Book Website (Next.js 15 + Tailwind + MDX)

This document outlines the guiding principles, standards, and constraints for this project. All development must adhere to this constitution.

## Governance

- **Constitution Version**: 1.0.0
- **Ratification Date**: 2026-01-22
- **Last Amended Date**: 2026-01-22
- **Amendment Process**: Changes to this constitution require a pull request and approval from the project lead.
- **Versioning**: This constitution follows semantic versioning.

## Core Principles

### Principle 1: Lean UI Dependencies
Zero external UI libraries except shadcn/ui & Tailwind. This ensures a consistent and lightweight design system, minimizing dependency conflicts and bundle size.

### Principle 2: Modern, Responsive Design
Mobile-first, glassmorphism + gradient design. The UI must be visually appealing and fully responsive across all modern devices.

### Principle 3: Content as Data
MDX for all book content (easy future updates). This decouples content from presentation and allows for dynamic, component-driven articles.

### Principle 4: User-Centric Theming
Dark/Light mode toggle. Respect user preferences for reading environments.

### Principle 5: Performance First
Lightning fast (<1.5s First Contentful Paint). Performance is a critical feature and must be optimized at every step.

### Principle 6: Universal Accessibility
100% accessible (ARIA + keyboard nav). The application must be usable by everyone, regardless of ability.

## Standards

- **TypeScript Strict Mode**: All code must be written in TypeScript with `strict` mode enabled.
- **Reusable Components**: All components must be designed for reusability.
- **Content Organization**: Chapter content must be located in `/content/chapters/`.
- **Bundle Size**: Total bundle size must be less than 150KB (without images).

## Constraints

- **Page Limit**: 4 pages only: Home, Book, About, Contact.
- **Content Structure**: The book will consist of 5 chapters with 2 topics each.
- **Deployment**: The project will be deployed on Vercel (free tier).