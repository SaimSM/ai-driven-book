// frontend/src/components/mdx-renderer.tsx
import { MDXRemote, MDXRemoteProps } from 'next-mdx-remote/rsc';
import Image from 'next/image'; // Keep import for potential future use or if MDX content uses it
import Link from 'next/link'; // Assuming MDX content might have links

// Custom components to render MDX elements
// These will override the default HTML elements rendered by MDX.
// Applying 'prose' class on a parent div (like in page.tsx) usually handles basic styling,
// but these components offer fine-grained control for specific elements.
const components = {
  h1: ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h1 className={`text-4xl font-extrabold mb-4 mt-8 ${className}`} {...props} />
  ),
  h2: ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2 className={`text-3xl font-bold mb-3 mt-6 ${className}`} {...props} />
  ),
  h3: ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3 className={`text-2xl font-semibold mb-2 mt-4 ${className}`} {...props} />
  ),
  h4: ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h4 className={`text-xl font-semibold mb-2 mt-3 ${className}`} {...props} />
  ),
  p: ({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p className={`leading-7 [&:not(:first-child)]:mt-4 ${className}`} {...props} />
  ),
  a: ({ className, href, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <Link href={href || '#'} className={`font-medium text-primary underline underline-offset-4 ${className}`} {...props} />
  ),
  ul: ({ className, ...props }: React.HTMLAttributes<HTMLUListElement>) => (
    <ul className={`my-6 ml-6 list-disc [&>li]:mt-2 ${className}`} {...props} />
  ),
  ol: ({ className, ...props }: React.HTMLAttributes<HTMLOListElement>) => (
    <ol className={`my-6 ml-6 list-decimal [&>li]:mt-2 ${className}`} {...props} />
  ),
  li: ({ className, ...props }: React.HTMLAttributes<HTMLLIElement>) => (
    <li className={`${className}`} {...props} />
  ),
  blockquote: ({ className, ...props }: React.HTMLAttributes<HTMLQuoteElement>) => (
    <blockquote
      className={`mt-6 border-l-2 pl-6 italic [&>*]:text-muted-foreground ${className}`}
      {...props}
    />
  ),
  img: ({ className, alt, ...props }: React.ImgHTMLAttributes<HTMLImageElement>) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img className={`rounded-md border my-4 ${className}`} alt={alt} {...props} />
  ),
  // Code blocks can be enhanced with syntax highlighting libraries if needed
  pre: ({ className, ...props }: React.HTMLAttributes<HTMLPreElement>) => (
    <pre className={`my-4 overflow-x-auto rounded-md bg-muted p-4 font-mono text-sm ${className}`} {...props} />
  ),
  code: ({ className, ...props }: React.HTMLAttributes<HTMLElement>) => (
    <code className={`relative rounded px-[0.3rem] py-[0.2rem] font-mono text-sm ${className}`} {...props} />
  ),
  // Add other custom components as needed for specific styling or functionality
};

interface MdxRendererProps {
  source: MDXRemoteProps['source'];
}

export function MdxRenderer({ source }: MdxRendererProps) {
  if (!source) return null; // Handle case where source might be null or undefined
  return (
    <div className="mdx-content"> {/* Wrapper div for overall MDX styling context */}
      <MDXRemote source={source} components={components} />
    </div>
  );
}
