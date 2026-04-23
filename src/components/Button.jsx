import React from 'react';
import { cn } from '../utils/cn';

export function Button({ className, variant = 'primary', children, ...props }) {
  const baseStyles = "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary disabled:pointer-events-none disabled:opacity-50";
  
  const variants = {
    primary: "bg-primary text-background hover:bg-primary/90 shadow",
    outline: "border border-card-border bg-transparent hover:bg-card text-foreground",
    ghost: "hover:bg-card hover:text-foreground",
  };

  const sizes = {
    default: "h-9 px-4 py-2",
    sm: "h-8 rounded-md px-3 text-xs",
    lg: "h-10 rounded-md px-8",
    icon: "h-9 w-9",
  };

  return (
    <button
      className={cn(baseStyles, variants[variant], sizes.default, className)}
      {...props}
    >
      {children}
    </button>
  );
}
