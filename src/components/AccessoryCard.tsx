import React from 'react'
import { Link } from 'react-router-dom'
import { Tag } from 'lucide-react'
import type { Product } from '../data/accessories'

interface AccessoryCardProps {
  product: Product
}

export default function AccessoryCard({ product }: AccessoryCardProps) {
  // Use title if present for main headline; fallback to name
  const headline = product.title || product.name

  return (
    <article className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-150 overflow-hidden">
      <Link to={`/product/${product.id}`} className="block">
        <div className="w-full h-44 sm:h-56 bg-gray-100 dark:bg-gray-700">
          <img
            src={product.image}
            alt={`${headline} — accessory`}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
        <div className="p-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white truncate">{headline}</h3>
            <span className="inline-flex items-center gap-1 text-xs text-gray-500 dark:text-gray-300">
              <Tag className="w-4 h-4" />
              <span className="capitalize">{product.category}</span>
            </span>
          </div>
          {product.description ? (
            <p className="mt-2 text-xs text-gray-600 dark:text-gray-300 line-clamp-2">{product.description}</p>
          ) : null}
          <div className="mt-3 flex items-center justify-between">
            <div className="text-sm font-bold text-slate-900 dark:text-white">${product.price.toFixed(2)}</div>
            <div className="text-xs text-gray-500 dark:text-gray-300">ID: {product.id}</div>
          </div>
        </div>
      </Link>
    </article>
  )
}
