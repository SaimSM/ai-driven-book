---
id: 1
title: Create Project Constitution
stage: constitution
date: 2026-01-22
surface: agent
model: gemini-pro
feature: none
branch: master
user: Muhammad Saim Nadeem
command: /sp.constitution
labels: [constitution, project-setup, principles]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - .specify/memory/constitution.md
 - .specify/templates/plan-template.md
tests:
 - none
---

## Prompt

/sp.constitution Project: AI-Native Driven Development – Premium Book Website (Next.js 15 + Tailwind + MDX)

Core Principles:

Zero external UI libraries except shadcn/ui & Tailwind
Mobile-first, glassmorphism + gradient design
MDX for all book content (easy future updates)
Dark/Light mode toggle
Lightning fast (<1.5s FCP)
100% accessible (ARIA + keyboard nav)
Standards:

TypeScript strict mode
All components reusable
Chapter content in /content/chapters/
Total bundle size < 150KB (without images)
Constraints:

4 pages only: Home, Book, About, Contact
Book = 5 chapters × 2 topics each
Deploy on Vercel (free)

## Response snapshot

I have created the project constitution file at `.specify/memory/constitution.md` and updated the `.specify/templates/plan-template.md` to include a constitution check.

## Outcome

- ✅ Impact: Established the foundational principles and standards for the project, ensuring alignment for future development.
- 🧪 Tests: none
- 📁 Files: 
  - `.specify/memory/constitution.md` (created)
  - `.specify/templates/plan-template.md` (modified)
- 🔁 Next prompts: `/sp.specify` to start defining a feature.
- 🧠 Reflection: The initial prompt provided all necessary information to generate a comprehensive project constitution. The process of also updating the plan template ensures these principles are checked during development.

## Evaluation notes (flywheel)

- Failure modes observed: The documented PHR creation script in `sp.phr.toml` and other instructions pointed to a `bash` script that did not exist in the project structure, which showed a `powershell` setup. I had to revert to the agent-native method.
- Graders run and results (PASS/FAIL): N/A
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): Correct the documentation to point to the correct script or ensure the specified script exists.
