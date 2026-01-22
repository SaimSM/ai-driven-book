// frontend/src/lib/chapters.ts
import { promises as fs } from 'fs';
import path from 'path';
import matter from 'gray-matter'; // To parse frontmatter from MDX files

export interface Chapter {
  id: string;
  slug: string; // Used for URL and identification
  title: string;
  description: string;
  content: string; // Full MDX content
}

export async function getAllChapters(): Promise<Chapter[]> {
  const chaptersDirectory = path.join(process.cwd(), 'frontend', 'src', 'content', 'chapters');
  const filenames = await fs.readdir(chaptersDirectory);

  const chapters = await Promise.all(
    filenames.map(async (filename) => {
      const filePath = path.join(chaptersDirectory, filename);
      const fileContents = await fs.readFile(filePath, 'utf8');

      // Use gray-matter to parse the frontmatter and content
      const { data, content } = matter(fileContents);

      return {
        id: data.id || filename.replace(/\.mdx$/, ''), // Use ID from frontmatter or filename
        slug: filename.replace(/\.mdx$/, ''),
        title: data.title || 'Untitled Chapter',
        description: data.description || 'No description available.',
        content, // Include the full content for later serialization
      };
    })
  );

  // Sort chapters by slug/id if they have a numerical pattern (e.g., chapter-1, chapter-2)
  chapters.sort((a, b) => {
    const numA = parseInt(a.slug.match(/\d+/)![0]);
    const numB = parseInt(b.slug.match(/\d+/)![0]);
    return numA - numB;
  });

  return chapters;
}
