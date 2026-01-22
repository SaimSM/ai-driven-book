# Data Model for AI-Native Book Website

This document defines the key data entities and their structures for the AI-Native Book Website.

## Entity: Chapter

Represents a main section of the book content.

- **`id`**: `string` (Unique identifier for the chapter, e.g., "chapter-1")
- **`title`**: `string` (Display title of the chapter, e.g., "Introduction to AI-Native Development")
- **`topics`**: `Topic[]` (An array of Topic entities that belong to this chapter)

## Entity: Topic

Represents a sub-section within a chapter, containing the actual book content.

- **`id`**: `string` (Unique identifier for the topic, e.g., "topic-1-1")
- **`title`**: `string` (Display title of the topic)
- **`content`**: `string` (The MDX content of the topic)

## Entity: WaitlistEntry

Represents a user's submission to the waitlist form. Stored in `localStorage`.

- **`id`**: `string` (Unique identifier for the entry, e.g., a timestamp or UUID)
- **`name`**: `string` (The name provided by the user)
- **`email`**: `string` (The email provided by the user)
- **`timestamp`**: `string` (ISO 8601 format, when the entry was submitted)
