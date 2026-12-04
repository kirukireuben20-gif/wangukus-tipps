export const HOUSING_CATEGORIES = [
  {
    id: 'battery-cage',
    title: 'Battery Cage System',
    icon: '🏗️',
    description:
      'Multi-tier stacked cages ideal for commercial farms with limited land and high bird counts. Best for layers and broilers raised indoors.',
    bestFor: 'Commercial farms with 500+ birds',
    image: '/images/housing/battery-cage/battery-cage-1.png',
    images: [
      '/images/housing/battery-cage/battery-cage-1.png',
      '/images/housing/battery-cage/battery-cage-2.png',
      '/images/housing/battery-cage/battery-cage-3.webp',
    ],
    pros: [
      'Maximum space efficiency — most birds per square meter',
      'Easy bird inspection and feeding away from manure',
      'Less feed wastage',
      'Simpler disease monitoring',
    ],
    cons: [
      'Higher initial investment',
      'Restricted bird movement',
      'Ventilation and cooling are critical',
      'Not suitable for free-range or niche markets',
    ],
    specs: [
      { label: 'Space per bird', value: '0.5 sq ft' },
      { label: 'Cage tiers', value: '3-4 levels' },
      { label: 'Ventilation', value: 'Forced-air fans required' },
      { label: 'Best for', value: 'Commercial farms with 500+ birds' },
    ],
  },
  {
    id: 'deep-litter',
    title: 'Deep Litter System',
    icon: '🌾',
    description:
      'Birds live on a bed of dry wood shavings covering the floor. The simplest system for small to medium farms, with natural movement and scratching behavior.',
    bestFor: 'Small to medium backyard farms',
    image: 'https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg?auto=format&fit=crop&w=800&q=80',
      'https://images.pexels.com/photos/6293629/pexels-photo-6293629.jpeg?auto=format&fit=crop&w=800&q=80',
    ],
    pros: [
      'Lower startup cost',
      'Natural bird movement and behavior',
      'Easier heat management during brooding',
      'Good for small to medium farms',
    ],
    cons: [
      'Requires regular shaving changes',
      'Manure builds up quickly',
      'Higher disease risk if litter stays wet',
    ],
    specs: [
      { label: 'Space per bird', value: '1.5 - 2 sq ft' },
      { label: 'Bedding depth', value: '3-4 inches of wood shavings' },
      { label: 'Roof height', value: '8-10 ft' },
      { label: 'Ventilation', value: 'Open sides with adjustable curtains' },
    ],
  },
  {
    id: 'modern-house',
    title: 'Modern Chicken House',
    icon: '🏠',
    description:
      'Purpose-built poultry house with controlled ventilation, lighting, and temperature. Includes separate zones for feeding, drinking, nesting, and egg collection.',
    bestFor: 'Semi-intensive to commercial farms',
    image: 'https://images.pexels.com/photos/6293629/pexels-photo-6293629.jpeg?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.pexels.com/photos/6293629/pexels-photo-6293629.jpeg?auto=format&fit=crop&w=800&q=80',
    ],
    pros: [
      'Climate controlled for consistent production',
      'Better bird health and lower mortality',
      'Clean egg collection with nesting boxes',
      'Scalable from small to large flocks',
    ],
    cons: [
      'Higher construction cost',
      'Requires reliable electricity',
      'More technical maintenance',
      'Needs skilled labor to operate',
    ],
    specs: [
      { label: 'Space per bird', value: '1 - 1.5 sq ft' },
      { label: 'Ventilation', value: 'Open sides with curtains + fans' },
      { label: 'Roof height', value: '8-12 ft' },
      { label: 'Best for', value: '200-2000 birds' },
    ],
  },
  {
    id: 'free-range',
    title: 'Free-Range / Semi-Intensive',
    icon: '🌿',
    description:
      'Daytime outdoor ranging with night coop confinement. Birds forage for part of their feed and are protected at night. Ideal for Kienyeji, Kenbro, and Sasso breeds.',
    bestFor: 'Backyard and free-range farmers',
    image: 'https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg?auto=format&fit=crop&w=800&q=80',
      'https://images.pexels.com/photos/6293629/pexels-photo-6293629.jpeg?auto=format&fit=crop&w=800&q=80',
    ],
    pros: [
      'Foraging reduces feed costs by up to 50%',
      'Better growth than pure free-range',
      'Protected at night from predators',
      'Premium market prices for free-range eggs/meat',
    ],
    cons: [
      'More labor than pure free-range',
      'Secure fencing needed',
      'Night coop essential',
      'Predator risk if outdoors unsecured',
    ],
    specs: [
      { label: 'Space per bird (indoor)', value: '1.5 sq ft' },
      { label: 'Daily outdoor run', value: '8-10 sq ft per bird' },
      { label: 'Fencing', value: 'Secure against dogs, hawks, wild birds' },
      { label: 'Perches', value: '6 inches per bird' },
    ],
  },
];

export const HOUSING_LIST = HOUSING_CATEGORIES;

export default HOUSING_CATEGORIES;
