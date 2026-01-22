// frontend/src/components/footer.tsx
export function Footer() {
  return (
    <footer className="bg-background border-t border-border p-4 text-center text-sm text-muted-foreground">
      © {new Date().getFullYear()} AI-Native Book. All rights reserved.
    </footer>
  );
}
