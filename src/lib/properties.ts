// Property type definition
export interface Property {
    id: string;
    title: string;
    description: string;
    price: number;
    priceType: 'sale' | 'rent';
    type: 'house' | 'apartment' | 'villa' | 'penthouse' | 'condo';
    status: 'available' | 'pending' | 'sold';
    bedrooms: number;
    bathrooms: number;
    area: number; // sq ft
    address: string;
    city: string;
    state: string;
    zipCode: string;
    images: string[];
    features: string[];
    yearBuilt: number;
    parking: number;
    isFeatured: boolean;
    agent: Agent;
    createdAt: string;
}

export interface Agent {
    id: string;
    name: string;
    email: string;
    phone: string;
    image: string;
    title: string;
    listings: number;
    rating: number;
}

// Sample properties data
export const properties: Property[] = [
    {
        id: 'prop-001',
        title: 'Modern Luxury Villa with Ocean View',
        description: 'Stunning modern villa featuring panoramic ocean views, infinity pool, and premium finishes throughout. This architectural masterpiece offers the ultimate in luxury living.',
        price: 2850000,
        priceType: 'sale',
        type: 'villa',
        status: 'available',
        bedrooms: 5,
        bathrooms: 4,
        area: 4500,
        address: '1234 Ocean Drive',
        city: 'Malibu',
        state: 'CA',
        zipCode: '90265',
        images: ['https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80'],
        features: ['Ocean View', 'Infinity Pool', 'Smart Home', 'Wine Cellar', 'Home Theater', 'Gym'],
        yearBuilt: 2022,
        parking: 3,
        isFeatured: true,
        agent: {
            id: 'agent-001',
            name: 'Sarah Mitchell',
            email: 'sarah@luxuryhomes.com',
            phone: '+1 (555) 123-4567',
            image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
            title: 'Senior Real Estate Agent',
            listings: 45,
            rating: 4.9,
        },
        createdAt: '2026-01-15',
    },
    {
        id: 'prop-002',
        title: 'Downtown Penthouse with Skyline Views',
        description: 'Exclusive penthouse in the heart of downtown featuring floor-to-ceiling windows, private terrace, and breathtaking city views. The epitome of urban luxury.',
        price: 3200000,
        priceType: 'sale',
        type: 'penthouse',
        status: 'available',
        bedrooms: 4,
        bathrooms: 3,
        area: 3800,
        address: '888 Skyline Tower',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        images: ['https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80'],
        features: ['City Views', 'Private Terrace', 'Concierge', 'Rooftop Access', 'Spa', 'Doorman'],
        yearBuilt: 2021,
        parking: 2,
        isFeatured: true,
        agent: {
            id: 'agent-002',
            name: 'Michael Chen',
            email: 'michael@luxuryhomes.com',
            phone: '+1 (555) 234-5678',
            image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
            title: 'Luxury Property Specialist',
            listings: 38,
            rating: 4.8,
        },
        createdAt: '2026-01-20',
    },
    {
        id: 'prop-003',
        title: 'Contemporary Family Home',
        description: 'Beautiful contemporary home perfect for families. Features an open floor plan, gourmet kitchen, and spacious backyard with pool.',
        price: 1450000,
        priceType: 'sale',
        type: 'house',
        status: 'available',
        bedrooms: 4,
        bathrooms: 3,
        area: 3200,
        address: '567 Maple Street',
        city: 'Austin',
        state: 'TX',
        zipCode: '78701',
        images: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80'],
        features: ['Pool', 'Open Floor Plan', 'Gourmet Kitchen', 'Home Office', 'Backyard', 'Solar Panels'],
        yearBuilt: 2020,
        parking: 2,
        isFeatured: true,
        agent: {
            id: 'agent-003',
            name: 'Emily Rodriguez',
            email: 'emily@luxuryhomes.com',
            phone: '+1 (555) 345-6789',
            image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
            title: 'Residential Expert',
            listings: 52,
            rating: 4.9,
        },
        createdAt: '2026-01-25',
    },
    {
        id: 'prop-004',
        title: 'Luxury High-Rise Apartment',
        description: 'Elegant apartment in a prestigious high-rise building. Features premium amenities, stunning views, and modern design.',
        price: 5500,
        priceType: 'rent',
        type: 'apartment',
        status: 'available',
        bedrooms: 2,
        bathrooms: 2,
        area: 1400,
        address: '200 Park Avenue',
        city: 'Miami',
        state: 'FL',
        zipCode: '33101',
        images: ['https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=1200&q=80'],
        features: ['Gym', 'Pool', 'Concierge', 'Parking', 'Balcony', 'In-Unit Laundry'],
        yearBuilt: 2023,
        parking: 1,
        isFeatured: false,
        agent: {
            id: 'agent-001',
            name: 'Sarah Mitchell',
            email: 'sarah@luxuryhomes.com',
            phone: '+1 (555) 123-4567',
            image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
            title: 'Senior Real Estate Agent',
            listings: 45,
            rating: 4.9,
        },
        createdAt: '2026-01-28',
    },
    {
        id: 'prop-005',
        title: 'Waterfront Estate with Private Dock',
        description: 'Magnificent waterfront estate with private dock, boat lift, and stunning water views. Perfect for boating enthusiasts.',
        price: 4500000,
        priceType: 'sale',
        type: 'villa',
        status: 'available',
        bedrooms: 6,
        bathrooms: 5,
        area: 5800,
        address: '100 Harbor Lane',
        city: 'Naples',
        state: 'FL',
        zipCode: '34102',
        images: ['https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1200&q=80'],
        features: ['Waterfront', 'Private Dock', 'Boat Lift', 'Pool', 'Guest House', 'Chef Kitchen'],
        yearBuilt: 2019,
        parking: 4,
        isFeatured: true,
        agent: {
            id: 'agent-002',
            name: 'Michael Chen',
            email: 'michael@luxuryhomes.com',
            phone: '+1 (555) 234-5678',
            image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
            title: 'Luxury Property Specialist',
            listings: 38,
            rating: 4.8,
        },
        createdAt: '2026-02-01',
    },
    {
        id: 'prop-006',
        title: 'Modern Condo in Arts District',
        description: 'Sleek modern condo in the vibrant Arts District. Walking distance to galleries, restaurants, and nightlife.',
        price: 3200,
        priceType: 'rent',
        type: 'condo',
        status: 'available',
        bedrooms: 1,
        bathrooms: 1,
        area: 850,
        address: '456 Arts Boulevard',
        city: 'Los Angeles',
        state: 'CA',
        zipCode: '90013',
        images: ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&q=80'],
        features: ['Rooftop Deck', 'Gym', 'Pet Friendly', 'Bike Storage', 'EV Charging'],
        yearBuilt: 2024,
        parking: 1,
        isFeatured: false,
        agent: {
            id: 'agent-003',
            name: 'Emily Rodriguez',
            email: 'emily@luxuryhomes.com',
            phone: '+1 (555) 345-6789',
            image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
            title: 'Residential Expert',
            listings: 52,
            rating: 4.9,
        },
        createdAt: '2026-02-01',
    },
];

