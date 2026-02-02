'use client';

import React from 'react';

interface CardProps {
    variant?: 'default' | 'glass' | 'elevated';
    padding?: 'none' | 'sm' | 'md' | 'lg';
    hover?: boolean;
    children: React.ReactNode;
    className?: string;
}

export default function Card({
    variant = 'default',
    padding = 'md',
    hover = true,
    children,
    className = '',
}: CardProps) {
    const baseStyles = `
    rounded-2xl
    transition-all duration-300 ease-out
  `;

    const variants = {
        default: `
      bg-white dark:bg-slate-800
      border border-slate-200 dark:border-slate-700
    `,
        glass: `
      bg-white/70 dark:bg-slate-900/70
      backdrop-blur-xl
      border border-white/30 dark:border-slate-700/50
    `,
        elevated: `
      bg-white dark:bg-slate-800
      shadow-lg shadow-slate-200/50 dark:shadow-slate-900/50
    `,
    };

    const paddings = {
        none: '',
        sm: 'p-4',
        md: 'p-6',
        lg: 'p-8',
    };

    const hoverStyles = hover
        ? 'hover:shadow-xl hover:shadow-blue-500/10 hover:-translate-y-1'
        : '';

    return (
        <div
            className={`${baseStyles} ${variants[variant]} ${paddings[padding]} ${hoverStyles} ${className}`}
        >
            {children}
        </div>
    );
}
