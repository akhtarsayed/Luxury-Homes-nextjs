import { Metadata } from 'next';
import Link from 'next/link';
import { Card, Badge, Button } from '@/components/ui';

export const metadata: Metadata = {
    title: 'Services | State Agency Portal',
    description: 'Browse all available state government services including benefits, licenses, taxes, and more.',
};

const allServices = [
    {
        category: 'Benefits & Assistance',
        services: [
            { id: 'healthcare', name: 'Healthcare Benefits', description: 'Apply for Medicaid and state health programs', status: 'Available', time: '15 min' },
            { id: 'food', name: 'Food Assistance (SNAP)', description: 'Apply for nutritional assistance program', status: 'Available', time: '20 min' },
            { id: 'unemployment', name: 'Unemployment Benefits', description: 'File for unemployment insurance', status: 'Available', time: '25 min' },
            { id: 'housing', name: 'Housing Assistance', description: 'Apply for housing vouchers and programs', status: 'Available', time: '30 min' },
        ],
    },
    {
        category: 'Licenses & Permits',
        services: [
            { id: 'driver', name: 'Driver License', description: 'Renew, replace, or update your license', status: 'Available', time: '5 min' },
            { id: 'vehicle', name: 'Vehicle Registration', description: 'Register or renew vehicle registration', status: 'Available', time: '10 min' },
            { id: 'professional', name: 'Professional License', description: 'Apply or renew professional certifications', status: 'Available', time: '15 min' },
            { id: 'business-permit', name: 'Business Permits', description: 'Apply for various business permits', status: 'Available', time: '20 min' },
        ],
    },
    {
        category: 'Taxes & Payments',
        services: [
            { id: 'income-tax', name: 'State Income Tax', description: 'File and pay state income taxes', status: 'Available', time: '30 min' },
            { id: 'property-tax', name: 'Property Tax', description: 'View and pay property taxes', status: 'Available', time: '5 min' },
            { id: 'sales-tax', name: 'Business Sales Tax', description: 'File sales tax returns', status: 'Available', time: '15 min' },
            { id: 'fees', name: 'Pay Fees & Fines', description: 'Pay court fees, parking fines, etc.', status: 'Available', time: '5 min' },
        ],
    },
    {
        category: 'Records & Documents',
        services: [
            { id: 'birth', name: 'Birth Certificate', description: 'Order certified birth certificates', status: 'Available', time: '10 min' },
            { id: 'marriage', name: 'Marriage License', description: 'Apply for marriage license', status: 'Available', time: '15 min' },
            { id: 'death', name: 'Death Certificate', description: 'Order certified death certificates', status: 'Available', time: '10 min' },
            { id: 'property-records', name: 'Property Records', description: 'Access property ownership records', status: 'Available', time: '5 min' },
        ],
    },
];

export default function ServicesPage() {
    return (
        <div className="pt-24 pb-16 min-h-screen bg-slate-50 dark:bg-slate-950">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="max-w-3xl mb-12">
                    <nav className="text-sm mb-4" aria-label="Breadcrumb">
                        <ol className="flex items-center gap-2">
                            <li><Link href="/" className="text-slate-500 hover:text-blue-600">Home</Link></li>
                            <li className="text-slate-400">/</li>
                            <li className="text-slate-900 dark:text-white font-medium">Services</li>
                        </ol>
                    </nav>
                    <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                        All Services
                    </h1>
                    <p className="text-lg text-slate-600 dark:text-slate-400">
                        Browse and access all state government services. Use the search or browse by category.
                    </p>
                </div>

                {/* Search */}
                <div className="mb-12">
                    <div className="relative max-w-xl">
                        <input
                            type="search"
                            placeholder="Search services..."
                            className="w-full px-5 py-4 pl-12 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                        <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                </div>

                {/* Services by Category */}
                <div className="space-y-12">
                    {allServices.map((category) => (
                        <section key={category.category}>
                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
                                {category.category}
                            </h2>
                            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                                {category.services.map((service) => (
                                    <Link key={service.id} href={`/services/${service.id}`}>
                                        <Card variant="default" padding="md" className="h-full group hover:border-blue-300 dark:hover:border-blue-700">
                                            <div className="flex items-start justify-between mb-3">
                                                <Badge variant="success" size="sm">{service.status}</Badge>
                                                <span className="text-xs text-slate-500">~{service.time}</span>
                                            </div>
                                            <h3 className="font-semibold text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                                                {service.name}
                                            </h3>
                                            <p className="text-sm text-slate-600 dark:text-slate-400">
                                                {service.description}
                                            </p>
                                        </Card>
                                    </Link>
                                ))}
                            </div>
                        </section>
                    ))}
                </div>
            </div>
        </div>
    );
}
