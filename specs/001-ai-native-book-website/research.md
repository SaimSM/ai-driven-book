# Research for AI-Native Book Website

This document consolidates key architectural and technical decisions made for the AI-Native Book Website, along with their rationales and alternatives considered.

## Decision: Next.js 15 (App Router)

- **Rationale**: Chosen for its modern approach to web development, performance optimizations, server components capabilities, and alignment with the "premium website" goal. The App Router provides a flexible and powerful way to build the application's structure.
- **Alternatives Considered**:
    - **Next.js Pages Router**: Rejected because App Router in Next.js 15 offers superior features and is the recommended path forward for new projects.
    - **Create React App (CRA)**: Rejected for lack of built-in optimizations and server-side rendering benefits that Next.js provides out-of-the-box.
    - **Other React frameworks (e.g., Remix)**: Considered, but Next.js provides a comprehensive solution for content-heavy static/server-rendered sites.

## Decision: Tailwind CSS

- **Rationale**: Selected for its utility-first approach, enabling rapid UI development, high customization, and efficient styling that integrates well with shadcn/ui. Contributes to the "lean UI dependencies" principle.
- **Alternatives Considered**:
    - **Traditional CSS/SCSS**: Rejected for slower development cycles and potential for inconsistent styling.
    - **UI Component Libraries (e.g., Material UI, Ant Design)**: While convenient, these were rejected to adhere to the "Zero external UI libraries except shadcn/ui & Tailwind" principle, minimizing external dependencies and allowing for a highly custom design.

## Decision: shadcn/ui

- **Rationale**: Chosen as a component library that works directly with Tailwind CSS, providing pre-built, customizable UI components without introducing heavy client-side dependencies. It aligns with the "lean UI dependencies" principle.
- **Alternatives Considered**:
    - **No UI component library**: Rejected to avoid reinventing common UI patterns and ensure a consistent, high-quality user experience.

## Decision: MDX for Book Content

- **Rationale**: Enables writing content in Markdown while allowing the embedding of React components, offering flexibility for rich, interactive book chapters and easy future updates, adhering to the "Content as Data" principle.
- **Alternatives Considered**:
    - **Plain Markdown**: Rejected for limited interactivity and styling within content.
    - **HTML/JSX directly**: Rejected for less readable content authoring experience.
    - **Headless CMS**: Rejected for MVP scope to avoid introducing backend complexity.

## Decision: `localStorage` for Waitlist Data

- **Rationale**: Meets the MVP requirement without needing a backend, aligning with the "Non-goals: Backend" constraint. Simple to implement for local data persistence.
- **Alternatives Considered**:
    - **Backend API with database**: Rejected for initial phase due to "Non-goals: Backend" constraint. Will be considered for future iterations.

## Decision: Vercel Deployment

- **Rationale**: Next.js is optimized for Vercel deployment, offering seamless integration, excellent performance, and easy continuous deployment, supporting the "Deployed live link within 30 minutes" success criteria.
- **Alternatives Considered**:
    - **Netlify, Render, etc.** : Viable alternatives, but Vercel offers the most native Next.js experience.
