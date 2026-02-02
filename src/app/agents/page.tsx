import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Card, Badge, Button } from '@/components/ui';

const agents = [
    {
        id: 'agent-001',
        name: 'Sarah Mitchell',
        title: 'Senior Real Estate Agent',
        email: 'sarah@luxuryhomes.com',
        phone: '+1 (555) 123-4567',
        bio: 'With over 15 years of experience in luxury real estate, Sarah specializes in waterfront properties and has closed over $500M in sales.',
        listings: 45,
        sold: 280,
        rating: 4.9,
        specialties: ['Luxury Homes', 'Waterfront', 'Malibu'],
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
    },
    {
        id: 'agent-002',
        name: 'Michael Chen',
        title: 'Luxury Property Specialist',
        email: 'michael@luxuryhomes.com',
        phone: '+1 (555) 234-5678',
        bio: 'Michael brings a unique blend of financial expertise and real estate knowledge, helping clients make smart investment decisions.',
        listings: 38,
        sold: 215,
        rating: 4.8,
        specialties: ['Investments', 'Penthouses', 'Downtown'],
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
    },
    {
        id: 'agent-003',
        name: 'Emily Rodriguez',
        title: 'Residential Expert',
        email: 'emily@luxuryhomes.com',
        phone: '+1 (555) 345-6789',
        bio: 'Emily is passionate about helping families find their perfect home. Her attention to detail and client-first approach has earned her top ratings.',
        listings: 52,
        sold: 320,
        rating: 4.9,
        specialties: ['Family Homes', 'First-Time Buyers', 'Suburbs'],
        avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
    },
    {
        id: 'agent-004',
        name: 'David Thompson',
        title: 'Commercial & Residential Agent',
        email: 'david@luxuryhomes.com',
        phone: '+1 (555) 456-7890',
        bio: 'David has extensive experience in both commercial and residential properties, making him the go-to agent for investors and homeowners alike.',
        listings: 41,
        sold: 195,
        rating: 4.7,
        specialties: ['Commercial', 'Mixed-Use', 'Investments'],
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
    },
];

export default function AgentsPage() {
    return (
        <div className="pt-24 pb-16 min-h-screen bg-slate-50 dark:bg-slate-950">
            {/* Hero */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 py-16 mb-12">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl sm:text-5xl font-bold text-white font-serif mb-4">
                        Our Expert Agents
                    </h1>
                    <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                        Work with the best in the business. Our agents are dedicated to making your real estate journey seamless.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Stats */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
                    {[
                        { value: '25+', label: 'Expert Agents' },
                        { value: '1,000+', label: 'Properties Sold' },
                        { value: '$2B+', label: 'Total Sales' },
                        { value: '4.9★', label: 'Average Rating' },
                    ].map((stat) => (
                        <Card key={stat.label} variant="default" padding="md" className="text-center">
                            <p className="text-2xl lg:text-3xl font-bold text-amber-600">{stat.value}</p>
                            <p className="text-slate-600 dark:text-slate-400">{stat.label}</p>
                        </Card>
                    ))}
                </div>

                {/* Agents Grid */}
                <div className="grid md:grid-cols-2 gap-8">
                    {agents.map((agent) => (
                        <Card key={agent.id} variant="default" padding="lg" className="group">
                            <div className="flex flex-col sm:flex-row gap-6">
                                {/* Avatar */}
                                <div className="flex-shrink-0">
                                    <div className="relative w-24 h-24 rounded-2xl overflow-hidden shadow-lg border-2 border-amber-100 dark:border-amber-900/30">
                                        <Image
                                            src={agent.avatar}
                                            alt={agent.name}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                </div>
                                {/* Info */}
                                <div className="flex-1">
                                    <div className="flex items-start justify-between gap-4 mb-2">
                                        <div>
                                            <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-amber-600 transition-colors">
                                                {agent.name}
                                            </h3>
                                            <p className="text-slate-500">{agent.title}</p>
                                        </div>
                                        <div className="flex items-center gap-1 text-amber-500">
                                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                            </svg>
                                            <span className="font-semibold">{agent.rating}</span>
                                        </div>
                                    </div>

                                    <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">
                                        {agent.bio}
                                    </p>

                                    {/* Stats */}
                                    <div className="flex gap-4 mb-4 text-sm">
                                        <span className="text-slate-600 dark:text-slate-400">
                                            <strong className="text-slate-900 dark:text-white">{agent.listings}</strong> Active Listings
                                        </span>
                                        <span className="text-slate-600 dark:text-slate-400">
                                            <strong className="text-slate-900 dark:text-white">{agent.sold}</strong> Properties Sold
                                        </span>
                                    </div>

                                    {/* Specialties */}
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {agent.specialties.map((spec) => (
                                            <Badge key={spec} variant="default" size="sm">{spec}</Badge>
                                        ))}
                                    </div>

                                    {/* Contact */}
                                    <div className="flex flex-wrap gap-3">
                                        <Link href={`/contact?agent=${agent.id}`}>
                                            <Button variant="primary" size="sm" className="!bg-gradient-to-r !from-amber-500 !to-amber-600">
                                                Contact Agent
                                            </Button>
                                        </Link>
                                        <a href={`mailto:${agent.email}`}>
                                            <Button variant="secondary" size="sm">
                                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                                </svg>
                                                Email
                                            </Button>
                                        </a>
                                        <a href={`tel:${agent.phone}`}>
                                            <Button variant="secondary" size="sm">
                                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                                </svg>
                                                Call
                                            </Button>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>

                {/* CTA */}
                <div className="mt-16 text-center">
                    <Card variant="glass" padding="lg" className="bg-gradient-to-br from-amber-500 to-amber-600 border-0 max-w-2xl mx-auto">
                        <h2 className="text-2xl font-bold text-white mb-2">Join Our Team</h2>
                        <p className="text-amber-100 mb-6">
                            Are you a passionate real estate professional? We&apos;re always looking for talented agents to join our team.
                        </p>
                        <Link href="/careers">
                            <Button variant="secondary" className="bg-white text-amber-600 border-0 hover:bg-amber-50">
                                View Career Opportunities
                            </Button>
                        </Link>
                    </Card>
                </div>
            </div>
        </div>
    );
}
