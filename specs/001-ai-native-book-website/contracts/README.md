# Contracts for AI-Native Book Website

This document outlines the data interaction "contracts" within the AI-Native Book Website frontend. Since there is no backend API for this MVP, these contracts primarily define the structure of data exchanged between components and with local storage.

## 1. Book Content Contract (MDX Files)

- **Description**: Defines the expected structure and content of MDX files used for chapters and topics.
- **Input**: MDX file content.
- **Output**: Rendered React components and plain text.
- **Structure**: Each MDX file is expected to contain:
    - Frontmatter (YAML) for metadata (e.g., `title`, `chapterId`, `topicId`).
    - Markdown and embedded React components for the main content.
- **Example MDX Frontmatter**:
    ```yaml
    ---
    title: "Introduction to AI-Native Development"
    chapterId: "chapter-1"
    topicId: "topic-1-1"
    ---
    ```

## 2. Waitlist Form Data Contract

- **Description**: Defines the structure of data submitted via the waitlist form and stored in `localStorage`.
- **Method**: Client-side `localStorage` API.
- **Data Structure (per `WaitlistEntry` in `localStorage`)**:
    ```typescript
    interface WaitlistEntry {
        id: string; // Unique ID (e.g., UUID or timestamp)
        name: string;
        email: string;
        timestamp: string; // ISO 8601 string
    }
    ```
- **Storage Mechanism**: An array of `WaitlistEntry` objects stored under a specific key (e.g., `'ai-book-waitlist'`) in `localStorage`.
