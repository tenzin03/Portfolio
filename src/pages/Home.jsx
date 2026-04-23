import React from 'react';
import { Hero } from '../components/Hero';
import { Skills } from '../components/Skills';
import { Experience } from '../components/Experience';
import { Projects } from '../components/Projects';
import { Education } from '../components/Education';

export function Home() {
  return (
    <div className="flex flex-col gap-8">
      <Hero />
      <Skills />
      <Experience />
      <Projects />
      <Education />
    </div>
  );
}
