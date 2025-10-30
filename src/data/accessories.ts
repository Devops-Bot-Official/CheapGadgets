export interface Product {
  id: string
  name: string
  title?: string
  description?: string
  price: number
  image: string
  category: string
}

// Accessories dataset - only accessories here, with clear titles and accessory-specific images
const accessories: Product[] = [
  {
    id: 'a1',
    name: 'USB-C Charging Cable',
    title: 'Durable USB-C Fast Charger Cable',
    description: '1.5m braided USB-C cable for fast charging and data transfer.',
    price: 9.99,
    image: 'https://picsum.photos/seed/accessory-a1/800/600',
    category: 'accessory',
  },
  {
    id: 'a2',
    name: 'Magnetic Phone Mount',
    title: 'MagSafe-Compatible Magnetic Car Mount',
    description: 'Secure magnetic phone mount for dashboard and vents.',
    price: 14.99,
    image: 'https://picsum.photos/seed/accessory-a2/800/600',
    category: 'accessory',
  },
  {
    id: 'a3',
    name: 'Wireless Earbud Tips',
    title: 'Memory Foam Earbud Tips (3 pairs)',
    description: 'Comfortable memory foam tips to improve fit and sound isolation.',
    price: 6.5,
    image: 'https://picsum.photos/seed/accessory-a3/800/600',
    category: 'accessory',
  },
  {
    id: 'a4',
    name: 'Laptop Sleeve',
    title: '13-14 inch Protective Laptop Sleeve',
    description: 'Slim neoprene sleeve with soft lining and zipper.',
    price: 19.99,
    image: 'https://picsum.photos/seed/accessory-a4/800/600',
    category: 'accessory',
  },
  {
    id: 'a5',
    name: 'Bluetooth Tracker',
    title: 'Tile-like Bluetooth Item Tracker',
    description: 'Small Bluetooth tracker for keys, bags and more.',
    price: 12.99,
    image: 'https://picsum.photos/seed/accessory-a5/800/600',
    category: 'accessory',
  },
]

export default accessories
