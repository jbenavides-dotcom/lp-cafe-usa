import React from 'react';
import { NavLink, CoffeeVariety, FarmToCupStep, PriceTransparencyItem } from './types';
import { Coffee, Leaf, Award, Globe } from 'lucide-react';

export const ASSETS = {
  HERO_BG: "https://res.cloudinary.com/dsylu9a7k/image/upload/f_auto,q_auto,w_1200/lpet/hero-aerial.png",
  CAFETALES: "https://res.cloudinary.com/dsylu9a7k/image/upload/f_auto,q_auto,w_800/lpet/cafetales.png",
  DEGUSTACION: "https://res.cloudinary.com/dsylu9a7k/image/upload/f_auto,q_auto,w_800/lpet/degustacion-cafe.png",
  PROCESSING: "https://res.cloudinary.com/dsylu9a7k/image/upload/f_auto,q_auto,w_800/lpet/processing-station.png",
  HUERTA: "https://res.cloudinary.com/dsylu9a7k/image/upload/f_auto,q_auto,w_800/lpet/huerta.png",
  CAMINATA: "https://res.cloudinary.com/dsylu9a7k/image/upload/f_auto,q_auto,w_800/lpet/caminata-bosque.png",
  LOGO: "https://res.cloudinary.com/dsylu9a7k/image/upload/v1770761972/lpet/logo-hotel-oficial.png",
};

export const WHATSAPP_URL = "https://wa.me/573189565617?text=Hello%2C%20I%27m%20interested%20in%20ordering%20specialty%20coffee";
export const EMAIL = "coffee@lapalmayeltucan.com";
export const SHOPIFY_URL = "#shop";

export const CONTACT_INFO = {
  email: "coffee@lapalmayeltucan.com",
  whatsapp: "+57 318 956 5617",
  instagram_coffee: "https://www.instagram.com/lapalmayeltucan/",
  instagram_hotel: "https://www.instagram.com/lapalmayeltucan_hotel/",
  website: "https://lapalmayeltucanhotel.com",
};

export const NAV_LINKS: NavLink[] = [
  { label: 'Our Coffee', href: '#products' },
  { label: 'Our Process', href: '#process' },
  { label: 'Our Story', href: '#story' },
  { label: 'Order', href: '#order' },
];

export const STATS = [
  { value: '$303', suffix: '/lb', label: 'Record Price Paid', sublabel: 'Highest ever for Colombian coffee' },
  { value: '30', suffix: '+', label: 'Countries Served', sublabel: 'Worldwide direct shipping' },
  { value: 'WBC', suffix: '', label: '2019 Champion', sublabel: 'Jooyeon Jeon won with our Sidra' },
  { value: '100', suffix: '%', label: 'Organic', sublabel: 'Zero chemicals since 2012' },
];

