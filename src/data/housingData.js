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
      'Easy egg collection and monitoring',
      'High stocking density = more birds in less space',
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
    image: '/images/housing/deep-litter/deep-litter-1.png',
    images: [
      '/images/housing/deep-litter/deep-litter-1.png',
      '/images/housing/deep-litter/deep-litter-2.png',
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
      { label: 'Space per bird (indoor)', value: '2 sq ft' },
      { label: 'Daily outdoor run', value: '10 sq ft per bird' },
      { label: 'Fencing', value: 'Secure against dogs, hawks, and wild birds' },
      { label: 'Perches', value: '6 inches per bird' },
    ],
  },
  {
    id: 'modern-house',
    title: 'Modern Chicken House',
    icon: '🏠',
    description:
      'Purpose-built poultry house with controlled ventilation, lighting, and temperature. Includes separate zones for feeding, drinking, nesting, and egg collection.',
    bestFor: 'Semi-intensive to commercial farms',
    image: '/images/housing/modern-house/modern-house-1.png',
    images: [
      '/images/housing/modern-house/modern-house-1.png',
      '/images/housing/modern-house/modern-house-2.png',
      '/images/housing/modern-house/modern-house-3.png',
      '/images/housing/modern-house/modern-house-3.webp',
      '/images/housing/modern-house/modern-house-3.webp',
      '/images/housing/modern-house/modern-house-3.webp',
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
    image: '/images/housing/free-range/free-range-1.png',
    images: [
      '/images/housing/free-range/free-range-1.png',
      '/images/housing/free-range/free-range-2.png',
      '/images/housing/free-range/free-range-2.webp',
      '/images/housing/free-range/free-range-3.png',
      '/images/housing/free-range/free-range-3.webp',
      '/images/housing/free-range/free-range-3.webp',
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
      { label: 'Daily run', value: '8-10 sq ft outdoor' },
      { label: 'Feeding', value: 'Morning and evening supplement' },
      { label: 'Housing', value: 'Night coop + day run' },
    ],
  },
];

export const HOUSING_LIST = HOUSING_CATEGORIES;

export const HOUSING_COMPARISON_VIDEO = {
  id: 'mHoAB-4pvXk',
  title: 'Free-Range vs Caged vs Deep-Litter',
  desc: 'Side-by-side comparison of free-range, caged, and deep-litter systems — which housing system is best for your Kenyan farm?',
};

export default HOUSING_CATEGORIES;