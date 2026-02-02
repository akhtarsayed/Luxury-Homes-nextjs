'use client';

import React, { useState } from 'react';
import { Card, Button, Input, Badge } from '@/components/ui';

const steps = [
    { number: 1, title: 'Property Details', description: 'Tell us about your property' },
    { number: 2, title: 'Your Information', description: 'How can we reach you' },
    { number: 3, title: 'Confirmation', description: 'Review and submit' },
];

export default function SellPage() {
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
        propertyType: '',
        bedrooms: '',
        bathrooms: '',
        area: '',
        address: '',
        city: '',
        state: '',
        zipCode: '',
        condition: '',
        timeline: '',
        name: '',
        email: '',
        phone: '',
        comments: '',
    });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (currentStep < 3) {
            setCurrentStep(currentStep + 1);
        } else {
            setSubmitted(true);
        }
    };

    if (submitted) {
        return (
            <div className="pt-24 pb-16 min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center">
                <Card variant="default" padding="lg" className="max-w-lg text-center">
                    <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                        <svg className="w-10 h-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Listing Request Submitted!</h2>
                    <p className="text-slate-600 dark:text-slate-400 mb-6">
                        Thank you for choosing Luxury Homes Realty. One of our experienced agents will contact you within 24 hours to discuss your property.
                    </p>
                    <div className="p-4 bg-amber-50 dark:bg-amber-900/20 rounded-xl mb-6">
                        <p className="text-sm text-amber-800 dark:text-amber-300">
                            <strong>What&apos;s next?</strong> Our agent will schedule a free home evaluation and discuss your selling goals.
                        </p>
                    </div>
                    <Button variant="primary" className="!bg-gradient-to-r !from-amber-500 !to-amber-600" onClick={() => window.location.href = '/'}>
                        Return Home
                    </Button>
                </Card>
            </div>
        );
    }

    return (
        <div className="pt-24 pb-16 min-h-screen bg-slate-50 dark:bg-slate-950">
            {/* Hero */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 py-16 mb-12">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <Badge variant="warning" className="mb-4">Free Home Valuation</Badge>
                    <h1 className="text-4xl sm:text-5xl font-bold text-white font-serif mb-4">
                        Sell Your Property
                    </h1>
                    <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                        Get the best value for your home with our expert agents and proven marketing strategies.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
                {/* Progress Steps */}
                <div className="flex items-center justify-between mb-8">
                    {steps.map((step, index) => (
                        <React.Fragment key={step.number}>
                            <div className="flex items-center">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${currentStep >= step.number
                                        ? 'bg-amber-500 text-white'
                                        : 'bg-slate-200 dark:bg-slate-700 text-slate-500'
                                    }`}>
                                    {currentStep > step.number ? (
                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                    ) : (
                                        step.number
                                    )}
                                </div>
                                <div className="ml-3 hidden sm:block">
                                    <p className={`font-medium ${currentStep >= step.number ? 'text-slate-900 dark:text-white' : 'text-slate-500'}`}>
                                        {step.title}
                                    </p>
                                </div>
                            </div>
                            {index < steps.length - 1 && (
                                <div className={`flex-1 h-1 mx-4 rounded ${currentStep > step.number ? 'bg-amber-500' : 'bg-slate-200 dark:bg-slate-700'}`} />
                            )}
                        </React.Fragment>
                    ))}
                </div>

                {/* Form */}
                <Card variant="default" padding="lg">
                    <form onSubmit={handleSubmit}>
                        {currentStep === 1 && (
                            <div className="space-y-6">
                                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Property Details</h2>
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
                                            <option value="apartment">Apartment</option>
                                            <option value="condo">Condo</option>
                                            <option value="villa">Villa</option>
                                            <option value="townhouse">Townhouse</option>
                                        </select>
                                    </div>
                                    <Input
                                        label="Square Footage"
                                        type="number"
                                        placeholder="2500"
                                        value={formData.area}
                                        onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="grid sm:grid-cols-2 gap-4">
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
                                </div>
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
                            </div>
                        )}

                        {currentStep === 2 && (
                            <div className="space-y-6">
                                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Your Information</h2>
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
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Selling Timeline</label>
                                    <select
                                        value={formData.timeline}
                                        onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                                        className="w-full px-4 py-3 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-xl"
                                        required
                                    >
                                        <option value="">When do you want to sell?</option>
                                        <option value="asap">As soon as possible</option>
                                        <option value="1-3">1-3 months</option>
                                        <option value="3-6">3-6 months</option>
                                        <option value="6+">6+ months</option>
                                        <option value="exploring">Just exploring options</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Additional Comments</label>
                                    <textarea
                                        rows={4}
                                        placeholder="Tell us more about your property or any special requirements..."
                                        value={formData.comments}
                                        onChange={(e) => setFormData({ ...formData, comments: e.target.value })}
                                        className="w-full px-4 py-3 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-xl"
                                    />
                                </div>
                            </div>
                        )}

                        {currentStep === 3 && (
                            <div className="space-y-6">
                                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Review Your Information</h2>
                                <div className="grid sm:grid-cols-2 gap-6">
                                    <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl">
                                        <h3 className="font-semibold text-slate-900 dark:text-white mb-3">Property Details</h3>
                                        <div className="space-y-2 text-sm">
                                            <p><span className="text-slate-500">Type:</span> <span className="text-slate-900 dark:text-white capitalize">{formData.propertyType}</span></p>
                                            <p><span className="text-slate-500">Size:</span> <span className="text-slate-900 dark:text-white">{formData.area} sqft</span></p>
                                            <p><span className="text-slate-500">Beds/Baths:</span> <span className="text-slate-900 dark:text-white">{formData.bedrooms} / {formData.bathrooms}</span></p>
                                            <p><span className="text-slate-500">Address:</span> <span className="text-slate-900 dark:text-white">{formData.address}</span></p>
                                            <p><span className="text-slate-500">Location:</span> <span className="text-slate-900 dark:text-white">{formData.city}, {formData.state} {formData.zipCode}</span></p>
                                        </div>
                                    </div>
                                    <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl">
                                        <h3 className="font-semibold text-slate-900 dark:text-white mb-3">Contact Information</h3>
                                        <div className="space-y-2 text-sm">
                                            <p><span className="text-slate-500">Name:</span> <span className="text-slate-900 dark:text-white">{formData.name}</span></p>
                                            <p><span className="text-slate-500">Email:</span> <span className="text-slate-900 dark:text-white">{formData.email}</span></p>
                                            <p><span className="text-slate-500">Phone:</span> <span className="text-slate-900 dark:text-white">{formData.phone}</span></p>
                                            <p><span className="text-slate-500">Timeline:</span> <span className="text-slate-900 dark:text-white capitalize">{formData.timeline}</span></p>
                                        </div>
                                    </div>
                                </div>
                                <div className="p-4 bg-amber-50 dark:bg-amber-900/20 rounded-xl">
                                    <p className="text-sm text-amber-800 dark:text-amber-300">
                                        By submitting, you agree to be contacted by our agents regarding your property listing.
                                    </p>
                                </div>
                            </div>
                        )}

                        {/* Navigation Buttons */}
                        <div className="flex justify-between mt-8 pt-6 border-t border-slate-200 dark:border-slate-700">
                            {currentStep > 1 && (
                                <Button
                                    type="button"
                                    variant="secondary"
                                    onClick={() => setCurrentStep(currentStep - 1)}
                                >
                                    Back
                                </Button>
                            )}
                            <Button
                                type="submit"
                                variant="primary"
                                className={`!bg-gradient-to-r !from-amber-500 !to-amber-600 ${currentStep === 1 ? 'ml-auto' : ''}`}
                            >
                                {currentStep === 3 ? 'Submit Listing Request' : 'Continue'}
                            </Button>
                        </div>
                    </form>
                </Card>
            </div>
        </div>
    );
}
