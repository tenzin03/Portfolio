import React from 'react';
import { Card } from '../components/Card';

const projects = [
  {
    title: 'Hotel Management System',
    description: 'Full-stack hotel management app supporting room inventory, booking, check-in/check-out, and billing. Designed end-to-end test plans covering functional flows and edge cases like double-bookings and invalid dates.',
    tags: ['Full-Stack', 'Test Planning', 'Edge Cases'],
  },
  {
    title: 'To-Do List WordPress Plugin',
    description: 'Custom WordPress plugin for task creation, editing, deletion, and status tracking. Conducted compatibility testing across WordPress versions (5.0–6.5) and popular themes.',
    tags: ['WordPress', 'Compatibility Testing', 'Plugin Dev'],
  },
  {
    title: 'Yango Mobile App – Test Plan',
    description: 'Self-initiated QA project with a comprehensive test plan covering ride booking, real-time tracking, fare calculation, and cancellation limits. Prioritized testing across iOS and Android with network and device fragmentation in mind.',
    tags: ['Mobile QA', 'Test Strategy', 'iOS & Android'],
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-20">
      <h2 className="text-3xl font-bold tracking-tight mb-12">Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <Card key={index} className="flex flex-col gap-4 bg-card/30 hover:bg-card/50">
            <h3 className="text-xl font-semibold">{project.title}</h3>
            <p className="text-muted text-sm flex-1 leading-relaxed">{project.description}</p>
            <div className="flex flex-wrap gap-2 mt-4">
              {project.tags.map((tag, i) => (
                <span key={i} className="text-xs font-medium px-3 py-1 bg-white/5 rounded-full text-muted-foreground border border-white/5">
                  {tag}
                </span>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
