import React from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Search, Bug, Zap, Globe } from 'lucide-react';

export function About() {
  return (
    <section className="py-32 md:py-48 animation-fade-in">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="space-y-6 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            About Me<span className="text-primary">.</span>
          </h1>
          <p className="text-muted text-lg leading-relaxed">
            I am Tenzin Dolkar, an aspiring Software Quality Assurance Engineer with a passion for delivering seamless and robust user experiences. My background blends technical knowledge from my Bachelor of Computer Application degree with hands-on experience in both development and testing roles.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="bg-card/40 border-primary/20">
            <h3 className="text-xl font-semibold mb-4 text-primary">My Philosophy</h3>
            <p className="text-muted leading-relaxed">
              I believe that quality is not just a phase, but a continuous mindset. My goal is to break things early so your end-users never have to. From manual exploratory testing to structured test plans, I focus on the edge cases that others might miss.
            </p>
          </Card>
          
          <Card className="bg-card/30">
            <h3 className="text-xl font-semibold mb-4">Core Focus Areas</h3>
            <ul className="space-y-3 text-muted">
              <li className="flex items-center gap-3">
                <Search className="w-5 h-5 text-blue-400" /> Comprehensive Test Planning
              </li>
              <li className="flex items-center gap-3">
                <Bug className="w-5 h-5 text-green-400" /> Defect Lifecycle Management
              </li>
              <li className="flex items-center gap-3">
                <Zap className="w-5 h-5 text-orange-400" /> REST API Validation
              </li>
              <li className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-cyan-400" /> Cross-Platform Testing
              </li>
            </ul>
          </Card>
        </div>
        
        <div className="flex justify-center md:justify-start pt-8">
          <Button variant="outline" className="rounded-full px-8">Download Resume</Button>
        </div>
      </div>
    </section>
  );
}
