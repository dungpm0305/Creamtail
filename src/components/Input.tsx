import React from 'react';
import { cn } from '../utils/cn';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(({ 
  className, 
  label, 
  error, 
  helperText,
  id, 
  disabled,
  required,
  ...props 
}, ref) => {
  const inputId = id || React.useId();
  
  return (
    <div className="flex flex-col gap-xs w-full">
      {label && (
        <label htmlFor={inputId} className="text-body-small font-semibold text-primary flex gap-1">
          {label}
          {required && <span className="text-secondary">*</span>}
        </label>
      )}
      <input
        ref={ref}
        id={inputId}
        disabled={disabled}
        required={required}
        className={cn(
          "flex w-full rounded-lg border-2 border-[color-mix(in_srgb,var(--color-primary)_20%,transparent)] bg-white px-md py-sm text-body transition-system-normal placeholder:text-[color-mix(in_srgb,var(--color-primary)_40%,transparent)] focus:outline-none focus:border-primary focus:ring-0 disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-[color-mix(in_srgb,var(--color-primary)_5%,transparent)]",
          error && "border-secondary focus:border-secondary",
          className
        )}
        {...props}
      />
      {error ? (
        <span className="text-caption text-secondary">{error}</span>
      ) : helperText ? (
        <span className="text-caption text-primary opacity-60">{helperText}</span>
      ) : null}
    </div>
  );
});

Input.displayName = 'Input';
