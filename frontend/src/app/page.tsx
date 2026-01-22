// frontend/src/app/page.tsx
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center p-8 space-y-16">
      {/* Hero Section */}
      <section className="flex flex-col items-center space-y-6 max-w-3xl mx-auto">
        <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
          AI-Native Driven Development
        </h1>
        <p className="mt-4 text-xl text-muted-foreground max-w-2xl">
          Unlock the future of software with intelligence-first principles. This book guides you through building robust, scalable, and innovative AI-native applications.
        </p>
        <Link href="/book" className="mt-8 px-8 py-3 bg-primary text-primary-foreground rounded-md text-lg font-semibold hover:bg-primary/90 transition-colors">
          Read the Book
        </Link>
      </section>

      {/* Book Preview Section */}
      <section className="flex flex-col items-center space-y-8 max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold tracking-tight">Sneak Peek Inside</h2>
        <div className="flex flex-col md:flex-row items-center space-y-8 md:space-y-0 md:space-x-12 bg-card p-8 rounded-lg shadow-lg">
          <div className="md:w-1/3">
            <Image
              src="/ai-book-cover.svg" // Updated to SVG
              alt="AI-Native Driven Development Book Cover"
              width={300}
              height={400}
              layout="responsive"
              className="rounded-lg shadow-xl"
            />
          </div>
          <div className="md:w-2/3 text-left space-y-4">
            <p className="text-lg text-muted-foreground">
              Dive into 5 comprehensive chapters that demystify AI-native architecture, intelligent agents, data pipelines, and ethical considerations. Each chapter is packed with insights and practical examples to accelerate your journey.
            </p>
            <p className="text-lg text-muted-foreground">
              Learn how to integrate AI seamlessly into your development lifecycle, from concept to deployment, and build applications that truly leverage the power of artificial intelligence.
            </p>
            <Link href="/book" className="inline-block mt-4 px-6 py-2 border border-primary text-primary rounded-md font-medium hover:bg-primary/10 transition-colors">
              View All Chapters
            </Link>
          </div>
        </div>
      </section>

      {/* Main Call to Action (Waitlist) */}
      <section className="flex flex-col items-center space-y-6 max-w-3xl mx-auto py-16">
        <h2 className="text-4xl font-bold tracking-tight">Ready to Transform Your Development Workflow?</h2>
        <p className="text-xl text-muted-foreground max-w-2xl">
          Join our waitlist to get exclusive updates, early access, and insights into the world of AI-Native Driven Development.
        </p>
        <Link href="/contact" className="mt-8 px-8 py-3 bg-accent text-accent-foreground rounded-md text-lg font-semibold hover:bg-accent/90 transition-colors">
          Join the Waitlist
        </Link>
      </section>
    </div>
  );
}