// frontend/src/components/waitlist-form.tsx
"use client";

import React, { useState } from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { addWaitlistEntry } from "@/lib/local-storage"; // Import the utility

export interface WaitlistEntry {
  name: string;
  email: string;
  timestamp: string;
}

export function WaitlistForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null); // Clear any previous errors

    if (!name || !email) {
      setError('Please fill in both name and email.');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    const newEntry: WaitlistEntry = {
      name,
      email,
      timestamp: new Date().toISOString(),
    };

    // Use the localStorage utility to save the entry
    addWaitlistEntry(newEntry);
    console.log('New waitlist entry saved to localStorage:', newEntry); // Keep console log for now as it helps with debugging

    setIsSubmitted(true);
    setName('');
    setEmail('');
  };

  if (isSubmitted) {
    return (
      <div className="text-center p-8 bg-green-50 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-lg">
        <h2 className="text-2xl font-bold mb-4">Thank You for Joining!</h2>
        <p>You've been successfully added to our waitlist. We'll keep you updated!</p>
        <Button onClick={() => setIsSubmitted(false)} className="mt-6">
          Join another person
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 p-6 border rounded-lg shadow-sm bg-card">
      {error && <p role="alert" className="text-red-500 text-sm mb-4">{error}</p>}
      <div>
        <Label htmlFor="name">Name</Label>
        <Input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="John Doe"
          required
        />
      </div>
      <div>
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="john.doe@example.com"
          required
        />
      </div>
      <Button type="submit" className="w-full">
        Join Waitlist
      </Button>
    </form>
  );
}
