'use client';

import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  children: React.ReactNode;
}

export default function Button({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  children,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  const baseStyles = `
    inline-flex items-center justify-center gap-2
    font-semibold rounded-xl
    transition-all duration-200 ease-out
    focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-offset-2
    disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
  `;

  const variants = {
    primary: `
      bg-gradient-to-r from-blue-600 to-blue-700
      text-white
      hover:from-blue-500 hover:to-blue-600
      hover:shadow-lg hover:shadow-blue-500/25
      hover:-translate-y-0.5
      focus-visible:ring-blue-500
      active:translate-y-0
    `,
    secondary: `
      bg-transparent
      text-blue-600 dark:text-blue-400
      border-2 border-blue-600 dark:border-blue-400
      hover:bg-blue-50 dark:hover:bg-blue-950
      hover:border-blue-700 dark:hover:border-blue-300
      focus-visible:ring-blue-500
    `,
    accent: `
      bg-gradient-to-r from-orange-500 to-orange-600
      text-white
      hover:from-orange-400 hover:to-orange-500
      hover:shadow-lg hover:shadow-orange-500/25
      hover:-translate-y-0.5
      focus-visible:ring-orange-500
      active:translate-y-0
    `,
    ghost: `
      bg-transparent
      text-slate-600 dark:text-slate-300
      hover:bg-slate-100 dark:hover:bg-slate-800
      focus-visible:ring-slate-400
    `,
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <svg
          className="animate-spin h-5 w-5"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      ) : (
        leftIcon
      )}
      <span>{children}</span>
      {!isLoading && rightIcon}
    </button>
  );
}
