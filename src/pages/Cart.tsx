import React from 'react'
import { Link } from 'react-router-dom'

export default function Cart(): JSX.Element {
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm p-6">
        <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">Your cart</h1>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">This demo does not implement checkout. Use the shop to explore pages.</p>
        <div className="mt-6">
          <Link to="/checkout" className="inline-flex items-center px-4 py-2 rounded-lg bg-sky-600 text-white">Proceed to checkout</Link>
        </div>
      </div>
    </main>
  )
}
