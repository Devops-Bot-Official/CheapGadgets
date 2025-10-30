import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound(): JSX.Element {
  return (
    <main className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm p-10 max-w-2xl text-center">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Page not found</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-300">We couldn't find the page you were looking for.</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link to="/" className="inline-flex items-center px-4 py-2 rounded-lg bg-sky-600 text-white">Go to Home</Link>
          <Link to="/shop" className="inline-flex items-center px-4 py-2 rounded-lg border">Browse shop</Link>
        </div>
      </div>
    </main>
  )
}
