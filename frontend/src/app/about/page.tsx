// frontend/src/app/about/page.tsx
export default function AboutPage() {
  return (
    <div className="container mx-auto p-8 max-w-3xl">
      <h1 className="text-4xl font-extrabold mb-8 text-center">About the Author & Vision</h1>
      
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-4">The Author</h2>
        <p className="text-lg text-muted-foreground leading-relaxed">
          [Author Name] is a visionary in the field of AI and software development, with over 15 years of experience
          leading innovative projects at the intersection of artificial intelligence and cutting-edge technology.
          A passionate advocate for AI-Native Driven Development, [Author Name] believes in harnessing the full
          potential of AI to create intelligent, adaptive, and transformative software solutions.
          This book distills years of practical experience and forward-thinking research into an accessible guide for developers, architects, and business leaders.
        </p>
      </section>

      <section>
        <h2 className="text-3xl font-bold mb-4">Our Vision for AI-Native Driven Development</h2>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Our vision is to empower a new generation of software creators to build applications that are inherently intelligent,
          constantly learning, and seamlessly integrated with AI from their foundational design. We envision a future where
          software is not merely "AI-powered" but "AI-native" – systems that self-optimize, anticipate user needs, and
          evolve autonomously. This paradigm shift will unlock unprecedented levels of innovation, efficiency, and
          human-computer collaboration, driving progress across all sectors.
        </p>
        <p className="text-lg text-muted-foreground leading-relaxed mt-4">
          Through this book and ongoing community efforts, we aim to provide the knowledge, tools, and best practices
          necessary to navigate this exciting new era of software engineering.
        </p>
      </section>
    </div>
  );
}
