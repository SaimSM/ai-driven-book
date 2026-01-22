// frontend/src/app/api/chapters/route.ts
import { getAllChapters } from '@/lib/chapters';
import { getMdxSource } from '@/lib/mdx'; // Import getMdxSource

export async function GET() {
  try {
    const allChapters = await getAllChapters();

    // Serialize MDX content for each chapter on the server
    const chaptersWithSerializedContent = await Promise.all(
      allChapters.map(async (chapter) => {
        const mdxSource = await getMdxSource(chapter.content);
        return {
          slug: chapter.slug,
          title: chapter.title,
          description: chapter.description,
          source: mdxSource, // Include the serialized MDX source
        };
      })
    );

    return Response.json(chaptersWithSerializedContent);
  } catch (error) {
    console.error('Error fetching chapters:', error);
    return new Response(JSON.stringify({ message: 'Error fetching chapters' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}