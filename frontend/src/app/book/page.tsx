// frontend/src/app/book/page.tsx
"use client"; 

import { MdxRenderer } from '@/components/mdx-renderer';
import { ChapterNavigation } from '@/components/chapter-navigation';
import { ProgressBar } from '@/components/progress-bar';
import { useEffect, useState, useRef } from 'react';

// Define a type for MDX content source and frontmatter from the API
interface MdxContentData {
  source : string; // next-mdx-remote's serialized source type
  frontmatter: Record<string, number>; // Currently not used directly here, but part of source
  slug: string;
  title: string;
  description: string;
}

export default function BookPage() {
  const [chapters, setChapters] = useState<MdxContentData[]>([]);
  const [activeChapterSlug, setActiveChapterSlug] = useState<string | undefined>(undefined);
  const chapterRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    async function fetchChapterData() {
      try {
        const response = await fetch('/api/chapters');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data: MdxContentData[] = await response.json();
        setChapters(data);
      } catch (error) {
        console.error("Failed to fetch chapters:", error);
      }
    }
    fetchChapterData();
  }, []);

  // Effect to observe chapters for active state (client-side for Intersection Observer)
  useEffect(() => {
    if (chapters.length === 0) return; // Only set up observer once chapters are loaded

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.5) { // Chapter is at least 50% visible
            setActiveChapterSlug(entry.target.id);
          }
        });
      },
      { threshold: 0.5, rootMargin: '-60px 0px -40% 0px' } // Adjust rootMargin to make detection more stable, considering header height
    );

    // Ensure all refs are valid before observing
    chapters.forEach((chapter) => {
      const ref = chapterRefs.current[chapter.slug];
      if (ref) {
        observer.observe(ref);
      }
    });

    return () => {
      chapters.forEach((chapter) => {
        const ref = chapterRefs.current[chapter.slug];
        if (ref) {
          observer.unobserve(ref);
        }
      });
    };
  }, [chapters]); // Re-run observer setup if chapters data changes

  return (
    <div className="flex relative"> {/* Added relative to contain ProgressBar if needed */}
      <ProgressBar /> {/* Progress bar fixed at the top */}
      <ChapterNavigation 
        chapters={chapters.map(ch => ({ slug: ch.slug, title: ch.title }))} 
        activeChapterSlug={activeChapterSlug} 
      /> {/* Chapter navigation sidebar */}
      
      <div className="flex-grow p-8 max-w-3xl mx-auto">
        {chapters.length > 0 ? (
          chapters.map((mdxContent) => (
            <section
              key={mdxContent.slug}
              id={mdxContent.slug} // Important for scroll-to-ID navigation
              ref={(el) => { chapterRefs.current[mdxContent.slug] = el; }}
              className="mb-16 pt-4" // Add some padding to account for fixed header
            >
              <h2 className="text-4xl font-extrabold mb-8 text-center">{mdxContent.title}</h2>
              <MdxRenderer source={mdxContent.source} />
            </section>
          ))
        ) : (
          <p className="text-center text-lg">Loading chapters...</p>
        )}
      </div>
    </div>
  );
}