import React from 'react'
import { Link } from 'react-router-dom'
import { Mail } from 'lucide-react'

interface FooterProps {
  className?: string
}

const Footer: React.FC<FooterProps> = ({ className = '' }) => {
  return (
    <footer className={`bg-white dark:bg-gray-800 border-t dark:border-gray-700 ${className}`}>
      <div className="container py-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <img
            src="https://ui-avatars.com/api/?name=Shop&size=200"
            alt="Shop avatar"
            className="w-10 h-10 rounded-lg"
          />
          <div>
            <div className="font-semibold">My Shop</div>
            <div className="text-xs text-gray-600 dark:text-gray-300">Quality goods, delivered</div>
          </div>
        </div>

        <nav className="flex items-center gap-4">
          <Link to="/" className="text-sm text-gray-600 dark:text-gray-300 hover:underline">Home</Link>
          <Link to="/contact" className="text-sm text-gray-600 dark:text-gray-300 hover:underline">Contact</Link>
          <a href="mailto:support@example.com" className="text-sm text-gray-600 dark:text-gray-300 flex items-center gap-2 hover:underline">
            <Mail size={14} /> <span>support@example.com</span>
          </a>
        </nav>

        <div className="text-xs text-gray-500 dark:text-gray-400">© {new Date().getFullYear()} My Shop</div>
      </div>
    </footer>
  )
}

export default Footer
