'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import { Card, Badge, Button, Input } from '@/components/ui';
import { properties, formatPrice } from '@/lib/properties';

export default function PropertyDetailPage() {
    const params = useParams();
    const property = properties.find(p => p.id === params.id);
    const [showContactForm, setShowContactForm] = useState(false);
    const [formSubmitted, setFormSubmitted] = useState(false);

    if (!property) {
        return (
            <div className="pt-24 pb-16 min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold mb-4">Property Not Found</h1>
                    <Link href="/properties" className="text-amber-600 hover:text-amber-700">
                        Browse all properties
                    </Link>
                </div>
            </div>
        );
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setFormSubmitted(true);
    };

    return (
        <div className="pt-24 pb-16 min-h-screen bg-slate-50 dark:bg-slate-950">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Breadcrumb */}
                <nav className="text-sm mb-6">
                    <ol className="flex items-center gap-2">
                        <li><Link href="/" className="text-slate-500 hover:text-amber-600">Home</Link></li>
                        <li className="text-slate-400">/</li>
                        <li><Link href="/properties" className="text-slate-500 hover:text-amber-600">Properties</Link></li>
                        <li className="text-slate-400">/</li>
                        <li className="text-slate-900 dark:text-white font-medium truncate max-w-xs">{property.title}</li>
                    </ol>
                </nav>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Image Gallery */}
                        <Card variant="default" padding="none" className="overflow-hidden">
                            <div className="relative h-[400px] sm:h-[500px] bg-slate-200 dark:bg-slate-800">
                                <Image
                                    src={property.images[0]}
                                    alt={property.title}
                                    fill
                                    className="object-cover"
                                    priority
                                />
                                <div className="absolute top-4 left-4 flex gap-2">
                                    {property.isFeatured && <Badge variant="warning">Featured</Badge>}
                                    <Badge variant={property.priceType === 'sale' ? 'info' : 'success'}>
                                        For {property.priceType === 'sale' ? 'Sale' : 'Rent'}
                                    </Badge>
                                </div>
                            </div>
                        </Card>

                        {/* Details */}
                        <Card variant="default" padding="lg">
                            <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                                <div>
                                    <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white font-serif mb-2">
                                        {property.title}
                                    </h1>
                                    <p className="text-slate-600 dark:text-slate-400 flex items-center gap-2">
                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        </svg>
                                        {property.address}, {property.city}, {property.state} {property.zipCode}
                                    </p>
                                </div>
                                <div className="text-right">
                                    <p className="text-3xl font-bold text-amber-600">
                                        {formatPrice(property.price, property.priceType)}
                                    </p>
                                    {property.priceType === 'rent' && (
                                        <p className="text-slate-500 text-sm">per month</p>
                                    )}
                                </div>
                            </div>

                            {/* Quick Stats */}
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                                {[
                                    { label: 'Bedrooms', value: property.bedrooms, icon: '🛏️' },
                                    { label: 'Bathrooms', value: property.bathrooms, icon: '🚿' },
                                    { label: 'Sq Ft', value: property.area.toLocaleString(), icon: '📐' },
                                    { label: 'Year Built', value: property.yearBuilt, icon: '🏗️' },
                                ].map((stat) => (
                                    <div key={stat.label} className="text-center p-4 bg-slate-50 dark:bg-slate-800 rounded-xl">
                                        <span className="text-2xl mb-2 block">{stat.icon}</span>
                                        <p className="text-lg font-bold text-slate-900 dark:text-white">{stat.value}</p>
                                        <p className="text-sm text-slate-500">{stat.label}</p>
                                    </div>
                                ))}
                            </div>

                            {/* Description */}
                            <div className="mb-8">
                                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Description</h2>
                                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                                    {property.description}
                                </p>
                            </div>

                            {/* Features */}
                            <div>
                                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Features & Amenities</h2>
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                    {property.features.map((feature) => (
                                        <div key={feature} className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                                            <svg className="w-5 h-5 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                            </svg>
                                            {feature}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </Card>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Agent Card */}
                        <Card variant="default" padding="lg">
                            <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-4">Listed By</h3>
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-white font-bold text-xl">
                                    {property.agent.name.split(' ').map(n => n[0]).join('')}
                                </div>
                                <div>
                                    <p className="font-semibold text-slate-900 dark:text-white">{property.agent.name}</p>
                                    <p className="text-sm text-slate-500">{property.agent.title}</p>
                                    <div className="flex items-center gap-1 mt-1">
                                        <svg className="w-4 h-4 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </svg>
                                        <span className="text-sm text-slate-600">{property.agent.rating} ({property.agent.listings} listings)</span>
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-2 text-sm mb-4">
                                <p className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                    {property.agent.email}
                                </p>
                                <p className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                    </svg>
                                    {property.agent.phone}
                                </p>
                            </div>
                            <Button
                                variant="primary"
                                className="w-full !bg-gradient-to-r !from-amber-500 !to-amber-600"
                                onClick={() => setShowContactForm(!showContactForm)}
                            >
                                Contact Agent
                            </Button>
                        </Card>

                        {/* Contact Form */}
                        {showContactForm && (
                            <Card variant="default" padding="lg">
                                <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-4">Send a Message</h3>
                                {formSubmitted ? (
                                    <div className="text-center py-6">
                                        <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-3">
                                            <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                            </svg>
                                        </div>
                                        <p className="font-semibold text-slate-900 dark:text-white">Message Sent!</p>
                                        <p className="text-sm text-slate-500">The agent will contact you soon.</p>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-4">
                                        <Input label="Your Name" placeholder="John Doe" required />
                                        <Input label="Email" type="email" placeholder="john@example.com" required />
                                        <Input label="Phone" type="tel" placeholder="+1 (555) 000-0000" />
                                        <div>
                                            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Message</label>
                                            <textarea
                                                rows={3}
                                                placeholder="I'm interested in this property..."
                                                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl"
                                                defaultValue={`Hi, I'm interested in "${property.title}" at ${property.address}.`}
                                            />
                                        </div>
                                        <Button type="submit" variant="primary" className="w-full !bg-gradient-to-r !from-amber-500 !to-amber-600">
                                            Send Message
                                        </Button>
                                    </form>
                                )}
                            </Card>
                        )}

                        {/* Schedule Tour */}
                        <Card variant="default" padding="lg" className="bg-gradient-to-br from-amber-500 to-amber-600 border-0">
                            <h3 className="font-bold text-lg text-white mb-2">Schedule a Tour</h3>
                            <p className="text-amber-100 text-sm mb-4">See this property in person. Book a viewing today.</p>
                            <Button variant="secondary" className="w-full bg-white text-amber-600 border-0 hover:bg-amber-50">
                                Book Viewing
                            </Button>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
