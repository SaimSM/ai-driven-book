// frontend/src/components/chapter-navigation.tsx
import Link from 'next/link';
// Removed: import { getAllChapters } from '@/lib/chapters';

interface ChapterLink {
  slug: string;
  title: string;
}

interface ChapterNavigationProps {
  chapters: ChapterLink[]; // Now receives chapters as a prop
  activeChapterSlug?: string; // To highlight the active chapter
}

export function ChapterNavigation({ chapters, activeChapterSlug }: ChapterNavigationProps) { // No longer async, receives chapters
  // Removed: const chapters = await getAllChapters();

  return (
    <nav aria-label="Chapter navigation" className="w-full md:w-64 p-4 sticky top-20 h-[calc(100vh-80px)] overflow-y-auto border-r border-border">
      <h2 className="text-xl font-bold mb-4">Chapters</h2>
      <ul>
        {chapters.map((chapter) => (
          <li key={chapter.slug} className="mb-2">
            <Link
              href={`/book#${chapter.slug}`} // Link to chapter section on the book page
              className={`block p-2 rounded-md hover:bg-muted transition-colors ${
                activeChapterSlug === chapter.slug ? 'bg-primary text-primary-foreground' : 'text-foreground'
              }`}
            >
              {chapter.title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
