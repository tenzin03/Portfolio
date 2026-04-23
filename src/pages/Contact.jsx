import React from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Mail, Briefcase, Gitlab, Smartphone } from 'lucide-react';

export function Contact() {
  return (
    <section className="py-20 md:py-32 animation-fade-in">
      <div className="max-w-4xl mx-auto flex flex-col items-start px-4 md:px-0">
        
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
          Let's Connect
        </h1>
        
        <p className="text-muted text-lg max-w-xl mb-12 leading-relaxed">
          Interested in working together or have a QA opportunity? I'd love to hear from you.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full mb-12">
          <Card className="flex flex-col items-start gap-4 p-6 bg-card/40 border-white/5 hover:border-white/10 hover:bg-card/60 transition-colors">
            <Mail className="w-6 h-6 text-gray-200" />
            <div className="space-y-1">
              <h3 className="font-semibold text-lg text-foreground">Email</h3>
              <p className="text-muted text-sm break-all">tenzin.dolkar980@gmail.com</p>
            </div>
          </Card>

          <Card className="flex flex-col items-start gap-4 p-6 bg-card/40 border-white/5 hover:border-white/10 hover:bg-card/60 transition-colors">
            <Briefcase className="w-6 h-6 text-amber-700" />
            <div className="space-y-1">
              <h3 className="font-semibold text-lg text-foreground">LinkedIn</h3>
              <p className="text-muted text-sm break-all">linkedin.com/in/tenzin-dolkar98020</p>
            </div>
          </Card>

          <Card className="flex flex-col items-start gap-4 p-6 bg-card/40 border-white/5 hover:border-white/10 hover:bg-card/60 transition-colors">
            <Gitlab className="w-6 h-6 text-orange-500" />
            <div className="space-y-1">
              <h3 className="font-semibold text-lg text-foreground">GitLab</h3>
              <p className="text-muted text-sm break-all">gitlab.com/tenzin.dolkar980</p>
            </div>
          </Card>

          <Card className="flex flex-col items-start gap-4 p-6 bg-card/40 border-white/5 hover:border-white/10 hover:bg-card/60 transition-colors">
            <Smartphone className="w-6 h-6 text-purple-500" />
            <div className="space-y-1">
              <h3 className="font-semibold text-lg text-foreground">Phone</h3>
              <p className="text-muted text-sm break-all">+977 9866667299</p>
            </div>
          </Card>
        </div>

        <Button 
          className="bg-gray-200 text-black hover:bg-gray-300 font-medium rounded-md px-6 py-2.5 h-auto transition-colors"
          onClick={() => window.location.href = "mailto:tenzin.dolkar980@gmail.com"}
        >
          Send an Email
        </Button>

      </div>
    </section>
  );
}
