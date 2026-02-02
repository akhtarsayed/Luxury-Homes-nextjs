'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui';

const testimonials = [
    {
        id: 1,
        content: "The team at Luxury Homes made buying our dream home an absolute pleasure. Their market knowledge and negotiation skills got us the best deal possible. Couldn't be happier!",
        author: 'Jennifer & Mark Thompson',
        role: 'Homeowners in Malibu',
        rating: 5,
        avatar: 'JM',
        property: 'Ocean View Villa',
    },
    {
        id: 2,
        content: "Sold my property 15% above asking price in just 2 weeks. The marketing strategy and professional photography really made a difference. Highly recommend!",
        author: 'Robert Chen',
        role: 'Property Investor',
        rating: 5,
        avatar: 'RC',
        property: 'Downtown Penthouse',
    },
    {
        id: 3,
        content: "As first-time buyers, we were nervous about the process. Sarah walked us through everything patiently and found us the perfect starter home within our budget.",
        author: 'Amanda & David Wilson',
        role: 'First-Time Buyers',
        rating: 5,
        avatar: 'AW',
        property: 'Modern Townhouse',
    },
];

const stats = [
    { value: '15+', label: 'Years Experience' },
    { value: '2,500+', label: 'Properties Sold' },
    { value: '$2B+', label: 'Sales Volume' },
    { value: '98%', label: 'Client Satisfaction' },
];

export default function TestimonialsSection() {
    const [active, setActive] = useState(0);

    return (
        <section className="py-20 lg:py-28 bg-slate-900">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Stats */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
                    {stats.map((stat) => (
                        <div key={stat.label} className="text-center p-6 rounded-2xl bg-white/5 border border-white/10">
                            <p className="text-3xl lg:text-4xl font-bold text-amber-500 mb-2">{stat.value}</p>
                            <p className="text-white font-medium">{stat.label}</p>
                        </div>
                    ))}
                </div>

                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <span className="inline-flex px-4 py-1.5 rounded-full text-sm font-medium bg-amber-500/20 text-amber-400 mb-4">
                        Testimonials
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-bold text-white font-serif mb-4">
                        What Our Clients Say
                    </h2>
                    <p className="text-lg text-slate-400">
                        Real stories from satisfied homeowners and investors who trusted us with their real estate journey.
                    </p>
                </div>

                {/* Testimonial */}
                <div className="max-w-4xl mx-auto">
                    <Card variant="glass" padding="lg" hover={false} className="bg-white/5 border-white/10 mb-8">
                        {/* Quote */}
                        <svg className="w-12 h-12 text-amber-500/30 mb-6" fill="currentColor" viewBox="0 0 32 32">
                            <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
                        </svg>

                        <p className="text-xl lg:text-2xl text-white mb-8 leading-relaxed">
                            {testimonials[active].content}
                        </p>

                        <div className="flex items-center justify-between flex-wrap gap-4">
                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-white font-bold text-lg">
                                    {testimonials[active].avatar}
                                </div>
                                <div>
                                    <p className="font-semibold text-white">{testimonials[active].author}</p>
                                    <p className="text-sm text-slate-400">{testimonials[active].role}</p>
                                </div>
                            </div>
                            <div className="flex gap-1">
                                {[...Array(5)].map((_, i) => (
                                    <svg key={i} className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                ))}
                            </div>
                        </div>
                    </Card>

                    {/* Navigation */}
                    <div className="flex justify-center gap-3">
                        {testimonials.map((t, i) => (
                            <button
                                key={t.id}
                                onClick={() => setActive(i)}
                                className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${i === active ? 'bg-gradient-to-br from-amber-500 to-amber-700 text-white scale-110' : 'bg-white/10 text-slate-400 hover:bg-white/20'
                                    }`}
                            >
                                {t.avatar}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
