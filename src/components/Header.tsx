import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ShoppingCart } from 'lucide-react'
import useCart from '../hooks/useCart'
import LanguageToggle from './LanguageToggle'

interface HeaderProps {
  currentLang: 'en' | 'de'
  setLang: (l: 'en' | 'de') => void
}

export default function Header({ currentLang, setLang }: HeaderProps) {
  const cart = useCart()
  const navigate = useNavigate()

  const handleCartClick = () => {
    navigate('/cart')
  }

  return (
    <header className="bg-white dark:bg-gray-900 shadow-sm sticky top-0 z-30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-4">
            <Link to="/" className="text-2xl font-extrabold text-slate-900 dark:text-white">CheapGadgets</Link>

            <nav className="hidden md:flex gap-3 items-center text-sm">
              <Link to="/" className="text-gray-600 hover:text-gray-900 dark:text-gray-300">Home</Link>
              <Link to="/shop" className="text-gray-600 hover:text-gray-900 dark:text-gray-300">Shop</Link>
              <Link to="/accessories" className="text-gray-600 hover:text-gray-900 dark:text-gray-300">Accessories</Link>
              <Link to="/about" className="text-gray-600 hover:text-gray-900 dark:text-gray-300">About</Link>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <LanguageToggle current={currentLang} onChange={setLang} />
            </div>

            <button
              onClick={handleCartClick}
              aria-label="Open cart"
              className="relative inline-flex items-center justify-center h-10 w-10 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200"
            >
              <ShoppingCart className="h-5 w-5" />

              {cart.items.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-600 text-white text-[10px] font-bold rounded-full px-1.5 py-0.5">{cart.items.length}</span>
              )}
            </button>

            {/* Mobile menu toggle (placeholder: site may not have mobile menu implemented) */}
          </div>
        </div>
      </div>
    </header>
  )
}
