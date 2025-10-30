import React from 'react'
import { Link } from 'react-router-dom'

const NotFoundPage: React.FC = () => {
  return (
    <div className="max-w-xl mx-auto text-center py-12">
      <h1 className="text-3xl font-bold">Page not found</h1>
      <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">We couldn't find the page you were looking for.</p>

      <div className="mt-6 flex items-center justify-center gap-3">
        <Link to="/" className="px-4 py-2 bg-white dark:bg-gray-800 rounded-lg shadow-sm text-sm">Go to Home</Link>
        <Link to="/" className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm">Browse shop</Link>
      </div>
    </div>
  )
}

export default NotFoundPage
