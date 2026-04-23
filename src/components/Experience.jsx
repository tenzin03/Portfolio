import React from 'react';
import { Card } from '../components/Card';

const experiences = [
  {
    role: 'Software Quality Assurance Intern',
    company: 'Nandi Solutions Software',
    duration: 'Feb 2026 – Present',
    points: [
      'Designed and executed structured test cases for web and mobile applications, covering functional, regression, and edge scenarios',
      'Logged and tracked defects using Jira/Trello with clear documentation of severity, reproduction steps, and impact',
      'Validated user experience and cross-platform compatibility across browsers, devices, and operating systems',
    ],
  },
  {
    role: 'WordPress Theme & Plugin Developer Intern',
    company: 'Genesis Web-technology',
    duration: 'Nov 2024 – Apr 2025',
    points: [
      'Developed themes and plugins using PHP, HTML, jQuery, and AJAX',
      'Conducted unit and integration tests on custom plugins, validating hooks, filters, and third-party API integrations',
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-20">
      <h2 className="text-3xl font-bold tracking-tight mb-12">Experience</h2>
      <div className="space-y-6">
        {experiences.map((exp, index) => (
          <Card key={index} className="flex flex-col md:flex-row md:justify-between gap-6 bg-card/30">
            <div className="flex-1">
              <h3 className="text-xl font-semibold mb-1">{exp.role}</h3>
              <p className="text-primary text-sm mb-4">{exp.company}</p>
              <ul className="space-y-2">
                {exp.points.map((point, i) => (
                  <li key={i} className="text-muted text-sm flex gap-2">
                    <span className="text-primary mt-1.5 w-1 h-1 rounded-full bg-primary flex-shrink-0"></span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="text-sm text-muted whitespace-nowrap">
              {exp.duration}
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
