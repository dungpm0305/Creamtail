import React from 'react';
import { cn } from '../utils/cn';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'product' | 'feature';
  children: React.ReactNode;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(({ 
  className, 
  variant = 'default',
  children, 
  ...props 
}, ref) => {
  return (
    <div 
      ref={ref}
      className={cn(
        "transition-system-normal",
        {
          "bg-cream text-primary rounded-xl shadow-md hover:shadow-lg p-lg": variant === 'default',
          "bg-cream text-primary rounded-2xl shadow-sm hover:shadow-xl overflow-hidden group": variant === 'product',
          "bg-white/5 border border-white/10 text-cream rounded-xl hover:bg-white/10 p-lg backdrop-blur-sm": variant === 'feature',
        },
        className
      )} 
      {...props}
    >
      {children}
    </div>
  );
});

Card.displayName = 'Card';
