import React from 'react';
import { cn } from '../utils/cn';

export function Card({ className, children, ...props }) {
  return (
    <div 
      className={cn(
        "rounded-2xl border border-white/5 bg-card/50 p-6 backdrop-blur-sm transition-all hover:bg-card hover:border-white/10",
        className
      )} 
      {...props}
    >
      {children}
    </div>
  );
}
