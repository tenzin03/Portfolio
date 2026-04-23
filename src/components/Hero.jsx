import React from 'react';
import { Link } from 'react-router-dom';

export function Hero() {
  return (
    <section id="home" className="pt-32 pb-20 md:pt-48 md:pb-32 flex flex-col-reverse md:flex-row items-center justify-between gap-12">
      <div className="flex-1 space-y-6">
        <div className="space-y-2">
          <p className="text-primary font-medium tracking-widest text-sm uppercase">Aspiring QA Engineer</p>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            Tenzin <br /> Dolkar<span className="text-primary">.</span>
          </h1>
        </div>
        <p className="text-muted max-w-lg text-lg leading-relaxed">
          Aspiring QA Engineer with hands-on experience in test case design, defect tracking, and cross-platform manual testing. I break things so your users don't have to.
        </p>
        <div className="flex gap-4 pt-4">
          <Link to="/contact" className="inline-flex items-center justify-center rounded-full text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary h-9 px-6 bg-white text-black hover:bg-white/90 shadow">Get in Touch</Link>
          <Link to="/about" className="inline-flex items-center justify-center rounded-full text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary h-9 px-6 border border-card-border bg-transparent hover:bg-card text-foreground">About Me</Link>
        </div>
      </div>
      <div className="flex-1 flex justify-center md:justify-end">
        <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border border-white/10 relative">
          {/* Avatar placeholder - user can replace this image */}
          <div className="w-full h-full bg-gradient-to-br from-card to-background flex items-center justify-center">
            <span className="text-muted">Avatar Image</span>
          </div>
        </div>
      </div>
    </section>
  );
}
