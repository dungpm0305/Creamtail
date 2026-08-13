import React from 'react';
import { cn } from '../utils/cn';

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  children: React.ReactNode;
}

export const Container = React.forwardRef<HTMLDivElement, ContainerProps>(({ 
  className, 
  maxWidth = '2xl',
  children, 
  ...props 
}, ref) => {
  return (
    <div 
      ref={ref}
      className={cn(
        "mx-auto w-full px-4 md:px-8 lg:px-12",
        {
          "max-w-screen-sm": maxWidth === 'sm',
          "max-w-screen-md": maxWidth === 'md',
          "max-w-screen-lg": maxWidth === 'lg',
          "max-w-screen-xl": maxWidth === 'xl',
          "max-w-screen-2xl": maxWidth === '2xl',
        },
        className
      )} 
      {...props}
    >
      {children}
    </div>
  );
});

Container.displayName = 'Container';
