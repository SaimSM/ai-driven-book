---

description: "Task list for AI-Native Book Website implementation"
---

# Tasks: AI-Native Book Website

**Input**: Design documents from `/specs/001-ai-native-book-website/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: No explicit request for test generation in the feature specification, so test tasks are omitted from this list.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Web app**: `frontend/src/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 Initialize Next.js project with TypeScript: `npx create-next-app@latest frontend --ts --tailwind --app --src-dir`
- [ ] T002 [P] Configure Tailwind CSS: `frontend/tailwind.config.ts`, `frontend/postcss.config.js`
- [ ] T003 Integrate shadcn/ui: Follow shadcn/ui installation guide in `frontend/`
- [ ] T004 Create core directory structure: `frontend/src/app/`, `frontend/src/components/`, `frontend/src/lib/`, `frontend/src/styles/`, `frontend/src/content/chapters/`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T005 Implement global layout: `frontend/src/app/layout.tsx`
- [ ] T006 [P] Implement common navigation components (header, footer): `frontend/src/components/navigation.tsx`
- [ ] T007 Set up Theme Provider for dark/light mode: `frontend/src/app/providers.tsx` (or similar)
- [ ] T008 Configure MDX support: `next.config.mjs`, `frontend/src/lib/mdx.ts` (MDX loader setup)

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - View Book Content (Priority: P1) 🎯 MVP

**Goal**: Enable users to browse the book content, including navigation and progress tracking.

**Independent Test**: A user can navigate to the "Book" page, view the content of all chapters, use the chapter navigation, and observe the progress bar updating as they scroll.

### Implementation for User Story 1

- [ ] T009 [US1] Implement Home page: `frontend/src/app/page.tsx` (Hero, Book preview, CTA)
- [ ] T010 [P] [US1] Create dummy MDX content for 5 chapters (each with 2 topics): `frontend/src/content/chapters/chapter-1.mdx`, ..., `frontend/src/content/chapters/chapter-5.mdx`
- [ ] T011 [US1] Implement Book page route: `frontend/src/app/book/page.tsx`
- [ ] T012 [P] [US1] Develop MDX loader/renderer component: `frontend/src/components/mdx-renderer.tsx`
- [ ] T013 [P] [US1] Implement chapter navigation component: `frontend/src/components/chapter-navigation.tsx`
- [ ] T014 [P] [US1] Implement scroll progress bar component: `frontend/src/components/progress-bar.tsx`
- [ ] T015 [US1] Integrate chapter navigation and progress bar into Book page: `frontend/src/app/book/page.tsx`

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - Learn About the Author (Priority: P2)

**Goal**: Provide information about the author's background and vision.

**Independent Test**: A user can navigate to the "About" page and read the author's biography and vision statement.

### Implementation for User Story 2

- [ ] T016 [US2] Implement About page route: `frontend/src/app/about/page.tsx`
- [ ] T017 [US2] Add author bio and vision content: `frontend/src/app/about/page.tsx` (or dedicated MDX file if applicable)

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Join the Waitlist (Priority: P2)

**Goal**: Allow potential readers to sign up for a waitlist.

**Independent Test**: Fill and submit the waitlist form on the "Contact" page; verify data is saved to `localStorage`.

### Implementation for User Story 3

- [ ] T018 [US3] Implement Contact page route: `frontend/src/app/contact/page.tsx`
- [ ] T019 [P] [US3] Develop waitlist form component: `frontend/src/components/waitlist-form.tsx`
- [ ] T020 [P] [US3] Implement `localStorage` utility for saving waitlist entries: `frontend/src/lib/local-storage.ts`
- [ ] T021 [US3] Integrate form with `localStorage` utility: `frontend/src/app/contact/page.tsx`

**Checkpoint**: All user stories should now be independently functional

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T022 Ensure mobile-perfect responsive design across all pages: `frontend/src/app/globals.css`, component styles
- [ ] T023 Implement full accessibility (ARIA attributes, keyboard navigation): across all UI components and pages
- [ ] T024 Perform performance optimizations (e.g., image optimization, code splitting) to meet FCP < 1.5s: `next.config.mjs`, component-level
- [ ] T025 Configure Vercel deployment: `vercel.json`
- [ ] T026 Code cleanup and refactoring: `frontend/src/`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3)
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - May integrate with US1 but should be independently testable
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - May integrate with US1/US2 but should be independently testable

### Within Each User Story

- Models before services (N/A for this frontend-only project)
- Services before endpoints (N/A for this frontend-only project, think components before pages)
- Core implementation before integration
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes, all user stories can start in parallel (if team capacity allows)
- Within User Story 1: T010, T012, T013, T014 can be parallel
- Within User Story 3: T019, T020 can be parallel
- Different user stories can be worked on in parallel by different team members

---

## Parallel Example: User Story 1

```bash
# Launch all parallelizable tasks for User Story 1 together:
Task: "T010 [P] [US1] Create dummy MDX content for 5 chapters (each with 2 topics): frontend/src/content/chapters/chapter-1.mdx, ..., frontend/src/content/chapters/chapter-5.mdx"
Task: "T012 [P] [US1] Develop MDX loader/renderer component: frontend/src/components/mdx-renderer.tsx"
Task: "T013 [P] [US1] Implement chapter navigation component: frontend/src/components/chapter-navigation.tsx"
Task: "T014 [P] [US1] Implement scroll progress bar component: frontend/src/components/progress-bar.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Test independently → Deploy/Demo
5. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1
   - Developer B: User Story 2
   - Developer C: User Story 3
3. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Verify tests fail before implementing
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