export const COFFEES: CoffeeVariety[] = [
  {
    id: 'gesha',
    name: 'Gesha Reserve',
    variety: 'Gesha',
    process: 'Lactic',
    processColor: '#7C3AED',
    gradientFrom: '#2D1B69',
    gradientTo: '#5B2D8E',
    tastingNotes: 'Jasmine, bergamot, stone fruit, honey',
    tastingNoteChips: ['Jasmine', 'Bergamot', 'Stone Fruit', 'Honey'],
    scaScore: '91+',
    featured: true,
    description: 'Ultra-premium variety. 10,332 plants across 5 lots at 1,800m elevation.',
  },
  {
    id: 'sidra',
    name: 'Sidra WBC Edition',
    variety: 'Sidra',
    process: 'Natural',
    processColor: '#B45309',
    gradientFrom: '#7C2D12',
    gradientTo: '#C2410C',
    tastingNotes: 'Tropical fruit, vanilla, honey, caramel',
    tastingNoteChips: ['Tropical Fruit', 'Vanilla', 'Honey', 'Caramel'],
    scaScore: '90+',
    featured: true,
    description: 'The variety that won the 2019 World Barista Championship.',
  },
  {
    id: 'sl28',
    name: 'SL-28 Kenya Selection',
    variety: 'SL-28',
    process: 'Washed',
    processColor: '#166534',
    gradientFrom: '#14532D',
    gradientTo: '#166534',
    tastingNotes: 'Blackcurrant, grapefruit, tomato, bright acidity',
    tastingNoteChips: ['Blackcurrant', 'Grapefruit', 'Tomato'],
    scaScore: '88+',
    description: 'Kenyan origin, exceptionally rare in Colombia.',
  },
  {
    id: 'bourbon',
    name: 'Bourbon Heritage',
    variety: 'Bourbon',
    process: 'Honey',
    processColor: '#A16207',
    gradientFrom: '#78350F',
    gradientTo: '#A16207',
    tastingNotes: 'Brown sugar, hazelnut, caramel, milk chocolate',
    tastingNoteChips: ['Brown Sugar', 'Hazelnut', 'Milk Chocolate'],
    description: 'Sold at $182 USD/lb — our most celebrated lot.',
  },
  {
    id: 'bioinnovacion',
    name: 'Bioinnovation Process',
    variety: 'Castillo',
    process: 'Bioinnovación',
    processColor: '#0369A1',
    gradientFrom: '#0C4A6E',
    gradientTo: '#0369A1',
    tastingNotes: 'Complex, earthy, fermented, dark fruit',
    tastingNoteChips: ['Dark Fruit', 'Earth', 'Complex Ferment'],
    description: 'Clay vessels buried underground. ~100 hours fermentation. Closed cycle.',
  },
  {
    id: 'caturra',
    name: 'Classic Colombian',
    variety: 'Caturra',
    process: 'Washed',
    processColor: '#44403C',
    gradientFrom: '#1C1917',
    gradientTo: '#44403C',
    tastingNotes: 'Citrus, dark chocolate, balanced, clean',
    tastingNoteChips: ['Citrus', 'Dark Chocolate', 'Clean Finish'],
    description: "Our everyday specialty. The gateway to La Palma's world.",
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Lactic Process',
    subtitle: 'Anaerobic fermentation',
    description: 'Anaerobic fermentation with lactic acid bacteria. Creates exceptional sweetness and creaminess. The result is coffee with unparalleled texture.',
    duration: '72h fermentation',
    icon: <Coffee className="w-8 h-8" />,
  },
  {
    number: '02',
    title: 'Bioinnovation',
    subtitle: 'Buried clay vessels',
    description: 'Clay vessels buried in the earth. Coffee cherries with compost. ~100 hours fermentation in a completely closed cycle. Completely unique to La Palma.',
    duration: '~100h fermentation',
    icon: <Leaf className="w-8 h-8" />,
  },
  {
    number: '03',
    title: 'Natural & Honey',
    subtitle: 'Raised bed drying',
    description: 'Raised African beds with meticulous lot-by-lot documentation. Natural fruit drying that preserves the most complex flavor profiles.',
    duration: '3–5 weeks drying',
    icon: <Award className="w-8 h-8" />,
  },
];

export const WHY_US = [
  { icon: <Award className="w-5 h-5" />, title: 'World Record', text: '$303 USD per pound — the highest price ever paid for Colombian coffee.' },
  { icon: <Coffee className="w-5 h-5" />, title: 'WBC 2019', text: 'Jooyeon Jeon won the World Barista Championship with our Sidra variety.' },
  { icon: <Leaf className="w-5 h-5" />, title: '100% Organic', text: 'Zero chemicals since 2012. 27 plant species per hectare. Regenerative agriculture.' },
  { icon: <Globe className="w-5 h-5" />, title: 'Global Recognition', text: "Exported to 30+ countries. Recognized by the world's top baristas and roasters." },
];

export const FARM_TO_CUP_STEPS: FarmToCupStep[] = [
  {
    step: '01',
    title: 'Growing',
    subtitle: '1,800m elevation',
    description: 'Shade-grown under native forest canopy. 27 companion species per hectare. Zero chemicals since 2012.',
  },
  {
    step: '02',
    title: 'Harvesting',
    subtitle: 'Hand-picked, cherry by cherry',
    description: 'Only perfectly ripe red cherries are selected. Each lot harvested by a dedicated team who know every plant.',
  },
  {
    step: '03',
    title: 'Processing',
    subtitle: 'Lactic, Natural, or Bioinnovation',
    description: 'Our three proprietary fermentation processes. Each lot processed separately with 72–100 hours of controlled fermentation.',
  },
  {
    step: '04',
    title: 'Roasting',
    subtitle: 'Roasted to order',
    description: 'We roast only when you order. No sitting in warehouses. Your coffee arrives within 48 hours of roasting.',
  },
  {
    step: '05',
    title: 'Your Cup',
    subtitle: 'Ships within 48h',
    description: 'Direct from our farm to your door. Every bag traced to a specific lot, elevation, and processing date.',
  },
];

export const PRICE_TRANSPARENCY: PriceTransparencyItem[] = [
  {
    label: 'Farmer (us)',
    amount: '$182',
    per: '/lb',
    description: 'What we pay ourselves. World record for Colombian coffee.',
    color: '#2D5A3D',
  },
  {
    label: 'Export & Logistics',
    amount: '$28',
    per: '/lb',
    description: 'Direct export. No middlemen, no brokers.',
    color: '#C9A227',
  },
  {
    label: 'Roasting & QC',
    amount: '$15',
    per: '/lb',
    description: 'Small-batch roasting. 3-day cupping QC per lot.',
    color: '#E8838C',
  },
  {
    label: 'Your Price',
    amount: 'TBD',
    per: '/lb',
    description: 'Transparent pricing coming soon.',
    color: '#FF9500',
  },
];
