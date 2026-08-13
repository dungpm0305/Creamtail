import React from 'react';
import { cn } from '../utils/cn';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  children: React.ReactNode;
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(({
  className,
  variant = 'primary',
  children,
  ...props
}, ref) => {
  return (
    <span
      ref={ref}
      className={cn(
        "inline-flex items-center justify-center px-sm py-1 text-caption rounded-full font-semibold",
        {
          "bg-primary text-cream": variant === 'primary',
          "bg-secondary text-cream": variant === 'secondary',
          "border border-primary text-primary bg-transparent": variant === 'outline',
        },
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
});

Badge.displayName = 'Badge';
