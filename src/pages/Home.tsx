import React from 'react'
import { Link } from 'react-router-dom'

export default function Home(): JSX.Element {
  const sampleProducts = Array.from({ length: 6 }).map((_, i) => ({
    id: i + 1,
    name: `Accessory ${i + 1}`,
    price: (9 + i * 5).toFixed(2),
    image: `https://picsum.photos/seed/product-${i + 1}/800/600`
  }))

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <section className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm p-6">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="flex-1">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">CheapGadgets</h1>
            <p className="mt-2 text-gray-600 dark:text-gray-300">Affordable accessories demo shop. Explore our curated selection of budget-friendly tech add-ons.</p>
            <div className="mt-4 flex gap-3">
              <Link to="/shop" className="inline-flex items-center px-4 py-2 rounded-lg bg-sky-600 text-white hover:bg-sky-700">Shop Now</Link>
              <Link to="/about" className="inline-flex items-center px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 text-sm">Learn more</Link>
            </div>
          </div>
          <div className="w-full md:w-1/3">
            <img src="https://picsum.photos/seed/home-hero/800/600" alt="Cheap gadgets hero" className="w-full h-48 object-cover rounded-xl" />
          </div>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Featured products</h2>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {sampleProducts.map((p) => (
            <article key={p.id} className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm overflow-hidden">
              <Link to={`/product/${p.id}`} className="block">
                <img src={p.image} alt={p.name} className="w-full h-44 object-cover" />
                <div className="p-4">
                  <div className="font-medium text-slate-900 dark:text-white">{p.name}</div>
                  <div className="mt-2 text-sm text-gray-600 dark:text-gray-300">From ${p.price}</div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
