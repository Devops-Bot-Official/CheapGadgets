import React from 'react'
import { Link } from 'react-router-dom'
import { Product } from '../types'
import { formatCurrency } from '../utils/format'

interface Props {
  product: Product
  onAdd?: (id: string) => void
}

export default function ProductCard({ product, onAdd }: Props) {
  return (
    <article className="bg-white dark:bg-gray-800 rounded-2xl shadow p-4 flex flex-col" aria-labelledby={`product-${product.id}`}>
      <div className="relative overflow-hidden rounded-lg h-48 flex items-center justify-center bg-gray-100">
        <img
          src={product.image}
          alt={`${product.name} — ${product.category}`}
          className="object-cover w-full h-full"
          loading="lazy"
        />
        {product.badge && (
          <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">{product.badge}</div>
        )}
      </div>

      <div className="mt-3 flex-1 flex flex-col">
        <Link
          to={`/product/${product.id}`}
          id={`product-${product.id}`}
          className="text-sm font-semibold text-slate-900 dark:text-white hover:underline"
        >
          {product.name}
        </Link>

        <p className="text-xs text-gray-500 mt-1 line-clamp-2">{product.shortDescription}</p>

        <div className="mt-3 flex items-end justify-between gap-4">
          <div>
            <div className="text-sm font-bold text-slate-900 dark:text-white">{formatCurrency(product.price)}</div>
            {product.compareAtPrice && product.compareAtPrice > product.price && (
              <div className="text-xs text-gray-400 line-through">{formatCurrency(product.compareAtPrice)}</div>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onAdd && onAdd(product.id)}
              className="text-sm bg-slate-900 text-white px-3 py-1 rounded-md hover:bg-slate-800 dark:bg-white dark:text-slate-900"
              aria-label={`Add ${product.name} to cart`}
            >
              Add
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}
