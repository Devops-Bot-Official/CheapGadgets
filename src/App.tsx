import React, { useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Accessories from './pages/Accessories'
import ProductPage from './pages/Product'
import CartPage from './pages/Cart'
import CheckoutPage from './pages/Checkout'
import About from './pages/About'
import Terms from './pages/Terms'
import NotFound from './pages/NotFound'
import OrderConfirmation from './pages/OrderConfirmation'

export default function App(): JSX.Element {
  const [lang, setLang] = useState<'en' | 'de'>(() => {
    try {
      const raw = localStorage.getItem('demo_store_lang')
      return raw === 'de' ? 'de' : 'en'
    } catch (e) {
      return 'en'
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem('demo_store_lang', lang)
    } catch (e) {
      // ignore
    }
  }, [lang])

  const location = useLocation()

  // Scroll to top on route change so navigation feels correct when
  // clicking top nav links like "Accessories".
  useEffect(() => {
    // A small timeout helps when the new route renders content that may
    // change the scroll height; it's safe and keeps behavior predictable.
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
  }, [location.pathname])

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white">
      <Header currentLang={lang} setLang={setLang} />

      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/accessories" element={<Accessories />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/order-confirmation" element={<OrderConfirmation />} />
          <Route path="/about" element={<About />} />
          <Route path="/terms" element={<Terms />} />

          {/* Fallback route for unknown pages */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>

      <Footer />
    </div>
  )
}
