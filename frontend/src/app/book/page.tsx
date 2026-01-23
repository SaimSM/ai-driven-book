// frontend/src/app/book/page.tsx
"use client"; 

import { MdxRenderer } from '@/components/mdx-renderer';
import { ChapterNavigation } from '@/components/chapter-navigation';
import { ProgressBar } from '@/components/progress-bar';
import { useEffect, useState, useRef } from 'react';
import { Chatbot } from '@/components/Chatbot';
import { Button } from '@/components/ui/button';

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
  const [selectedText, setSelectedText] = useState("");
  const [selectionPosition, setSelectionPosition] = useState<{ x: number, y: number } | null>(null);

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

  // Effect to observe chapters for active state
  useEffect(() => {
    if (chapters.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
            setActiveChapterSlug(entry.target.id);
          }
        });
      },
      { threshold: 0.5, rootMargin: '-60px 0px -40% 0px' }
    );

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
  }, [chapters]);

  const handleMouseUp = () => {
    const selection = window.getSelection();
    const text = selection?.toString().trim();
    if (text) {
      const range = selection?.getRangeAt(0);
      if (range) {
        const rect = range.getBoundingClientRect();
        setSelectionPosition({ x: rect.left + window.scrollX, y: rect.bottom + window.scrollY });
        setSelectedText(text);
      }
    } else {
      setSelectionPosition(null);
      // Don't clear selected text here, allow it to be used by the chatbot
    }
  };

  const clearSelectedText = () => {
    setSelectedText("");
    setSelectionPosition(null);
  }

  const handleAskAboutSelection = () => {
    // The chatbot will open automatically due to the useEffect in Chatbot.tsx
    // We just need to hide the button
    setSelectionPosition(null);
  }

  return (
    <div className="flex relative" onMouseUp={handleMouseUp}>
      <ProgressBar />
      <ChapterNavigation 
        chapters={chapters.map(ch => ({ slug: ch.slug, title: ch.title }))} 
        activeChapterSlug={activeChapterSlug} 
      />
      
      <div className="flex-grow p-8 max-w-3xl mx-auto">
        {chapters.length > 0 ? (
          chapters.map((mdxContent) => (
            <section
              key={mdxContent.slug}
              id={mdxContent.slug}
              ref={(el) => { chapterRefs.current[mdxContent.slug] = el; }}
              className="mb-16 pt-4"
            >
              <h2 className="text-4xl font-extrabold mb-8 text-center">{mdxContent.title}</h2>
              <MdxRenderer source={mdxContent.source} />
            </section>
          ))
        ) : (
          <p className="text-center text-lg">Loading chapters...</p>
        )}
      </div>

      {selectionPosition && (
        <Button
          onClick={handleAskAboutSelection}
          style={{ top: selectionPosition.y + 8, left: selectionPosition.x }}
          className="absolute bg-black text-white rounded-md px-3 py-1 text-sm"
        >
          Ask about this
        </Button>
      )}

      <Chatbot selectedText={selectedText} onClearSelectedText={clearSelectedText} />
    </div>
  );
}
