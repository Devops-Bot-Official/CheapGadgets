import React from 'react'
import { Link } from 'react-router-dom'
import useCart from '../hooks/useCart'
import products from '../data/products'
import { formatCurrency } from '../utils/format'

export default function CartDrawer() {
  const { items, update, remove, subtotal } = useCart()

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow p-4 w-full max-w-md">
      <h3 className="text-lg font-bold">Cart</h3>

      {items.length === 0 ? (
        <div className="py-6 text-gray-500">Your cart is empty.</div>
      ) : (
        <div className="mt-4 space-y-4">
          {items.map((item) => {
            const p = products.find((x) => x.id === item.productId)
            if (!p) return null

            return (
              <div key={item.productId} className="flex items-center gap-3">
                <img
                  src={p.image}
                  alt={`${p.name} — ${p.category}`}
                  className="w-16 h-16 object-cover rounded"
                  loading="lazy"
                />

                <div className="flex-1">
                  <div className="font-semibold text-sm">{p.name}</div>
                  <div className="text-xs text-gray-500">{formatCurrency(p.price)}</div>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    aria-label={`Quantity for ${p.name}`}
                    min={1}
                    value={item.quantity}
                    onChange={(e) => {
                      const q = Math.max(1, Number(e.target.value) || 1)
                      update(item.productId, q)
                    }}
                    className="w-16 text-sm p-1 border rounded"
                  />

                  <button
                    onClick={() => remove(item.productId)}
                    className="text-sm text-red-500 hover:underline"
                    aria-label={`Remove ${p.name} from cart`}
                  >
                    Remove
                  </button>
                </div>
              </div>
            )
          })}

          <div className="border-t pt-4 flex items-center justify-between">
            <div className="text-sm text-gray-600">Subtotal</div>
            <div className="text-sm font-bold">{formatCurrency(subtotal)}</div>
          </div>

          <div className="flex gap-2">
            <Link to="/checkout" className="flex-1 text-center bg-slate-900 text-white py-2 rounded-md">Checkout</Link>
            <Link to="/cart" className="flex-1 text-center border py-2 rounded-md">View Cart</Link>
          </div>
        </div>
      )}
    </div>
  )
}
