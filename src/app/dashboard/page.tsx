import { Metadata } from 'next';
import Link from 'next/link';
import { Card, Badge, Button } from '@/components/ui';

export const metadata: Metadata = {
    title: 'Dashboard | State Agency Portal',
    description: 'View and manage your applications, documents, and government service requests.',
};

const recentApplications = [
    { id: 'APP-2026-42891', service: 'Driver License Renewal', status: 'In Progress', date: 'Feb 1, 2026', progress: 65 },
    { id: 'APP-2026-42756', service: 'Property Tax Payment', status: 'Completed', date: 'Jan 28, 2026', progress: 100 },
    { id: 'APP-2026-42690', service: 'Healthcare Benefits', status: 'Under Review', date: 'Jan 25, 2026', progress: 40 },
];

const upcomingDeadlines = [
    { title: 'Vehicle Registration Renewal', date: 'Mar 15, 2026', daysLeft: 41 },
    { title: 'Quarterly Tax Filing', date: 'Apr 15, 2026', daysLeft: 72 },
    { title: 'Professional License Renewal', date: 'May 1, 2026', daysLeft: 88 },
];

const quickActions = [
    { name: 'Apply for Benefits', icon: '❤️', href: '/services/benefits' },
    { name: 'Renew License', icon: '🪪', href: '/services/license' },
    { name: 'Pay Taxes', icon: '💰', href: '/services/taxes' },
    { name: 'Request Documents', icon: '📄', href: '/services/documents' },
];

export default function DashboardPage() {
    return (
        <div className="pt-24 pb-16 min-h-screen bg-slate-50 dark:bg-slate-950">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
                            Welcome back, John
                        </h1>
                        <p className="text-slate-600 dark:text-slate-400">
                            Here&apos;s what&apos;s happening with your applications
                        </p>
                    </div>
                    <Button variant="primary">
                        Start New Application
                    </Button>
                </div>

                {/* Stats Row */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    {[
                        { label: 'Active Applications', value: '3', color: 'blue' },
                        { label: 'Completed', value: '12', color: 'green' },
                        { label: 'Documents', value: '8', color: 'purple' },
                        { label: 'Messages', value: '2', color: 'amber' },
                    ].map((stat) => (
                        <Card key={stat.label} variant="default" padding="md">
                            <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">{stat.label}</p>
                            <p className="text-3xl font-bold text-slate-900 dark:text-white">{stat.value}</p>
                        </Card>
                    ))}
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Recent Applications */}
                        <Card variant="default" padding="lg">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Recent Applications</h2>
                                <Link href="/applications" className="text-sm text-blue-600 hover:text-blue-700">View all</Link>
                            </div>
                            <div className="space-y-4">
                                {recentApplications.map((app) => (
                                    <div key={app.id} className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                                        <div className="flex items-start justify-between mb-3">
                                            <div>
                                                <p className="font-semibold text-slate-900 dark:text-white">{app.service}</p>
                                                <p className="text-sm text-slate-500">{app.id} • {app.date}</p>
                                            </div>
                                            <Badge variant={app.status === 'Completed' ? 'success' : app.status === 'In Progress' ? 'warning' : 'info'}>
                                                {app.status}
                                            </Badge>
                                        </div>
                                        <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                                            <div
                                                className={`h-2 rounded-full ${app.progress === 100 ? 'bg-green-500' : 'bg-blue-500'}`}
                                                style={{ width: `${app.progress}%` }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Card>

                        {/* Quick Actions */}
                        <Card variant="default" padding="lg">
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Quick Actions</h2>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                {quickActions.map((action) => (
                                    <Link key={action.name} href={action.href}>
                                        <div className="p-4 text-center bg-slate-50 dark:bg-slate-800/50 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors">
                                            <span className="text-3xl mb-2 block">{action.icon}</span>
                                            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{action.name}</span>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </Card>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-8">
                        {/* Upcoming Deadlines */}
                        <Card variant="default" padding="lg">
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Upcoming Deadlines</h2>
                            <div className="space-y-4">
                                {upcomingDeadlines.map((deadline) => (
                                    <div key={deadline.title} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                                        <div>
                                            <p className="font-medium text-slate-900 dark:text-white text-sm">{deadline.title}</p>
                                            <p className="text-xs text-slate-500">{deadline.date}</p>
                                        </div>
                                        <Badge variant={deadline.daysLeft < 30 ? 'warning' : 'info'} size="sm">
                                            {deadline.daysLeft}d
                                        </Badge>
                                    </div>
                                ))}
                            </div>
                        </Card>

                        {/* Help Card */}
                        <Card variant="glass" padding="lg" className="bg-gradient-to-br from-blue-500 to-teal-500 border-0">
                            <h3 className="text-lg font-bold text-white mb-2">Need Help?</h3>
                            <p className="text-blue-100 text-sm mb-4">Our support team is available 24/7 to assist you.</p>
                            <Button variant="secondary" size="sm" className="bg-white text-blue-600 border-0 hover:bg-blue-50">
                                Contact Support
                            </Button>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
