import React from 'react';

export function Footer() {
  return (
    <footer className="border-t border-white/5 py-8 mt-24">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm text-muted">
          © 2026 Tenzin Dolkar. All rights reserved.
        </p>
        <div className="flex gap-6">
          <a href="#" className="text-sm text-muted hover:text-foreground transition-colors">LinkedIn</a>
          <a href="#" className="text-sm text-muted hover:text-foreground transition-colors">GitLab</a>
          <a href="#" className="text-sm text-muted hover:text-foreground transition-colors">Email</a>
        </div>
      </div>
    </footer>
  );
}
