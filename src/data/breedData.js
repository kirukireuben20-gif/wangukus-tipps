import { CONFIG } from './config';

export const BREED_DATA = {
  broiler: {
    id: 'broiler',
    name: 'Commercial Broiler',
    tagline: 'Speed king of meat production — ready for market in 5-6 weeks.',
    purpose: 'Meat Production',
    purposeKey: 'meatOnly',
    accent: 'red',
    maturity: '5 - 6 weeks',
    targetWeight: '2.2kg - 2.5kg',
    price: CONFIG.prices.chick.broiler,
    img: '/images/breeds/broiler.jpg',
    gallery: ['/images/breeds/broiler.jpg', '/images/breeds/broiler-2.jpg', '/images/breeds/broiler-3.jpg', '/images/breeds/broiler-4.jpg', '/images/breeds/broiler-5.jpg', '/images/breeds/broiler-6.jpg'],
    youtubeId: '-aINbBgo1es',
    stages: 'Strict Brooding (Wk 1-3) → Heavy Feeding/Finishing (Wk 4-6) → Market',
    whyKeep: 'If you want fast income and have secure housing with reliable feed access, broilers give you the quickest path from chick to cash — under 2 months. Each batch turns over quickly, letting you run 6+ cycles per year.',
    housing: [
      {
        title: 'Deep Litter System',
        image: 'https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg?auto=format&fit=crop&w=800&q=80',
        description: 'Birds live on a bed of dry wood shavings covering the floor. The simplest system for small to medium farms.',
        pros: ['Lower startup cost', 'Natural bird movement and behavior', 'Easier heat management during brooding', 'Good for small to medium farms'],
        cons: ['Requires regular shaving changes', 'Manure builds up quickly', 'Higher disease risk if litter stays wet'],
        specs: [
          { label: 'Space per bird', value: '0.75 sq ft' },
          { label: 'Bedding depth', value: '3-4 inches of wood shavings' },
          { label: 'Roof height', value: '8-10 ft' },
          { label: 'Ventilation', value: 'Open sides with adjustable curtains' }
        ]
      },
      {
        title: 'Battery Cage System',
        image: 'https://images.pexels.com/photos/6293629/pexels-photo-6293629.jpeg?auto=format&fit=crop&w=800&q=80',
        description: 'Multi-tier stacked cages ideal for commercial farms with limited land and high bird counts.',
        pros: ['Maximum space efficiency', 'Easy bird inspection and feeding away from manure', 'Less feed wastage', 'Simpler disease monitoring'],
        cons: ['Higher initial investment', 'Restricted bird movement', 'Ventilation and cooling are critical', 'Not suitable for free-range or niche markets'],
        specs: [
          { label: 'Space per bird', value: '0.5 sq ft' },
          { label: 'Cage tiers', value: '3-4 levels' },
          { label: 'Ventilation', value: 'Forced-air fans required' },
          { label: 'Best for', value: 'Commercial farms with 500+ birds' }
        ]
      }
    ],
    feedingTable: [
      { stage: 'Week 1 - 3', feed: 'Broiler Starter Crumbs', amount: 'Ad libitum (free choice)', note: 'Crumbles must be fine — chicks cannot eat pellets yet. High protein (22-24%).' },
      { stage: 'Week 4 - 5', feed: 'Broiler Finisher Pellets', amount: 'Ad libitum (free choice)', note: 'Pellets for faster eating and less spillage. Protein 19-20%.' },
      { stage: 'Week 6', feed: 'Broiler Finisher Pellets', amount: 'Ad libitum (free choice)', note: 'Withdraw feed 8 hours before slaughter for a cleaner carcass.' }
    ],
    vaccinationTable: [
      { age: 'Day 1', vaccine: "Marek's Disease", method: 'Injection at hatchery', note: 'Ask your hatchery to vaccinate before delivery — you cannot do this at home.' },
      { age: 'Day 7', vaccine: 'Newcastle Disease', method: 'Eye drop', note: 'Critical — never skip this. Do it early morning.' },
      { age: 'Day 14', vaccine: 'Gumboro (IBD)', method: 'Drinking water', note: 'Use non-chlorinated water. Thirst the birds 1-2 hours first.' },
      { age: 'Day 21', vaccine: 'Newcastle Booster', method: 'Drinking water', note: 'Reinforces immunity before the final growth push.' }
    ],
    commonDiseases: [
      { name: 'Newcastle Disease', symptom: 'Sneezing, gasping, twisted neck, sudden death', prevention: 'Vaccinate Day 7 and Day 21. Keep wild birds away. Footbath at entrance.' },
      { name: 'Coccidiosis', symptom: 'Bloody diarrhea, drooping wings, ruffled feathers', prevention: 'Keep litter bone-dry. Use anti-coccidial starter feed. Never let drinkers leak.' },
      { name: 'Heat Stress', symptom: 'Panting, wings spread away from body, reduced eating', prevention: 'Excellent ventilation. Cold water available 24/7. Avoid midday handling.' },
      { name: 'Respiratory Infection (CRD)', symptom: 'Nasal discharge, coughing, swollen face', prevention: 'No cold drafts. Clean water daily. Disinfect footbath. Good air flow without draught.' }
    ],
    pros: [
      'Fastest cash return in poultry farming — under 40 days from chick to market',
      'Highest feed-to-meat conversion ratio of any breed',
      'Strong, reliable market demand across Kenya',
      'Short cycle means 6+ batches per year from one house'
    ],
    cons: [
      'Very sensitive to heat stress and disease',
      'Zero margin for error — one sick batch can wipe out profits',
      'Requires consistent, high-quality feed supply',
      'Not suitable for free-range or backyard setups'
    ],
    proTips: [
      'Never run out of water — even 2 hours without water permanently stunts growth',
      'Change damp shavings immediately — wet litter causes coccidiosis and foot burns',
      'Weigh 10 random birds each week to confirm they are hitting the target weight curve',
      'Sell before 6 weeks — feed cost keeps rising but weight gain slows after Week 6'
    ]
  },

  layer: {
    id: 'layer',
    name: 'Commercial Layer',
    tagline: 'Daily cash-flow machine — 300+ eggs per bird per year.',
    purpose: 'Egg Production',
    purposeKey: 'eggOnly',
    accent: 'amber',
    maturity: '18 - 20 weeks',
    targetWeight: '1.8kg - 2.1kg',
    price: CONFIG.prices.chick.layer,
    img: '/images/breeds/layer.jpg',
    gallery: ['/images/breeds/layer.jpg', '/images/breeds/layer-2.jpg', '/images/breeds/layer-3.jpg', '/images/breeds/layer-4.jpg', '/images/breeds/layer-5.jpg', '/images/breeds/layer-6.jpg'],
    youtubeId: 'xSsai9OUKXQ',
    stages: 'Chick (0-8 wks) → Grower (9-18 wks) → Production (19 wks+)',
    whyKeep: 'Layers turn your coop into a daily ATM. With proper care, each hen lays nearly one egg per day for over a year — reliable income every single morning. Eggs sell easily in every Kenyan market.',
    housing: [
      {
        title: 'Deep Litter System',
        image: 'https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg?auto=format&fit=crop&w=800&q=80',
        description: 'Birds live on dry wood shavings with perches and nesting boxes for egg laying.',
        pros: ['Lower startup cost', 'Natural scratching behavior', 'Easier manure composting', 'Good for small farms'],
        cons: ['More labor for cleaning', 'Higher disease risk if litter stays wet', 'Eggs can get dirty on the floor'],
        specs: [
          { label: 'Space per bird', value: '1.5 sq ft' },
          { label: 'Perch length', value: '6 inches per bird' },
          { label: 'Nnesting boxes', value: '1 box per 5 hens' },
          { label: 'Bedding depth', value: '3-4 inches of wood shavings' }
        ]
      },
      {
        title: 'Battery Cage System',
        image: 'https://images.pexels.com/photos/6293629/pexels-photo-6293629.jpeg?auto=format&fit=crop&w=800&q=80',
        description: 'Stacked individual cages with sloped floors so eggs roll out clean.',
        pros: ['Clean eggs with no floor contact', 'Easy health monitoring', 'Less feed wastage', 'Maximum birds per square meter'],
        cons: ['High equipment cost', 'Bone weakness over time', 'No natural behavior', 'Requires climate control'],
        specs: [
          { label: 'Space per bird', value: '0.75 sq ft' },
          { label: 'Cage tiers', value: '4-5 levels' },
          { label: 'Nesting', value: 'Built-in nest box per cage' },
          { label: 'Best for', value: 'Commercial egg farms with 1000+ birds' }
        ]
      }
    ],
    feedingTable: [
      { stage: 'Week 1 - 8', feed: 'Chick Mash', amount: 'Ad libitum', note: 'High protein for strong bone and frame development. Never restrict.' },
      { stage: 'Week 9 - 18', feed: 'Growers Mash', amount: 'Ad libitum', note: 'Controlled growth — prevents fat pullets and early laying problems.' },
      { stage: 'Week 19+', feed: 'Layers Mash', amount: '120g per bird daily', note: 'High calcium (3.5-4%) for strong eggshells. Add oyster shell.' }
    ],
    vaccinationTable: [
      { age: 'Day 1', vaccine: "Marek's Disease", method: 'Injection at hatchery', note: 'Ask hatchery to vaccinate before pickup.' },
      { age: 'Day 7', vaccine: 'Newcastle Disease + IB', method: 'Eye drop', note: 'Critical early protection. Do not skip.' },
      { age: 'Day 14', vaccine: 'Gumboro (IBD)', method: 'Drinking water', note: 'Use non-chlorinated water.' },
      { age: 'Day 21', vaccine: 'Gumboro Booster', method: 'Drinking water', note: 'Second dose for full immunity.' },
      { age: 'Week 6', vaccine: 'Fowl Pox', method: 'Wing web stab', note: 'Prevents scab disease spread by mosquitoes.' },
      { age: 'Week 8', vaccine: 'Fowl Typhoid', method: 'Intramuscular injection', note: 'Recommended in areas with typhoid history.' },
      { age: 'Week 16', vaccine: 'ND + IB Booster', method: 'Injection', note: 'Pre-laying booster for strong eggshell quality.' }
    ],
    commonDiseases: [
      { name: 'Newcastle Disease', symptom: 'Sneezing, twisted neck, sudden drop in egg laying', prevention: 'Vaccinate Day 7, Day 21, and Week 16 booster. Keep wild birds away.' },
      { name: 'Egg Drop Syndrome', symptom: 'Sudden stop in laying, soft-shelled or shell-less eggs', prevention: 'Vaccinate before Week 16. Balanced calcium and vitamin D.' },
      { name: 'Infectious Bronchitis', symptom: 'Sneezing, watery eyes, drop in egg quality', prevention: 'Good ventilation. Vaccinate Day 7.' },
      { name: 'Coccidiosis', symptom: 'Bloody droppings, huddling, pale combs', prevention: 'Dry litter. Anti-coccidial medication in feed. Move to fresh ground.' }
    ],
    pros: [
      'Daily steady income from egg sales for 12-18 months',
      '300+ eggs per bird per year at peak production',
      'Predictable cash flow makes planning easy',
      'Eggs sell easily in every Kenyan market — no storage headache'
    ],
    cons: [
      'Wait nearly 5 months before first egg income',
      'Require calm, secure environment — stress stops laying',
      'Light management needed for consistent production',
      'Water is critical — even 4 hours without water stops egg production'
    ],
    proTips: [
      'Never run out of water — even 4 hours without water stops egg production',
      'Provide 14-16 hours of light daily (natural + artificial) for consistent laying',
      'Collect eggs at least 3 times daily to prevent breakage and dirty eggs',
      'Add oyster shell to feed for strong eggshells and fewer cracks'
    ]
  },

  kienyeji: {
    id: 'kienyeji',
    name: 'Kienyeji (Indigenous)',
    tagline: 'The hardy backyard champion — disease tolerant and low maintenance.',
    purpose: 'Dual Purpose (Meat & Eggs)',
    purposeKey: 'dualPurpose',
    accent: 'emerald',
    maturity: '3 - 4.5 months',
    targetWeight: '1.5kg - 2.5kg',
    price: CONFIG.prices.chick.kienyeji,
    img: '/images/breeds/kienyeji.jpg',
    gallery: ['/images/breeds/kienyeji.jpg', '/images/breeds/kienyeji-2.jpg', '/images/breeds/kienyeji-3.jpg', '/images/breeds/kienyeji-5.jpg', '/images/breeds/kienyeji-6.jpg'],
    youtubeId: 'AE1aNFeV_2s',
    stages: 'Brooding (Wk 1-4) → Free Range/Scavenging (Wk 5-12) → Market/Layer (Wk 13+)',
    whyKeep: 'If you want low-risk farming with minimal startup capital, Kienyeji is your best choice. These birds survive where commercial breeds fail, and customers pay a premium for indigenous chicken and eggs at local markets.',
    housing: [
      {
        title: 'Deep Litter / Free-Range Coop',
        image: 'https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg?auto=format&fit=crop&w=800&q=80',
        description: 'Free-range friendly coop with outdoor run access. Birds roam by day and return at dusk.',
        pros: ['Natural foraging behavior', 'Low feed cost (birds scavenge)', 'Disease tolerant breed', 'Easy for beginners to manage'],
        cons: ['Slower growth than commercial breeds', 'Predator risk if outdoors', 'Less controlled breeding'],
        specs: [
          { label: 'Space per bird (indoor)', value: '2 sq ft' },
          { label: 'Daily outdoor run', value: '10 sq ft per bird' },
          { label: 'Fencing', value: 'Secure against dogs, hawks, and wild birds' },
          { label: 'Perches', value: '6 inches per bird' }
        ]
      },
      {
        title: 'Semi-Intensive System',
        image: 'https://images.pexels.com/photos/6293629/pexels-photo-6293629.jpeg?auto=format&fit=crop&w=800&q=80',
        description: 'Part-time confinement with supplemental feeding and daytime ranging.',
        pros: ['Balanced control and freedom', 'Better growth than pure free-range', 'Reduced predation', 'Supplemental feed control'],
        cons: ['More labor than pure free-range', 'More labor than pure free-range', 'Need secure night housing'],
        specs: [
          { label: 'Space per bird', value: '1.5 sq ft indoor' },
          { label: 'Daily run', value: '10 sq ft outdoor' },
          { label: 'Feeding', value: 'Morning and evening supplement' },
          { label: 'Housing', value: 'Night coop + day run' }
        ]
      }
    ],
    feedingTable: [
      { stage: 'Week 1 - 4', feed: 'Kienyeji Starter', amount: 'Ad libitum + free range', note: 'Supplement with kitchen scraps and greens after Week 2.' },
      { stage: 'Week 5 - 12', feed: 'Kienyeji Growers', amount: 'Ad libitum + free range', note: 'Birds should forage 4-6 hours daily to cut feed costs.' },
      { stage: 'Week 13+', feed: 'Layers Mash or Finisher', amount: '100-120g daily', note: 'Layers mash for hens; finisher for meat birds.' }
    ],
    vaccinationTable: [
      { age: 'Day 1', vaccine: "Marek's Disease", method: 'Injection at hatchery', note: 'If you buy from a hatchery. Local-market chicks may miss this.' },
      { age: 'Day 7', vaccine: 'Newcastle Disease', method: 'Eye drop', note: 'Must not be missed — highest risk period.' },
      { age: 'Day 14', vaccine: 'Gumboro (IBD)', method: 'Drinking water', note: 'Non-chlorinated water only.' },
      { age: 'Day 21', vaccine: 'Newcastle Booster', method: 'Drinking water', note: 'Reinforces immunity.' },
      { age: 'Week 6', vaccine: 'Fowl Pox', method: 'Wing web stab', note: 'Prevents dry pox scabs spread by mosquitoes.' }
    ],
    commonDiseases: [
      { name: 'Newcastle Disease', symptom: 'Sneezing, neck twist, sudden death', prevention: 'Vaccinate Day 7 and Day 21. Avoid contact with wild or new birds.' },
      { name: 'Fowl Pox', symptom: 'Scabs on comb and wattles', prevention: 'Vaccinate Week 6. Control mosquitoes around the coop.' },
      { name: 'Coccidiosis', symptom: 'Bloody droppings, weakness', prevention: 'Dry housing. Move birds to fresh ground regularly.' },
      { name: 'Worms / Internal Parasites', symptom: 'Weight loss, pale comb, diarrhea', prevention: 'Deworm every 3-4 months. Rotate grazing areas.' }
    ],
    pros: [
      'Extremely hardy — survives harsh Kenyan conditions',
      'Disease tolerant — fewer vet bills',
      'Forages for much of its own food — lowest feed cost',
      'Premium market price for indigenous meat and eggs',
      'Easiest breed for beginners with limited capital'
    ],
    cons: [
      'Slower growth than commercial breeds (3-4 months)',
      'Lower egg production than commercial layers',
      'Needs outdoor space to perform best',
      'More variable size and weight between birds'
    ],
    proTips: [
      'Let them free-range 4-6 hours daily — this cuts feed costs by up to 50%',
      'Deworm every 3-4 months to keep birds healthy',
      'Rotate grazing areas to break parasite life cycles',
      'Sell eggs and birds at local markets — indigenous commands premium prices'
    ]
  },

  kenbro: {
    id: 'kenbro',
    name: 'Kenbro',
    tagline: 'The dual-purpose champion for Kenyan smallholder farmers.',
    purpose: 'Dual Purpose (Meat & Eggs)',
    purposeKey: 'dualPurpose',
    accent: 'emerald',
    maturity: '3 - 4.5 months',
    targetWeight: '1.5kg - 2.5kg',
    price: CONFIG.prices.chick.kenbro,
    img: '/images/breeds/kenbro.jpg',
    gallery: ['/images/breeds/kenbro.jpg', '/images/breeds/kenbro-2.jpg', '/images/breeds/kenbro-3.jpg', '/images/breeds/kenbro-4.jpg', '/images/breeds/kenbro-5.jpg', '/images/breeds/kenbro-6.jpg'],
    youtubeId: 'zlthhVp7GFw',
    stages: 'Brooding (Wk 1-4) → Growing/Scavenging (Wk 5-12) → Market/Layer (Wk 13+)',
    whyKeep: 'Kenbro gives you the best of both worlds — quality meat and steady eggs from one bird. They are hardy, disease-tolerant, and loved by local markets. Ideal if you want income from both eggs and meat without committing to one production line.',
    housing: [
      {
        title: 'Deep Litter System',
        image: 'https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg?auto=format&fit=crop&w=800&q=80',
        description: 'Well-ventilated coop with perches. Kenbro thrive on dry wood shavings with room to move.',
        pros: ['Good for small-scale farmers', 'Natural behavior', 'Easy manure management', 'Low setup cost'],
        cons: ['Needs regular cleaning', 'More space per bird than cages', 'Disease risk if litter stays wet'],
        specs: [
          { label: 'Space per bird', value: '2 sq ft' },
          { label: 'Perches', value: '6 inches per bird' },
          { label: 'Bedding', value: '3-4 inches wood shavings' },
          { label: 'Ventilation', value: 'Open sides with wire mesh' }
        ]
      },
      {
        title: 'Semi-Intensive System',
        image: 'https://images.pexels.com/photos/6293629/pexels-photo-6293629.jpeg?auto=format&fit=crop&w=800&q=80',
        description: 'Daytime ranging with night coop confinement. Best balance of cost and control.',
        pros: ['Foraging reduces feed costs', 'Better growth than free-range', 'Protected at night', 'Controlled breeding'],
        cons: ['More labor than pure free-range', 'Secure fencing needed', 'Night coop essential'],
        specs: [
          { label: 'Space per bird', value: '1.5 sq ft indoor' },
          { label: 'Daily run', value: '8 sq ft outdoor' },
          { label: 'Feeding', value: 'Morning and evening supplement' },
          { label: 'Housing', value: 'Night coop + day run' }
        ]
      }
    ],
    feedingTable: [
      { stage: 'Week 1 - 4', feed: 'Chick Mash', amount: 'Ad libitum', note: 'Fine crumbs for small chicks. High protein.' },
      { stage: 'Week 5 - 10', feed: 'Growers Mash', amount: 'Ad libitum', note: 'Transition to pellets at Week 8.' },
      { stage: 'Week 11+', feed: 'Layers Mash', amount: '130g daily', note: 'For hens; finisher for meat birds.' }
    ],
    vaccinationTable: [
      { age: 'Day 7', vaccine: 'Newcastle Disease', method: 'Eye drop', note: 'Critical early protection.' },
      { age: 'Day 14', vaccine: 'Gumboro (IBD)', method: 'Drinking water', note: 'Non-chlorinated water only.' },
      { age: 'Day 21', vaccine: 'Newcastle Booster', method: 'Drinking water', note: 'Immunity boost.' },
      { age: 'Week 6', vaccine: 'Fowl Pox', method: 'Wing web stab', note: 'Prevents dry pox scabs.' }
    ],
    commonDiseases: [
      { name: 'Newcastle Disease', symptom: 'Sneezing, neck twist, drop in production', prevention: 'Vaccinate Day 7 and Day 21.' },
      { name: 'Fowl Pox', symptom: 'Scabs on comb and wattles', prevention: 'Vaccinate Week 6. Control mosquitoes.' },
      { name: 'Coccidiosis', symptom: 'Bloody droppings, huddling', prevention: 'Dry litter. Move to fresh ground regularly.' },
      { name: 'Respiratory Infection', symptom: 'Coughing, nasal discharge', prevention: 'No drafts. Clean water. Footbath disinfectant.' }
    ],
    pros: [
      'Dual-purpose — quality meat AND steady eggs',
      'Disease tolerant and hardy for Kenyan conditions',
      'Good scavengers — lower feed costs',
      'Market favorite for both meat and eggs',
      'Works at small backyard or commercial scale'
    ],
    cons: [
      'Slower meat growth than pure broilers',
      'Requires controlled feeding if kept strictly for eggs',
      'Needs outdoor space to perform best',
      'Higher chick cost than pure Kienyeji'
    ],
    proTips: [
      'Kenbro scavenges very well — let them out in the afternoon to save on feed',
      'Provide perches in the coop — they like to roost off the ground',
      'Use anti-spill troughs to reduce feed wastage',
      'Collect eggs twice daily to encourage more laying'
    ]
  },

  sasso: {
    id: 'sasso',
    name: 'Sasso',
    tagline: 'Heavy-built French breed — rapid growth and extreme heat tolerance.',
    purpose: 'Dual Purpose (Meat & Eggs)',
    purposeKey: 'dualPurpose',
    accent: 'emerald',
    maturity: '3 - 4 months',
    targetWeight: '2.0kg - 2.8kg',
    price: CONFIG.prices.chick.sasso,
    img: '/images/breeds/sasso.jpg',
    gallery: ['/images/breeds/sasso.jpg', '/images/breeds/sasso-2.jpg', '/images/breeds/sasso-3.jpg', '/images/breeds/sasso-4.jpg', '/images/breeds/sasso-5.jpg', '/images/breeds/sasso-6.jpg'],
    youtubeId: 'FQuEmsxTLvM',
    stages: 'Intensive Brooding (Wk 1-3) → Free Range/Semi-Intensive (Wk 4+)',
    whyKeep: "Sasso is built for Kenya's hot regions. If you farm in the Coast, Ukambani, or other lowland areas, Sasso thrives where other breeds struggle. It grows fast, tastes great, and resists heat stress better than most commercial breeds.",
    housing: [
      {
        title: 'Deep Litter System',
        image: 'https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg?auto=format&fit=crop&w=800&q=80',
        description: 'Ideal for warm lowlands. Dry wood shavings with excellent ventilation.',
        pros: ['Heat tolerant performance', 'Natural movement', 'Lower cost', 'Good for Coast/Ukambani regions'],
        cons: ['Needs shaded outdoor run', 'Regular cleaning', 'Predator protection if free-ranging'],
        specs: [
          { label: 'Space per bird', value: '2 sq ft' },
          { label: 'Shade', value: 'Essential for hot regions' },
          { label: 'Ventilation', value: 'Cross-ventilation required' },
          { label: 'Bedding', value: '3-4 inches wood shavings' }
        ]
      },
      {
        title: 'Semi-Intensive System',
        image: 'https://images.pexels.com/photos/6293629/pexels-photo-6293629.jpeg?auto=format&fit=crop&w=800&q=80',
        description: 'Confined at night, free-range during day with shaded shelter.',
        pros: ['Controlled feeding', 'Protection from predators', 'Better growth tracking', 'Foraging benefits'],
        cons: ['More labor than pure free-range', 'Secure fencing needed', 'Night coop essential'],
        specs: [
          { label: 'Space per bird', value: '1.5 sq ft indoor' },
          { label: 'Daily run', value: '10 sq ft outdoor' },
          { label: 'Shade', value: 'Tree shade or shade cloth' },
          { label: 'Feeding', value: 'Morning and evening supplement' }
        ]
      }
    ],
    feedingTable: [
      { stage: 'Week 1 - 3', feed: 'Starter Crumbs', amount: 'Ad libitum', note: 'High protein for rapid early growth.' },
      { stage: 'Week 4 - 12', feed: 'Growers Mash', amount: 'Ad libitum', note: 'Transition to pellets at Week 8.' }
    ],
    vaccinationTable: [
      { age: 'Day 7', vaccine: 'Newcastle Disease', method: 'Eye drop', note: 'Must not be missed.' },
      { age: 'Day 14', vaccine: 'Gumboro (IBD)', method: 'Drinking water', note: 'Non-chlorinated water only.' },
      { age: 'Week 6', vaccine: 'Fowl Pox', method: 'Wing web stab', note: 'Prevents dry pox scabs.' }
    ],
    commonDiseases: [
      { name: 'Newcastle Disease', symptom: 'Sneezing, gasping, twisted neck', prevention: 'Vaccinate Day 7. Keep away from wild birds.' },
      { name: 'Heat Stress', symptom: 'Panting, wings spread, reduced eating', prevention: 'Shade essential. Cold water 24/7.' },
      { name: 'Coccidiosis', symptom: 'Bloody diarrhea, weakness', prevention: 'Dry litter. Anti-coccidial medication.' },
      { name: 'Respiratory Infection', symptom: 'Coughing, nasal discharge', prevention: 'No drafts. Footbath at coop entrance.' }
    ],
    pros: [
      'Extreme heat tolerance — perfect for hot Kenyan regions',
      'Rapid muscle development — good meat yield',
      'Excellent foragers — reduce feed costs',
      'Tender, high-quality meat',
      'Very active and disease-resistant'
    ],
    cons: [
      'Consumes feed aggressively — must monitor to prevent waste',
      'Needs shaded housing in hot regions',
      'Not ideal for cold highland areas without heating',
      'Higher feed consumption than Kienyeji'
    ],
    proTips: [
      'Sasso birds are aggressive eaters — use anti-spill troughs',
      'Provide shade cloth or tree shade — essential in hot regions',
      'Cold water available 24/7 to prevent heat stress',
      'Weigh birds weekly to track growth against targets'
    ]
  }
};

export const BREED_LIST = Object.values(BREED_DATA);

export const ACCENT_CLASSES = {
  red: { badge: 'bg-red-100 text-red-800 border-red-200', solid: 'bg-red-600', ring: 'ring-red-200' },
  amber: { badge: 'bg-amber-100 text-amber-800 border-amber-200', solid: 'bg-amber-600', ring: 'ring-amber-200' },
  emerald: { badge: 'bg-emerald-100 text-emerald-800 border-emerald-200', solid: 'bg-emerald-600', ring: 'ring-emerald-200' }
};
