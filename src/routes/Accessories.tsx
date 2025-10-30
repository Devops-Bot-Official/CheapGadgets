import React, { useMemo } from 'react'
import accessories from '../data/accessories'
import AccessoryList from '../components/AccessoryList'
import { useSearchParams } from 'react-router-dom'
import { MagnifyingGlass } from 'lucide-react'

export default function Accessories() {
  // Query param search to filter accessories by title/name
  const [searchParams, setSearchParams] = useSearchParams()
  const q = searchParams.get('q') || ''

  // Ensure we only render items whose category is 'accessory'
  const filtered = useMemo(() => {
    const cleanedQ = q.trim().toLowerCase()
    return accessories.filter((p) => {
      // Defensive: confirm category is 'accessory'
      if (!p.category) return false
      if (p.category.toLowerCase() !== 'accessory') return false

      if (!cleanedQ) return true
      const hay = `${p.title || p.name} ${p.description || ''}`.toLowerCase()
      return hay.includes(cleanedQ)
    })
  }, [q])

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <header className="mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Accessories</h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">Showing accessories only. Each item includes a proper title and an accessory image.</p>
        </div>

        <div className="w-full sm:w-80">
          <label htmlFor="search" className="sr-only">Search accessories</label>
          <div className="flex items-center bg-white dark:bg-gray-800 rounded-lg shadow-sm px-3 py-2">
            <MagnifyingGlass className="w-4 h-4 text-gray-400" />
            <input
              id="search"
              type="search"
              value={q}
              onChange={(e) => {
                const val = e.target.value
                if (val) setSearchParams({ q: val })
                else setSearchParams({})
              }}
              placeholder="Search accessories..."
              className="ml-2 w-full bg-transparent outline-none text-sm text-gray-700 dark:text-gray-200"
            />
          </div>
        </div>
      </header>

      <main>
        <AccessoryList items={filtered} />
      </main>
    </div>
  )
}
