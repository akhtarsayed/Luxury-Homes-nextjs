'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { Card, Badge, Button, Input } from '@/components/ui';
import { properties, formatPrice, Property } from '@/lib/properties';
import { useFavorites } from '@/context/FavoritesContext';

function PropertyCard({ property }: { property: Property }) {
    const { isFavorite, toggleFavorite } = useFavorites();
    const favorite = isFavorite(property.id);

    return (
        <div className="group relative">
            <Link href={`/properties/${property.id}`}>
                <Card variant="default" padding="none" className="overflow-hidden h-full border-slate-200 dark:border-slate-800 transition-all duration-300 hover:shadow-xl">
                    <div className="relative h-56 bg-slate-200 dark:bg-slate-800">
                        <Image
                            src={property.images[0]}
                            alt={property.title}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute top-3 left-3 flex gap-2 z-10">
                            {property.isFeatured && <Badge variant="warning" size="sm">Featured</Badge>}
                            <Badge variant={property.priceType === 'sale' ? 'info' : 'success'} size="sm">
                                For {property.priceType === 'sale' ? 'Sale' : 'Rent'}
                            </Badge>
                        </div>
                        <div className="absolute bottom-3 left-3 z-10">
                            <p className="text-xl font-bold text-white drop-shadow-lg font-serif">
                                {formatPrice(property.price, property.priceType)}
                            </p>
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    </div>
                    <div className="p-4">
                        <h3 className="font-bold text-slate-900 dark:text-white mb-1 group-hover:text-amber-600 transition-colors line-clamp-1 font-serif text-lg">
                            {property.title}
                        </h3>
                        <p className="text-slate-500 text-sm mb-3 flex items-center gap-1">
                            <svg className="w-4 h-4 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            </svg>
                            {property.city}, {property.state}
                        </p>
                        <div className="flex items-center gap-3 text-xs font-medium text-slate-600 dark:text-slate-400">
                            <span>{property.bedrooms} Bed</span>
                            <span>•</span>
                            <span>{property.bathrooms} Bath</span>
                            <span>•</span>
                            <span>{property.area} sqft</span>
                        </div>
                    </div>
                </Card>
            </Link>
            <button
                onClick={(e) => {
                    e.preventDefault();
                    toggleFavorite(property.id);
                }}
                className={`absolute top-3 right-3 z-20 w-8 h-8 rounded-full flex items-center justify-center transition-all ${favorite
                    ? 'bg-amber-500 text-white shadow-lg'
                    : 'bg-white/20 backdrop-blur-md text-white hover:text-amber-500 hover:bg-white'
                    }`}
            >
                <svg className="w-4 h-4" fill={favorite ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
            </button>
        </div >
    );
}

export default function PropertiesPage() {
    const searchParams = useSearchParams();
    const initialType = searchParams.get('type') as 'sale' | 'rent' | null;

    const [filters, setFilters] = useState({
        type: initialType || 'all',
        propertyType: '',
        city: '',
        minPrice: '',
        maxPrice: '',
        bedrooms: '',
    });

    const filteredProperties = useMemo(() => {
        return properties.filter(p => {
            if (p.status !== 'available') return false;
            if (filters.type !== 'all' && p.priceType !== filters.type) return false;
            if (filters.propertyType && p.type !== filters.propertyType) return false;
            if (filters.city && !p.city.toLowerCase().includes(filters.city.toLowerCase())) return false;
            if (filters.bedrooms && p.bedrooms < parseInt(filters.bedrooms)) return false;
            if (filters.minPrice && p.price < parseInt(filters.minPrice)) return false;
            if (filters.maxPrice && p.price > parseInt(filters.maxPrice)) return false;
            return true;
        });
    }, [filters]);

    return (
        <div className="pt-24 pb-16 min-h-screen bg-slate-50 dark:bg-slate-950">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-8">
                    <nav className="text-sm mb-4">
                        <ol className="flex items-center gap-2">
                            <li><Link href="/" className="text-slate-500 hover:text-amber-600">Home</Link></li>
                            <li className="text-slate-400">/</li>
                            <li className="text-slate-900 dark:text-white font-medium">Properties</li>
                        </ol>
                    </nav>
                    <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white font-serif">
                        {filters.type === 'rent' ? 'Rental Properties' : filters.type === 'sale' ? 'Properties for Sale' : 'All Properties'}
                    </h1>
                </div>

                <div className="grid lg:grid-cols-4 gap-8">
                    {/* Filters Sidebar */}
                    <div className="lg:col-span-1">
                        <Card variant="default" padding="md" className="sticky top-24">
                            <h2 className="font-bold text-lg text-slate-900 dark:text-white mb-4">Filters</h2>

                            {/* Type Toggle */}
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Listing Type</label>
                                <div className="flex gap-2">
                                    {['all', 'sale', 'rent'].map((type) => (
                                        <button
                                            key={type}
                                            onClick={() => setFilters({ ...filters, type })}
                                            className={`flex-1 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${filters.type === type
                                                ? 'bg-amber-500 text-white'
                                                : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                                                }`}
                                        >
                                            {type === 'all' ? 'All' : type === 'sale' ? 'Buy' : 'Rent'}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Property Type */}
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Property Type</label>
                                <select
                                    value={filters.propertyType}
                                    onChange={(e) => setFilters({ ...filters, propertyType: e.target.value })}
                                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg"
                                >
                                    <option value="">All Types</option>
                                    <option value="house">House</option>
                                    <option value="apartment">Apartment</option>
                                    <option value="villa">Villa</option>
                                    <option value="penthouse">Penthouse</option>
                                    <option value="condo">Condo</option>
                                </select>
                            </div>

                            {/* City */}
                            <div className="mb-4">
                                <Input
                                    label="City"
                                    placeholder="Search by city..."
                                    value={filters.city}
                                    onChange={(e) => setFilters({ ...filters, city: e.target.value })}
                                />
                            </div>

                            {/* Bedrooms */}
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Min Bedrooms</label>
                                <select
                                    value={filters.bedrooms}
                                    onChange={(e) => setFilters({ ...filters, bedrooms: e.target.value })}
                                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg"
                                >
                                    <option value="">Any</option>
                                    <option value="1">1+</option>
                                    <option value="2">2+</option>
                                    <option value="3">3+</option>
                                    <option value="4">4+</option>
                                    <option value="5">5+</option>
                                </select>
                            </div>

                            {/* Reset */}
                            <Button
                                variant="secondary"
                                size="sm"
                                className="w-full"
                                onClick={() => setFilters({ type: 'all', propertyType: '', city: '', minPrice: '', maxPrice: '', bedrooms: '' })}
                            >
                                Reset Filters
                            </Button>
                        </Card>
                    </div>

                    {/* Properties Grid */}
                    <div className="lg:col-span-3">
                        <div className="flex items-center justify-between mb-6">
                            <p className="text-slate-600 dark:text-slate-400">
                                <strong className="text-slate-900 dark:text-white">{filteredProperties.length}</strong> properties found
                            </p>
                            <select className="px-3 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm">
                                <option>Sort by: Newest</option>
                                <option>Price: Low to High</option>
                                <option>Price: High to Low</option>
                                <option>Bedrooms</option>
                            </select>
                        </div>

                        {filteredProperties.length > 0 ? (
                            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                                {filteredProperties.map((property) => (
                                    <PropertyCard key={property.id} property={property} />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-16">
                                <svg className="w-16 h-16 text-slate-300 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                                </svg>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">No properties found</h3>
                                <p className="text-slate-600 dark:text-slate-400">Try adjusting your filters</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
