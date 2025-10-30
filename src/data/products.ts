import { Product } from '../types'

// Products with category-consistent placeholder images using Picsum seeded URLs.
// Seed pattern: {categorySlug}-{id} ensures pictures roughly correlate per category and are stable across runs.
// Replace these with real product assets in production.

const products: Product[] = [
  {
    id: 'p1',
    name: 'Silicone iPhone 14 Case',
    shortDescription: 'Slim, shock-absorbing silicone case for iPhone 14.',
    longDescription:
      'Soft-touch silicone case offering lightweight protection and a snug fit for iPhone 14 models. Easy to grip and available in multiple colors.',
    price: 9.99,
    compareAtPrice: 14.99,
    category: 'Phone Cases',
    image: 'https://picsum.photos/seed/phonecase-p1/800/600',
    badge: '-33%'
  },
  {
    id: 'p2',
    name: 'USB-C Fast Charger 30W',
    shortDescription: 'Compact 30W USB-C PD wall charger.',
    longDescription:
      'Small 30W USB-C PD wall charger. Fast-charging compatible with phones, tablets and small laptops. Built-in safety protections.',
    price: 12.49,
    compareAtPrice: 24.99,
    category: 'Chargers',
    image: 'https://picsum.photos/seed/charger-p2/800/600',
    badge: 'Best seller'
  },
  {
    id: 'p3',
    name: 'Wireless Earbuds Pro',
    shortDescription: 'Noise-isolating true wireless earbuds.',
    longDescription:
      'Compact earbuds with active noise cancellation, touch controls and long battery life. Includes different ear tip sizes for a secure fit.',
    price: 49.99,
    compareAtPrice: 79.99,
    category: 'Headphones',
    image: 'https://picsum.photos/seed/headphones-p3/800/600',
    badge: 'Limited'
  },
  {
    id: 'p4',
    name: 'Braided Lightning Cable 2m',
    shortDescription: 'Durable braided Lightning cable.',
    longDescription:
      'Reinforced braided cable for fast charging and data sync. Tangle-resistant and rated for thousands of bends.',
    price: 6.5,
    compareAtPrice: 12.0,
    category: 'Cables',
    image: 'https://picsum.photos/seed/cable-p4/800/600',
    badge: ''
  },
  {
    id: 'p5',
    name: 'Magnetic Wireless Charger 15W',
    shortDescription: 'MagSafe-compatible 15W wireless charger.',
    longDescription:
      'Magnetic wireless charger optimized for fast charging compatible phones. Small footprint and anti-slip surface.',
    price: 19.99,
    compareAtPrice: 29.99,
    category: 'Chargers',
    image: 'https://picsum.photos/seed/charger-p5/800/600',
    badge: ''
  },
  {
    id: 'p6',
    name: 'Portable Bluetooth Speaker',
    shortDescription: 'Compact speaker with rich bass.',
    longDescription:
      'Water-resistant portable speaker with Bluetooth 5.0, up to 12 hours playtime, and integrated microphone for calls.',
    price: 34.99,
    compareAtPrice: 59.99,
    category: 'Speakers',
    image: 'https://picsum.photos/seed/speaker-p6/800/600',
    badge: 'Hot'
  },
  {
    id: 'p7',
    name: 'Screen Protector (2-Pack)',
    shortDescription: 'Tempered glass screen protectors.',
    longDescription:
      'High-clarity tempered glass protectors with oleophobic coating. Easy installation kit included. Two protectors per pack.',
    price: 7.99,
    compareAtPrice: 12.99,
    category: 'Screen Protectors',
    image: 'https://picsum.photos/seed/screen-p7/800/600',
    badge: ''
  },
  {
    id: 'p8',
    name: 'USB-C to HDMI Adapter',
    shortDescription: '4K USB-C to HDMI video adapter.',
    longDescription:
      'Reliable USB-C to HDMI adapter supporting up to 4K@60Hz. Plug-and-play with most modern laptops and phones.',
    price: 16.99,
    compareAtPrice: 29.99,
    category: 'Adapters',
    image: 'https://picsum.photos/seed/adapter-p8/800/600',
    badge: ''
  },
  {
    id: 'p9',
    name: 'Compact Power Bank 10000mAh',
    shortDescription: 'Slim 10k mAh power bank with USB-C.',
    longDescription:
      'Lightweight 10000mAh power bank with USB-C PD input/output and pass-through charging. LED battery indicator included.',
    price: 24.99,
    compareAtPrice: 39.99,
    category: 'Power Banks',
    image: 'https://picsum.photos/seed/powerbank-p9/800/600',
    badge: 'Popular'
  },
  {
    id: 'p10',
    name: 'Smartwatch Band (Sport)',
    shortDescription: 'Comfortable sport band for smartwatches.',
    longDescription:
      'Breathable silicone sport band compatible with many smartwatch models, quick-release pins for easy swapping.',
    price: 8.99,
    compareAtPrice: 14.99,
    category: 'Accessories',
    image: 'https://picsum.photos/seed/accessory-p10/800/600',
    badge: ''
  },
  {
    id: 'p11',
    name: 'USB-A to USB-C Adapter',
    shortDescription: 'Tiny adapter for older chargers.',
    longDescription:
      'Handy adapter to convert legacy USB-A chargers and cables to USB-C. Ideal for travel and adapters on the go.',
    price: 3.99,
    compareAtPrice: 6.99,
    category: 'Adapters',
    image: 'https://picsum.photos/seed/adapter-p11/800/600',
    badge: ''
  },
  {
    id: 'p12',
    name: 'Over-Ear Comfort Headphones',
    shortDescription: 'Plush, over-ear wired headphones.',
    longDescription:
      'Comfortable over-ear headphones with clear audio, a soft headband and a detachable cable. Great for long listening sessions.',
    price: 29.99,
    compareAtPrice: 49.99,
    category: 'Headphones',
    image: 'https://picsum.photos/seed/headphones-p12/800/600',
    badge: 'New'
  }
]

export default products
