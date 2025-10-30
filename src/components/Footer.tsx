import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="mt-12 bg-white dark:bg-gray-900 border-t">
      <div className="max-w-6xl mx-auto px-4 py-8 text-sm text-gray-600 dark:text-gray-300">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="font-bold text-gray-900 dark:text-white">CheapGadgets</div>
            <div className="text-xs mt-1">Affordable accessories demo shop</div>
          </div>
          <div className="flex gap-4">
            <Link to="/terms" className="hover:underline">Impressum</Link>
            <Link to="/contact" className="hover:underline">Contact</Link>
          </div>
        </div>
        <div className="mt-4 text-xs text-gray-500">This is a demo storefront. No real payments are processed.</div>
      </div>
    </footer>
  )
}
