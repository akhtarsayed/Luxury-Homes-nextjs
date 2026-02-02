'use client';

import React, { useState } from 'react';
import { Card, Button, Input } from '@/components/ui';

export default function ValuationPage() {
    const [step, setStep] = useState<'form' | 'processing' | 'result'>('form');
    const [formData, setFormData] = useState({
        address: '',
        city: '',
        state: '',
        zipCode: '',
        propertyType: '',
        bedrooms: '',
        bathrooms: '',
        area: '',
        yearBuilt: '',
        condition: '',
        name: '',
        email: '',
        phone: '',
    });
    const [estimate, setEstimate] = useState({ low: 0, mid: 0, high: 0 });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStep('processing');

        // Simulate API call
        setTimeout(() => {
            // Generate mock estimate based on inputs
            const basePrice = parseInt(formData.area) * 350 || 500000;
            const bedroomBonus = parseInt(formData.bedrooms) * 50000 || 0;
            const conditionMultiplier = formData.condition === 'excellent' ? 1.2 : formData.condition === 'good' ? 1.1 : 1;
            const midEstimate = Math.round((basePrice + bedroomBonus) * conditionMultiplier);

            setEstimate({
                low: Math.round(midEstimate * 0.9),
                mid: midEstimate,
                high: Math.round(midEstimate * 1.1),
            });
            setStep('result');
        }, 2500);
    };

    if (step === 'processing') {
        return (
            <div className="pt-24 pb-16 min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center">
                <Card variant="default" padding="lg" className="max-w-md text-center">
                    <div className="animate-pulse">
                        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center mx-auto mb-6">
                            <svg className="w-10 h-10 text-white animate-spin" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                            </svg>
                        </div>
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Analyzing Your Property...</h2>
                        <p className="text-slate-600 dark:text-slate-400">
                            Our AI is comparing your property with recent sales in your area.
                        </p>
                    </div>
                </Card>
            </div>
        );
    }

    if (step === 'result') {
        return (
            <div className="pt-24 pb-16 min-h-screen bg-slate-50 dark:bg-slate-950">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
                    <Card variant="default" padding="lg">
                        <div className="text-center mb-8">
                            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Your Home Value Estimate</h2>
                            <p className="text-slate-600 dark:text-slate-400">{formData.address}, {formData.city}, {formData.state}</p>
                        </div>

                        {/* Estimate Range */}
                        <div className="grid grid-cols-3 gap-4 mb-8">
                            <div className="text-center p-4 bg-slate-50 dark:bg-slate-800 rounded-xl">
                                <p className="text-sm text-slate-500 mb-1">Low Estimate</p>
                                <p className="text-xl font-bold text-slate-700 dark:text-slate-300">${estimate.low.toLocaleString()}</p>
                            </div>
                            <div className="text-center p-4 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl">
                                <p className="text-sm text-amber-100 mb-1">Estimated Value</p>
                                <p className="text-2xl font-bold text-white">${estimate.mid.toLocaleString()}</p>
                            </div>
                            <div className="text-center p-4 bg-slate-50 dark:bg-slate-800 rounded-xl">
                                <p className="text-sm text-slate-500 mb-1">High Estimate</p>
                                <p className="text-xl font-bold text-slate-700 dark:text-slate-300">${estimate.high.toLocaleString()}</p>
                            </div>
                        </div>

                        {/* Property Summary */}
                        <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl mb-6">
                            <h3 className="font-semibold text-slate-900 dark:text-white mb-3">Property Summary</h3>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                                <div><span className="text-slate-500">Type:</span> <span className="text-slate-900 dark:text-white capitalize">{formData.propertyType}</span></div>
                                <div><span className="text-slate-500">Bedrooms:</span> <span className="text-slate-900 dark:text-white">{formData.bedrooms}</span></div>
                                <div><span className="text-slate-500">Bathrooms:</span> <span className="text-slate-900 dark:text-white">{formData.bathrooms}</span></div>
                                <div><span className="text-slate-500">Sq Ft:</span> <span className="text-slate-900 dark:text-white">{formData.area}</span></div>
                            </div>
                        </div>

                        <div className="p-4 bg-amber-50 dark:bg-amber-900/20 rounded-xl mb-6">
                            <p className="text-sm text-amber-800 dark:text-amber-300">
                                <strong>Note:</strong> This is an automated estimate based on comparable sales. For a precise valuation, schedule a free consultation with one of our agents.
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button
                                variant="primary"
                                className="flex-1 !bg-gradient-to-r !from-amber-500 !to-amber-600"
                                onClick={() => window.location.href = '/sell'}
                            >
                                List My Home
                            </Button>
                            <Button
                                variant="secondary"
                                className="flex-1"
                                onClick={() => window.location.href = '/contact'}
                            >
                                Talk to an Agent
                            </Button>
                        </div>
                    </Card>
                </div>
            </div>
        );
    }

    return (
        <div className="pt-24 pb-16 min-h-screen bg-slate-50 dark:bg-slate-950">
            {/* Hero */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 py-16 mb-12">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl sm:text-5xl font-bold text-white font-serif mb-4">
                        Free Home Valuation
                    </h1>
                    <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                        Get an instant estimate of your property&apos;s market value based on recent sales in your area.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl">
                <Card variant="default" padding="lg">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Property Information</h2>

                        <Input
                            label="Street Address"
                            placeholder="123 Main Street"
                            value={formData.address}
                            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                            required
                        />

                        <div className="grid sm:grid-cols-3 gap-4">
                            <Input
                                label="City"
                                placeholder="Los Angeles"
                                value={formData.city}
                                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                                required
                            />
                            <Input
                                label="State"
                                placeholder="CA"
                                value={formData.state}
                                onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                                required
                            />
                            <Input
                                label="ZIP Code"
                                placeholder="90210"
                                value={formData.zipCode}
                                onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                                required
                            />
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Property Type</label>
                                <select
                                    value={formData.propertyType}
                                    onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                                    className="w-full px-4 py-3 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-xl"
                                    required
                                >
                                    <option value="">Select type</option>
                                    <option value="house">House</option>
                                    <option value="condo">Condo</option>
                                    <option value="townhouse">Townhouse</option>
                                    <option value="apartment">Apartment</option>
                                </select>
                            </div>
                            <Input
                                label="Square Footage"
                                type="number"
                                placeholder="2000"
                                value={formData.area}
                                onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                                required
                            />
                        </div>

                        <div className="grid sm:grid-cols-3 gap-4">
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Bedrooms</label>
                                <select
                                    value={formData.bedrooms}
                                    onChange={(e) => setFormData({ ...formData, bedrooms: e.target.value })}
                                    className="w-full px-4 py-3 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-xl"
                                    required
                                >
                                    <option value="">Select</option>
                                    {[1, 2, 3, 4, 5, '6+'].map(n => <option key={n} value={n}>{n}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Bathrooms</label>
                                <select
                                    value={formData.bathrooms}
                                    onChange={(e) => setFormData({ ...formData, bathrooms: e.target.value })}
                                    className="w-full px-4 py-3 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-xl"
                                    required
                                >
                                    <option value="">Select</option>
                                    {[1, 2, 3, 4, '5+'].map(n => <option key={n} value={n}>{n}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Condition</label>
                                <select
                                    value={formData.condition}
                                    onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
                                    className="w-full px-4 py-3 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-xl"
                                    required
                                >
                                    <option value="">Select</option>
                                    <option value="excellent">Excellent</option>
                                    <option value="good">Good</option>
                                    <option value="fair">Fair</option>
                                    <option value="needs-work">Needs Work</option>
                                </select>
                            </div>
                        </div>

                        <hr className="border-slate-200 dark:border-slate-700" />

                        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Your Contact Info</h2>

                        <Input
                            label="Full Name"
                            placeholder="John Doe"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                        />

                        <div className="grid sm:grid-cols-2 gap-4">
                            <Input
                                label="Email"
                                type="email"
                                placeholder="john@example.com"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                required
                            />
                            <Input
                                label="Phone"
                                type="tel"
                                placeholder="+1 (555) 000-0000"
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            />
                        </div>

                        <Button type="submit" variant="primary" size="lg" className="w-full !bg-gradient-to-r !from-amber-500 !to-amber-600">
                            Get My Free Estimate
                        </Button>

                        <p className="text-xs text-center text-slate-500">
                            By submitting, you agree to receive communications about your property valuation.
                        </p>
                    </form>
                </Card>
            </div>
        </div>
    );
}