// Get featured properties
export function getFeaturedProperties(): Property[] {
    return properties.filter(p => p.isFeatured && p.status === 'available');
}

// Get properties by type
export function getPropertiesByType(type: Property['type']): Property[] {
    return properties.filter(p => p.type === type && p.status === 'available');
}

// Get properties for sale
export function getPropertiesForSale(): Property[] {
    return properties.filter(p => p.priceType === 'sale' && p.status === 'available');
}

// Get properties for rent  
export function getPropertiesForRent(): Property[] {
    return properties.filter(p => p.priceType === 'rent' && p.status === 'available');
}

// Search properties
export function searchProperties(query: {
    city?: string;
    type?: Property['type'];
    minPrice?: number;
    maxPrice?: number;
    bedrooms?: number;
    priceType?: 'sale' | 'rent';
}): Property[] {
    return properties.filter(p => {
        if (p.status !== 'available') return false;
        if (query.city && !p.city.toLowerCase().includes(query.city.toLowerCase())) return false;
        if (query.type && p.type !== query.type) return false;
        if (query.priceType && p.priceType !== query.priceType) return false;
        if (query.minPrice && p.price < query.minPrice) return false;
        if (query.maxPrice && p.price > query.maxPrice) return false;
        if (query.bedrooms && p.bedrooms < query.bedrooms) return false;
        return true;
    });
}

// Format price
export function formatPrice(price: number, type: 'sale' | 'rent'): string {
    if (type === 'rent') {
        return `$${price.toLocaleString()}/mo`;
    }
    return `$${price.toLocaleString()}`;
}
