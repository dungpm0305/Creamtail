import React from 'react';
import { cn } from '../utils/cn';
import { Icons } from '../utils/icons';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  fullWidth?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ 
  className, 
  variant = 'primary', 
  size = 'md', 
  loading = false,
  disabled,
  fullWidth = false,
  children, 
  ...props 
}, ref) => {
  return (
    <button
      ref={ref}
      disabled={disabled || loading}
      className={cn(
        "inline-flex items-center justify-center font-semibold transition-system-normal focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed",
        {
          // Variants
          "bg-secondary text-cream hover:opacity-90": variant === 'primary',
          "border border-cream text-cream hover:bg-secondary hover:border-secondary hover:text-cream": variant === 'secondary',
          "border-2 border-cream text-cream hover:bg-cream hover:text-primary": variant === 'outline',
          "text-cream hover:bg-white/10": variant === 'ghost',
          
          // Sizes
          "px-sm py-xs text-body-small rounded-md": size === 'sm',
          "px-lg py-sm text-body rounded-lg": size === 'md',
          "px-xl py-md text-body-large rounded-xl": size === 'lg',
          
          // Width
          "w-full": fullWidth,
        },
        className
      )}
      {...props}
    >
      {loading && <Icons.Spinner className="mr-2 h-4 w-4 animate-spin" />}
      {children}
    </button>
  );
});

Button.displayName = 'Button';
