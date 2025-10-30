import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import HomePage from './pages/Home'
import ContactPage from './pages/Contact'
import NotFoundPage from './pages/NotFound'
import Footer from './components/Footer'

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col dark:bg-gray-900 dark:text-gray-100">
      <header className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="container py-4 flex items-center justify-between">
          <Link to="/" className="text-lg font-semibold tracking-tight">
            My Shop
          </Link>
          <nav className="space-x-4">
            <Link to="/" className="text-sm text-gray-600 dark:text-gray-300 hover:underline">Home</Link>
            <Link to="/contact" className="text-sm text-gray-600 dark:text-gray-300 hover:underline">Contact</Link>
          </nav>
        </div>
      </header>

      <main className="flex-1 container py-8">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
    </div>
  )
}

export default App
