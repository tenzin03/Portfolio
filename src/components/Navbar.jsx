import React from 'react';
import { Link } from 'react-router-dom';

export function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-sm border-b border-white/5">
      <div className="max-w-6xl mx-auto px-4 h-20 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold tracking-tighter">
          TD.
        </Link>
        <div className="hidden md:flex gap-8">
          <Link to="/" className="text-sm font-medium text-muted hover:text-foreground transition-colors">Home</Link>
          <Link to="/about" className="text-sm font-medium text-muted hover:text-foreground transition-colors">About</Link>
          <Link to="/contact" className="text-sm font-medium text-muted hover:text-foreground transition-colors">Contact</Link>
        </div>
      </div>
    </nav>
  );
}
