import React from 'react'
import { Link } from 'react-router-dom'

const HomePage: React.FC = () => {
  return (
    <div className="space-y-6">
      <section className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm">
        <h1 className="text-2xl font-semibold">Welcome to the shop</h1>
        <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">This is a demo home page. Use the footer link to open the Contact page.</p>
        <div className="mt-4">
          <Link to="/contact" className="inline-block px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700">Contact Us</Link>
        </div>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm">
          <h2 className="font-medium">Feature</h2>
          <p className="text-sm text-gray-600 dark:text-gray-300">Example feature card.</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm">
          <h2 className="font-medium">Another feature</h2>
          <p className="text-sm text-gray-600 dark:text-gray-300">More info here.</p>
        </div>
      </section>
    </div>
  )
}

export default HomePage
