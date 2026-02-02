'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/Button';

export default function HeroSection() {
    const router = useRouter();
    const [searchType, setSearchType] = useState<'buy' | 'rent'>('buy');
    const [location, setLocation] = useState('');
    const [propertyType, setPropertyType] = useState('');
    const [priceRange, setPriceRange] = useState('');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        const params = new URLSearchParams();
        params.set('type', searchType === 'buy' ? 'sale' : 'rent');
        if (location) params.set('city', location);
        if (propertyType) params.set('propertyType', propertyType);
        if (priceRange) params.set('price', priceRange);
        router.push(`/properties?${params.toString()}`);
    };

    return (
        <section className="relative min-h-screen pt-20 flex items-center">
            {/* Background Image */}
            <div className="absolute inset-0 -z-10">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage: `linear-gradient(to bottom, rgba(10, 15, 26, 0.7), rgba(10, 15, 26, 0.9)), 
              url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80')`,
                    }}
                />
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="max-w-4xl mx-auto text-center">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/20 text-amber-400 rounded-full text-sm font-medium mb-6">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        #1 Rated Luxury Real Estate Agency
                    </div>

                    {/* Headline */}
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 font-serif">
                        Find Your{' '}
                        <span className="text-amber-500">Dream Home</span>
                    </h1>

                    {/* Subheadline */}
                    <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
                        Discover exceptional properties in prime locations. Luxury homes,
                        penthouses, and estates curated for discerning buyers.
                    </p>

                    {/* Search Box */}
                    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl p-6 max-w-3xl mx-auto">
                        {/* Toggle */}
                        <div className="flex gap-2 mb-6">
                            <button
                                type="button"
                                onClick={() => setSearchType('buy')}
                                className={`px-6 py-2 rounded-lg font-medium transition-all ${searchType === 'buy'
                                        ? 'bg-amber-500 text-white'
                                        : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                                    }`}
                            >
                                Buy
                            </button>
                            <button
                                type="button"
                                onClick={() => setSearchType('rent')}
                                className={`px-6 py-2 rounded-lg font-medium transition-all ${searchType === 'rent'
                                        ? 'bg-amber-500 text-white'
                                        : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                                    }`}
                            >
                                Rent
                            </button>
                        </div>

                        {/* Search Form */}
                        <form onSubmit={handleSearch} className="grid sm:grid-cols-4 gap-4">
                            <div className="sm:col-span-2">
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                    Location
                                </label>
                                <input
                                    type="text"
                                    placeholder="City, neighborhood, or ZIP"
                                    value={location}
                                    onChange={(e) => setLocation(e.target.value)}
                                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                    Property Type
                                </label>
                                <select
                                    value={propertyType}
                                    onChange={(e) => setPropertyType(e.target.value)}
                                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white focus:ring-2 focus:ring-amber-500"
                                >
                                    <option value="">All Types</option>
                                    <option value="house">House</option>
                                    <option value="apartment">Apartment</option>
                                    <option value="villa">Villa</option>
                                    <option value="penthouse">Penthouse</option>
                                    <option value="condo">Condo</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                    Price Range
                                </label>
                                <select
                                    value={priceRange}
                                    onChange={(e) => setPriceRange(e.target.value)}
                                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-900 dark:text-white focus:ring-2 focus:ring-amber-500"
                                >
                                    <option value="">Any Price</option>
                                    {searchType === 'buy' ? (
                                        <>
                                            <option value="0-500000">Under $500K</option>
                                            <option value="500000-1000000">$500K - $1M</option>
                                            <option value="1000000-2000000">$1M - $2M</option>
                                            <option value="2000000-5000000">$2M - $5M</option>
                                            <option value="5000000+">$5M+</option>
                                        </>
                                    ) : (
                                        <>
                                            <option value="0-2000">Under $2K/mo</option>
                                            <option value="2000-4000">$2K - $4K/mo</option>
                                            <option value="4000-6000">$4K - $6K/mo</option>
                                            <option value="6000+">$6K+/mo</option>
                                        </>
                                    )}
                                </select>
                            </div>
                            <div className="sm:col-span-4">
                                <Button
                                    type="submit"
                                    variant="primary"
                                    size="lg"
                                    className="w-full !bg-gradient-to-r !from-amber-500 !to-amber-600 hover:!from-amber-400 hover:!to-amber-500"
                                >
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                    Search Properties
                                </Button>
                            </div>
                        </form>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto mt-12">
                        <div className="text-center">
                            <p className="text-3xl font-bold text-amber-500">500+</p>
                            <p className="text-slate-400 text-sm">Properties Listed</p>
                        </div>
                        <div className="text-center">
                            <p className="text-3xl font-bold text-amber-500">$2B+</p>
                            <p className="text-slate-400 text-sm">Sales Volume</p>
                        </div>
                        <div className="text-center">
                            <p className="text-3xl font-bold text-amber-500">98%</p>
                            <p className="text-slate-400 text-sm">Client Satisfaction</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
                <div className="w-6 h-10 rounded-full border-2 border-slate-400 flex items-start justify-center p-1">
                    <div className="w-1.5 h-2.5 bg-amber-500 rounded-full animate-pulse" />
                </div>
            </div>
        </section>
    );
}
