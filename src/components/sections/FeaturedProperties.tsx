'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Card, Badge } from '@/components/ui';
import { getFeaturedProperties, formatPrice, Property } from '@/lib/properties';
import { useFavorites } from '@/context/FavoritesContext';

// Property Card Component
function PropertyCard({ property }: { property: Property }) {
    const { isFavorite, toggleFavorite } = useFavorites();
    const favorite = isFavorite(property.id);

    return (
        <div className="group relative">
            <Link href={`/properties/${property.id}`}>
                <Card variant="default" padding="none" className="overflow-hidden h-full border-slate-200 dark:border-slate-800 transition-all duration-300 hover:shadow-2xl">
                    {/* Image */}
                    <div className="relative h-64 bg-slate-200 dark:bg-slate-800 overflow-hidden">
                        <Image
                            src={property.images[0]}
                            alt={property.title}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />

                        {/* Badges */}
                        <div className="absolute top-4 left-4 flex gap-2 z-10">
                            {property.isFeatured && (
                                <Badge variant="warning" size="sm">Featured</Badge>
                            )}
                            <Badge variant={property.priceType === 'sale' ? 'info' : 'success'} size="sm">
                                For {property.priceType === 'sale' ? 'Sale' : 'Rent'}
                            </Badge>
                        </div>

                        {/* Price */}
                        <div className="absolute bottom-4 left-4 z-10">
                            <p className="text-2xl font-bold text-white drop-shadow-xl font-serif">
                                {formatPrice(property.price, property.priceType)}
                            </p>
                        </div>

                        {/* Overlay on hover */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
                    </div>

                    {/* Content */}
                    <div className="p-6">
                        <h3 className="font-bold text-xl text-slate-900 dark:text-white mb-2 group-hover:text-amber-600 transition-colors line-clamp-1 font-serif">
                            {property.title}
                        </h3>

                        <p className="text-slate-500 dark:text-slate-400 text-sm mb-6 flex items-center gap-1.5">
                            <svg className="w-4 h-4 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            {property.city}, {property.state}
                        </p>

                        {/* Features */}
                        <div className="grid grid-cols-3 gap-2 py-4 border-t border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-400 text-sm">
                            <div className="flex flex-col items-center gap-1">
                                <span className="font-bold text-slate-900 dark:text-white">{property.bedrooms}</span>
                                <span className="text-[10px] uppercase tracking-wider font-semibold">Beds</span>
                            </div>
                            <div className="flex flex-col items-center gap-1 border-x border-slate-100 dark:border-slate-800">
                                <span className="font-bold text-slate-900 dark:text-white">{property.bathrooms}</span>
                                <span className="text-[10px] uppercase tracking-wider font-semibold">Baths</span>
                            </div>
                            <div className="flex flex-col items-center gap-1">
                                <span className="font-bold text-slate-900 dark:text-white">{property.area}</span>
                                <span className="text-[10px] uppercase tracking-wider font-semibold">Sq Ft</span>
                            </div>
                        </div>
                    </div>
                </Card>
            </Link>

            {/* Favorite Button */}
            <button
                onClick={(e) => {
                    e.preventDefault();
                    toggleFavorite(property.id);
                }}
                className={`absolute top-4 right-4 z-20 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${favorite
                    ? 'bg-amber-500 text-white shadow-lg scale-110'
                    : 'bg-white/20 backdrop-blur-md text-white hover:bg-white hover:text-amber-500'
                    }`}
                aria-label={favorite ? "Remove from favorites" : "Add to favorites"}
            >
                <svg className="w-5 h-5" fill={favorite ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
            </button>
        </div>
    );
}

export default function FeaturedProperties() {
    const featuredProperties = getFeaturedProperties();

    return (
        <section className="py-20 lg:py-28 bg-white dark:bg-slate-900">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
                    <div>
                        <span className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 mb-4">
                            Featured Listings
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white font-serif">
                            Exceptional Properties
                        </h2>
                    </div>
                    <Link
                        href="/properties"
                        className="inline-flex items-center gap-2 text-amber-600 dark:text-amber-500 font-semibold hover:text-amber-700 transition-colors"
                    >
                        View All Properties
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </Link>
                </div>

                {/* Properties Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {featuredProperties.map((property) => (
                        <PropertyCard key={property.id} property={property} />
                    ))}
                </div>
            </div>
        </section>
    );
}
