// frontend/src/lib/local-storage.ts
import { WaitlistEntry } from "@/components/waitlist-form";

const WAITLIST_KEY = "ai-native-book-waitlist";

// Function to retrieve all waitlist entries
export function getWaitlistEntries(): WaitlistEntry[] {
  if (typeof window === "undefined") {
    return []; // Return empty array if not in browser environment
  }
  try {
    const storedEntries = localStorage.getItem(WAITLIST_KEY);
    return storedEntries ? JSON.parse(storedEntries) : [];
  } catch (error) {
    console.error("Error retrieving waitlist entries from localStorage:", error);
    return [];
  }
}

// Function to add a new waitlist entry
export function addWaitlistEntry(entry: WaitlistEntry): void {
  if (typeof window === "undefined") {
    return; // Do nothing if not in browser environment
  }
  try {
    const entries = getWaitlistEntries();
    // Add new entry, ensuring no duplicates based on email (optional, but good practice)
    const updatedEntries = [...entries.filter(e => e.email !== entry.email), entry];
    localStorage.setItem(WAITLIST_KEY, JSON.stringify(updatedEntries));
  } catch (error) {
    console.error("Error saving waitlist entry to localStorage:", error);
  }
}
