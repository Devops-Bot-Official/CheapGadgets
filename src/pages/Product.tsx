import React from 'react'
import { useParams, Link } from 'react-router-dom'

export default function Product(): JSX.Element {
  const { id } = useParams<{ id: string }>()
  const productId = id ?? '1'
  const image = `https://picsum.photos/seed/product-${productId}/800/600`

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <img src={image} alt={`Product ${productId}`} className="w-full h-64 object-cover rounded-lg" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Accessory {productId}</h1>
            <p className="mt-2 text-gray-600 dark:text-gray-300">This is a demo product page. No real product data - placeholder content for demo purposes.</p>
            <div className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">$19.99</div>
            <div className="mt-6 flex gap-3">
              <Link to="/cart" className="inline-flex items-center px-4 py-2 rounded-lg bg-emerald-600 text-white">Add to cart</Link>
              <Link to="/shop" className="inline-flex items-center px-4 py-2 rounded-lg border">Back to shop</Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
