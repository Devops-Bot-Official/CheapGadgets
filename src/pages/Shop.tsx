import React from 'react'
import { Link } from 'react-router-dom'

export default function Shop(): JSX.Element {
  const items = Array.from({ length: 12 }).map((_, i) => ({
    id: i + 1,
    title: `Accessory ${i + 1}`,
    image: `https://picsum.photos/seed/shop-${i + 1}/800/600`,
    price: (7 + i * 3).toFixed(2)
  }))

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">Shop</h1>
      <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">Browse our catalog of demo accessories.</p>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {items.map((it) => (
          <article key={it.id} className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm overflow-hidden">
            <Link to={`/product/${it.id}`} className="block">
              <img src={it.image} alt={it.title} className="w-full h-44 object-cover" />
              <div className="p-4">
                <div className="font-medium text-slate-900 dark:text-white">{it.title}</div>
                <div className="mt-2 text-sm text-gray-600 dark:text-gray-300">${it.price}</div>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </main>
  )
}
