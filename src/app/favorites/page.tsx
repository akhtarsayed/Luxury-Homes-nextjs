'use client';

import React from 'react';
import Link from 'next/link';
import { Card, Badge, Button } from '@/components/ui';
import { properties, formatPrice, Property } from '@/lib/properties';
import { useFavorites } from '@/context/FavoritesContext';

function PropertyCard({ property }: { property: Property }) {
    const { toggleFavorite } = useFavorites();

    return (
        <div className="group relative">
            <Link href={`/properties/${property.id}`}>
                <Card variant="default" padding="none" className="overflow-hidden h-full border-slate-200 dark:border-slate-800 transition-all duration-300 hover:shadow-2xl">
                    <div className="relative h-48 bg-slate-200 dark:bg-slate-800 overflow-hidden">
                        <div className="absolute inset-0 flex items-center justify-center">
                            <svg className="w-12 h-12 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                            </svg>
                        </div>
                        <div className="absolute top-3 left-3 flex gap-2 z-10">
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
                        <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-1 font-serif">
                            {property.title}
                        </h3>
                        <p className="text-slate-500 text-sm">{property.city}, {property.state}</p>
                    </div>
                </Card>
            </Link>
            <button
                onClick={() => toggleFavorite(property.id)}
                className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-amber-500 text-white flex items-center justify-center shadow-lg"
            >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
        </div>
    );
}

export default function FavoritesPage() {
    const { favorites } = useFavorites();
    const favoriteProperties = properties.filter(p => favorites.includes(p.id));

    return (
        <div className="pt-24 pb-16 min-h-screen bg-slate-50 dark:bg-slate-950">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-8">
                    <nav className="text-sm mb-4">
                        <ol className="flex items-center gap-2">
                            <li><Link href="/" className="text-slate-500 hover:text-amber-600">Home</Link></li>
                            <li className="text-slate-400">/</li>
                            <li className="text-slate-900 dark:text-white font-medium">Saved Properties</li>
                        </ol>
                    </nav>
                    <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white font-serif">
                        Saved Properties
                    </h1>
                    <p className="text-slate-600 dark:text-slate-400 mt-2">
                        You have saved {favoriteProperties.length} properties.
                    </p>
                </div>

                {favoriteProperties.length > 0 ? (
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {favoriteProperties.map((property) => (
                            <PropertyCard key={property.id} property={property} />
                        ))}
                    </div>
                ) : (
                    <Card variant="default" padding="lg" className="text-center py-16">
                        <div className="w-20 h-20 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto mb-6">
                            <svg className="w-10 h-10 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">No saved properties yet</h2>
                        <p className="text-slate-600 dark:text-slate-400 mb-8 max-w-sm mx-auto">
                            Start exploring our properties and click the heart icon to save your favorites here.
                        </p>
                        <Link href="/properties">
                            <Button variant="primary" className="!bg-gradient-to-r !from-amber-500 !to-amber-600">
                                Browse Properties
                            </Button>
                        </Link>
                    </Card>
                )}
            </div>
        </div>
    );
}
