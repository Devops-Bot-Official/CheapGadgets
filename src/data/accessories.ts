export interface Product {
  id: string | number
  name: string
  title?: string
  category?: string
  material?: string
  price: number
  currency?: string
  tags?: string[]
  image?: string
  description?: string
}

// Seeded demo dataset (used as a local fallback when API is unavailable)
const accessories: Product[] = Array.from({ length: 12 }).map((_, i) => {
  const id = i + 1
  return {
    id,
    name: `Accessory ${id}`,
    title: id % 3 === 0 ? `Limited Edition Accessory ${id}` : undefined,
    category: ['Cables', 'Cases', 'Chargers', 'Adapters'][i % 4],
    material: ['Plastic', 'Aluminum', 'Silicone'][i % 3],
    price: Math.round((5 + Math.random() * 95) * 100) / 100,
    currency: 'USD',
    tags: id % 2 === 0 ? ['popular'] : ['new'],
    image: `https://picsum.photos/seed/product-${id}/800/600`,
    description: `This is a short description for accessory ${id}. A reliable, affordable accessory for everyday use.`,
  }
})

export default accessories
