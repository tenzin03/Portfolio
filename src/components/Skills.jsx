import React from 'react';
import { Card } from '../components/Card';
import { Search, Bug, Zap, RotateCw, Globe, Bot } from 'lucide-react';

const skills = [
  {
    title: 'Test Case Design',
    description: 'Structured test plans, scenarios, and execution covering functional, regression, and edge cases aligned with SDLC/STLC.',
    icon: <Search className="w-6 h-6 text-blue-400" />,
    className: 'md:col-span-2 md:row-span-2 bg-card/40 border-primary/20'
  },
  {
    title: 'Bug Lifecycle',
    description: 'End-to-end bug reporting and tracking with Jira & Trello.',
    icon: <Bug className="w-6 h-6 text-green-400" />,
  },
  {
    title: 'API Testing',
    description: 'REST API validation using Postman for endpoints and integrations.',
    icon: <Zap className="w-6 h-6 text-orange-400" />,
  },
  {
    title: 'Agile & Scrum',
    description: 'Collaborative sprint testing within Agile methodologies.',
    icon: <RotateCw className="w-6 h-6 text-blue-400" />,
  },
  {
    title: 'Cross-Platform',
    description: 'Compatibility testing across browsers, devices, and operating systems.',
    icon: <Globe className="w-6 h-6 text-cyan-400" />,
  },
  {
    title: 'Automation',
    description: 'Exploring automation testing with Playwright for efficient regression coverage.',
    icon: <Bot className="w-6 h-6 text-pink-400" />,
    className: 'md:col-span-2'
  }
];

export function Skills() {
  return (
    <section id="skills" className="py-20">
      <h2 className="text-3xl font-bold tracking-tight mb-12">Skills & Expertise</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[minmax(180px,auto)]">
        {skills.map((skill, index) => (
          <Card key={index} className={`flex flex-col gap-4 ${skill.className || ''}`}>
            <div className="bg-white/5 w-12 h-12 rounded-lg flex items-center justify-center">
              {skill.icon}
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">{skill.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{skill.description}</p>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
