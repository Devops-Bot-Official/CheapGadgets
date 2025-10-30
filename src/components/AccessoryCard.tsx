import React from 'react'
import { Link } from 'react-router-dom'
import { Tag } from 'lucide-react'
import type { Product } from '../data/accessories'

interface AccessoryCardProps {
  product: Product
}

function formatCurrency(amount: number | undefined, currency = 'USD') {
  if (amount == null) return ''
  try {
    return new Intl.NumberFormat(undefined, { style: 'currency', currency }).format(amount)
  } catch (e) {
    return `${currency} ${amount.toFixed(2)}`
  }
}

export default function AccessoryCard({ product }: AccessoryCardProps) {
  // Use title if present for main headline; fallback to name
  const headline = product.title || product.name

  // Provide a reliable placeholder image when product.image is missing
  const imageSrc = product.image || `https://picsum.photos/seed/product-${product.id}/800/600`

  return (
    <article className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-150 overflow-hidden">
      <Link to={`/product/${product.id}`} className="block">
        <div className="w-full h-44 sm:h-56 bg-gray-100 dark:bg-gray-700">
          <img
            src={imageSrc}
            alt={`${headline} — accessory`}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
        <div className="p-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white line-clamp-2">{headline}</h3>
            <div className="text-sm text-slate-500 dark:text-slate-300">{formatCurrency(product.price, product.currency)}</div>
          </div>

          <div className="mt-2 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-300">
              {product.tags && product.tags.length > 0 ? (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-slate-100 dark:bg-slate-700 rounded-full">
                  <Tag className="w-3 h-3" />
                  <span>{product.tags[0]}</span>
                </span>
              ) : (
                <span className="text-xs text-slate-400">{product.category || 'Accessory'}</span>
              )}
            </div>

            <div className="text-xs text-slate-400">{product.material || '—'}</div>
          </div>
        </div>
      </Link>
    </article>
  )
}
