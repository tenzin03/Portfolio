import React from 'react';
import { Card } from '../components/Card';

const education = [
  {
    degree: 'Bachelor of Computer Application',
    institution: 'Thames International College (TU affiliated)',
  },
  {
    degree: 'High School — Science (PCB), CBSE',
    institution: 'Tibetan Homes School, Mussoorie',
  },
];

export function Education() {
  return (
    <section id="education" className="py-20">
      <h2 className="text-3xl font-bold tracking-tight mb-12">Education</h2>
      <div className="space-y-4">
        {education.map((edu, index) => (
          <Card key={index} className="flex flex-col justify-center gap-1 bg-card/30">
            <h3 className="text-lg font-semibold">{edu.degree}</h3>
            <p className="text-muted text-sm">{edu.institution}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
