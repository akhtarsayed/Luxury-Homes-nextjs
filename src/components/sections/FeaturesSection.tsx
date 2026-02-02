'use client';

import React from 'react';

const features = [
    {
        title: 'Lightning Fast Performance',
        description: 'Experience sub-second page loads with our optimized infrastructure and edge deployment.',
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
        ),
        stats: { value: '< 1.5s', label: 'Load Time' },
    },
    {
        title: 'Bank-Grade Security',
        description: 'Your data is protected with enterprise-level encryption and security protocols.',
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
        ),
        stats: { value: 'SOC 2', label: 'Certified' },
    },
    {
        title: 'Universal Accessibility',
        description: 'Built for everyone, including users with disabilities. WCAG 2.1 AA compliant.',
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
        ),
        stats: { value: '100%', label: 'Accessible' },
    },
    {
        title: 'Works Offline',
        description: 'Continue working even without internet. Your data syncs when you reconnect.',
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636a9 9 0 010 12.728m0 0l-2.829-2.829m2.829 2.829L21 21M15.536 8.464a5 5 0 010 7.072m0 0l-2.829-2.829m-4.243 2.829a4.978 4.978 0 01-1.414-2.83m-1.414 5.658a9 9 0 01-2.167-9.238m7.824 2.167a1 1 0 111.414 1.414m-1.414-1.414L3 3m8.293 8.293l1.414 1.414" />
            </svg>
        ),
        stats: { value: 'PWA', label: 'Enabled' },
    },
    {
        title: 'Multi-Language Support',
        description: 'Access services in your preferred language. Available in 8+ languages.',
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
            </svg>
        ),
        stats: { value: '8+', label: 'Languages' },
    },
    {
        title: 'Real-Time Updates',
        description: 'Get instant notifications on your application status and important deadlines.',
        icon: (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
        ),
        stats: { value: 'Live', label: 'Updates' },
    },
];

export default function FeaturesSection() {
    return (
        <section
            className="py-20 lg:py-28 bg-gradient-to-b from-slate-50 to-white dark:from-slate-800 dark:to-slate-900"
            aria-labelledby="features-heading"
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 mb-4">
                        Why Choose Us
                    </span>
                    <h2
                        id="features-heading"
                        className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-4"
                    >
                        Built for the{' '}
                        <span className="bg-gradient-to-r from-teal-600 to-blue-500 bg-clip-text text-transparent">
                            modern citizen
                        </span>
                    </h2>
                    <p className="text-lg text-slate-600 dark:text-slate-400">
                        Our platform is designed with you in mind. Fast, secure, and accessible
                        to everyone, regardless of ability or device.
                    </p>
                </div>

                {/* Features Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={feature.title}
                            className="group relative p-6 lg:p-8 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-teal-300 dark:hover:border-teal-700 transition-all duration-300 hover:shadow-xl hover:shadow-teal-500/10"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            {/* Icon */}
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-blue-500 flex items-center justify-center text-white mb-5 group-hover:scale-110 transition-transform duration-300">
                                {feature.icon}
                            </div>

                            {/* Content */}
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                                {feature.title}
                            </h3>
                            <p className="text-slate-600 dark:text-slate-400 mb-4">
                                {feature.description}
                            </p>

                            {/* Stats */}
                            <div className="flex items-center gap-2 pt-4 border-t border-slate-100 dark:border-slate-700">
                                <span className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-blue-500 bg-clip-text text-transparent">
                                    {feature.stats.value}
                                </span>
                                <span className="text-sm text-slate-500 dark:text-slate-400">
                                    {feature.stats.label}
                                </span>
                            </div>

                            {/* Hover Gradient */}
                            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-teal-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                        </div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <div className="mt-16 text-center">
                    <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-6 bg-gradient-to-r from-blue-600 to-teal-600 rounded-2xl">
                        <div className="text-white text-center sm:text-left">
                            <p className="font-bold text-lg">Ready to experience the difference?</p>
                            <p className="text-blue-100 text-sm">Join millions of citizens using our portal.</p>
                        </div>
                        <button className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-xl hover:bg-blue-50 transition-colors whitespace-nowrap">
                            Get Started Now
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
