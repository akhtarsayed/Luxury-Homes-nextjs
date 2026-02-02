'use client';

import React from 'react';

interface BadgeProps {
    variant?: 'default' | 'success' | 'warning' | 'error' | 'info';
    size?: 'sm' | 'md';
    children: React.ReactNode;
    className?: string;
}

export default function Badge({
    variant = 'default',
    size = 'md',
    children,
    className = '',
}: BadgeProps) {
    const baseStyles = `
    inline-flex items-center
    font-semibold rounded-full
    uppercase tracking-wide
  `;

    const variants = {
        default: 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-200',
        success: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
        warning: 'bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
        error: 'bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-400',
        info: 'bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    };

    const sizes = {
        sm: 'px-2 py-0.5 text-xs',
        md: 'px-3 py-1 text-xs',
    };

    return (
        <span className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}>
            {children}
        </span>
    );
}
