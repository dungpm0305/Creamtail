import React from 'react';
import { cn } from '../utils/cn';
import { Container } from './Container';

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  background?: 'cream' | 'white' | 'primary' | 'transparent';
  spacing?: 'sm' | 'md' | 'lg' | 'none';
  containerized?: boolean;
  containerMaxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  children: React.ReactNode;
}

export const Section = React.forwardRef<HTMLElement, SectionProps>(({ 
  className, 
  background = 'transparent',
  spacing = 'md',
  containerized = true,
  containerMaxWidth = '2xl',
  id,
  children, 
  ...props 
}, ref) => {
  const content = containerized ? (
    <Container maxWidth={containerMaxWidth}>{children}</Container>
  ) : children;

  return (
    <section 
      ref={ref}
      id={id}
      className={cn(
        "w-full transition-system-normal",
        {
          // Backgrounds
          "bg-cream text-primary": background === 'cream',
          "bg-white text-primary": background === 'white',
          "bg-primary text-cream": background === 'primary',
          "bg-transparent": background === 'transparent',
          
          // Spacing
          "py-xl md:py-2xl": spacing === 'sm',
          "py-2xl md:py-3xl": spacing === 'md',
          "py-3xl md:py-[6rem]": spacing === 'lg',
          "py-0": spacing === 'none',
        },
        className
      )} 
      {...props}
    >
      {content}
    </section>
  );
});

Section.displayName = 'Section';
