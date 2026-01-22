// frontend/src/app/contact/page.tsx
import { WaitlistForm } from '@/components/waitlist-form';

export default function ContactPage() {
  return (
    <div className="container mx-auto p-8 max-w-xl">
      <h1 className="text-4xl font-extrabold mb-8 text-center">Join Our Waitlist</h1>
      <p className="text-lg text-muted-foreground mb-8 text-center">
        Be the first to know about updates, new chapters, and special offers.
      </p>
      
      <WaitlistForm />
    </div>
  );
}
