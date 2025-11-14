'use client';

import React, { forwardRef } from 'react';
import { cn } from '@/lib/utils/cn';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  className?: string;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(({
  variant = 'primary',
  size = 'md',
  children,
  className,
  ...props
}, ref) => {
  // Base styles - common to all buttons
  const baseStyles = [
    'inline-flex',
    'items-center',
    'justify-center',
    'font-semibold',
    'transition-all',
    'duration-300',
    'ease-in-out',
    'focus:outline-none',
    'focus:ring-2',
    'focus:ring-offset-2',
    'disabled:opacity-50',
    'disabled:cursor-not-allowed',
    'disabled:pointer-events-none',
    'whitespace-nowrap',
  ].join(' ');

  // Variant styles
  const variants = {
    primary: [
      'bg-[var(--accent-orange)]',
      'text-white',
      'hover:bg-[var(--accent-orange-hover)]',
      'active:bg-[var(--accent-orange-hover)]',
      'focus:ring-[var(--accent-orange)]',
      'shadow-[0_4px_12px_rgba(193,90,0,0.25)]',
      'hover:shadow-[0_6px_20px_rgba(193,90,0,0.35)]',
      'hover:-translate-y-0.5',
      'active:translate-y-0',
    ].join(' '),
    secondary: [
      'bg-[var(--warm-grey)]',
      'text-white',
      'hover:bg-[var(--primary-black)]',
      'active:bg-[var(--primary-black)]',
      'focus:ring-[var(--warm-grey)]',
      'shadow-[0_2px_8px_rgba(0,0,0,0.12)]',
      'hover:shadow-[0_4px_12px_rgba(0,0,0,0.18)]',
      'hover:-translate-y-0.5',
      'active:translate-y-0',
    ].join(' '),
    outline: [
      'bg-transparent',
      'border-2',
      'border-[var(--accent-orange)]',
      'text-[var(--accent-orange)]',
      'hover:bg-[var(--accent-orange)]',
      'hover:text-white',
      'active:bg-[var(--accent-orange-hover)]',
      'active:border-[var(--accent-orange-hover)]',
      'focus:ring-[var(--accent-orange)]',
      'hover:-translate-y-0.5',
      'active:translate-y-0',
    ].join(' '),
    ghost: [
      'bg-transparent',
      'text-[var(--accent-orange)]',
      'hover:bg-[var(--accent-orange)]/10',
      'active:bg-[var(--accent-orange)]/20',
      'focus:ring-[var(--accent-orange)]',
      'hover:text-[var(--accent-orange-hover)]',
    ].join(' '),
  };

  // Size styles with proper padding and typography
  const sizes = {
    sm: [
      'px-4',        // 16px horizontal padding
      'py-2',        // 8px vertical padding
      'text-[var(--text-sm)]',  // 14px font size
      'rounded-lg',  // 8px border radius
      'min-h-[36px]', // Minimum height for touch targets
    ].join(' '),
    md: [
      'px-6',        // 24px horizontal padding
      'py-3',        // 12px vertical padding
      'text-[var(--text-base)]', // 16px font size
      'rounded-lg',  // 8px border radius
      'min-h-[44px]', // Minimum height for touch targets
    ].join(' '),
    lg: [
      'px-8',        // 32px horizontal padding
      'py-4',        // 16px vertical padding
      'text-[var(--text-lg)]',  // 18px font size
      'rounded-lg',  // 8px border radius
      'min-h-[52px]', // Minimum height for touch targets
    ].join(' '),
  };

  return (
    <button
      ref={ref}
      className={cn(
        baseStyles,
        variants[variant],
        sizes[size],
        className
      )}
      style={{ 
        fontFamily: 'var(--font-sans)',
        fontWeight: 'var(--font-semibold)',
      }}
      {...props}
    >
      {children}
    </button>
  );
});

Button.displayName = 'Button';
