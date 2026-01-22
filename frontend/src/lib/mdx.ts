// frontend/src/lib/mdx.ts
import { serialize } from 'next-mdx-remote/serialize';
import remarkGfm from 'remark-gfm';

interface MdxSource {
  compiledSource: string;
  frontmatter: Record<string, any>;
}

export async function getMdxSource(content: string): Promise<MdxSource> {
  const mdxSource = await serialize(content, {
    mdxOptions: {
      remarkPlugins: [remarkGfm],
      rehypePlugins: [], // Add any rehype plugins here if needed
      format: 'mdx',
    },
    parseFrontmatter: true, // If you're using frontmatter in your MDX files
  });
  return mdxSource as MdxSource;
}
