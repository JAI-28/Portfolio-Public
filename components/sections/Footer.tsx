'use client';

export default function Footer() {
  return (
    <footer className="mx-auto mt-20 max-w-6xl px-4 py-8 text-center text-base text-muted-foreground border-t border-border/40">
      <p>
        © {new Date().getFullYear()} Jayasai Nagarajan. All rights reserved.
      </p>
    </footer>
  );
}
