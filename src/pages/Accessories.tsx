import React from 'react'
import AccessoryList from '../components/AccessoryList'
import type { Product } from '../data/accessories'

export default function Accessories(): JSX.Element {
  // This page renders the AccessoryList component. When items are not passed
  // in via props, AccessoryList will use the app's paginated fetch hook to
  // retrieve /api/accessories. The main purpose of this page is to provide
  // a dedicated route so the top nav link to "Accessories" does not 404.

  return (
    <main className="min-h-[60vh] max-w-6xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white">Accessories</h1>
        <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">Browse accessories and add them to your cart.</p>
      </div>

      <section>
        {/* AccessoryList will fetch remote items if none are supplied here */}
        <AccessoryList />
      </section>
    </main>
  )
}
