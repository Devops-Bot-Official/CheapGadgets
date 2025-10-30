import React, { useEffect, useMemo, useState } from 'react'
import AccessoryCard from './AccessoryCard'
import type { Product } from '../data/accessories'
import Filters, { FiltersState } from './Filters'
import Pagination from './Pagination'
import ErrorBanner from './ErrorBanner'

interface AccessoryListProps {
  items?: Product[]
  pageSize?: number
}

export default function AccessoryList({ items: itemsProp, pageSize = 9 }: AccessoryListProps) {
  // If items are supplied via props, component acts as a pure list + filters
  // Otherwise it fetches paginated data from the API and falls back to local data when the API is unavailable.

  const useRemote = !itemsProp

  const [remoteItems, setRemoteItems] = useState<Product[] | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Filters state used in either mode
  const [filters, setFilters] = useState<FiltersState>({
    search: '',
    material: undefined,
    category: undefined,
    minPrice: null,
    maxPrice: null,
    tags: [],
    searchAll: false,
  })

  // pagination state
  const [page, setPage] = useState(1)

  // Combine source items
  const sourceItems = useMemo(() => {
    if (itemsProp) return itemsProp
    return remoteItems || []
  }, [itemsProp, remoteItems])

  // Filtering logic (simple client-side filters)
  const filteredItems = useMemo(() => {
    const s = filters.search.trim().toLowerCase()
    return sourceItems.filter((p) => {
      if (s) {
        const hay = [p.name, p.title, p.category, p.material, ...(p.tags || [])].filter(Boolean).join(' ').toLowerCase()
        if (filters.searchAll) {
          if (!hay.includes(s)) return false
        } else {
          // match either name/title
          if (!p.name.toLowerCase().includes(s) && !(p.title || '').toLowerCase().includes(s)) return false
        }
      }

      if (filters.material && p.material !== filters.material) return false
      if (filters.category && p.category !== filters.category) return false
      if (filters.minPrice != null && p.price < filters.minPrice) return false
      if (filters.maxPrice != null && p.price > filters.maxPrice) return false
      if (filters.tags && filters.tags.length > 0) {
        if (!p.tags || !filters.tags.every((t) => p.tags!.includes(t))) return false
      }

      return true
    })
  }, [sourceItems, filters])

  const total = filteredItems.length
  const totalPages = Math.max(1, Math.ceil(total / pageSize))

  // Reset page when filters change
  useEffect(() => setPage(1), [filters])

  // Paged items for rendering
  const pagedItems = useMemo(() => {
    const start = (page - 1) * pageSize
    return filteredItems.slice(start, start + pageSize)
  }, [filteredItems, page, pageSize])

  useEffect(() => {
    if (!useRemote) return

    let mounted = true
    async function load() {
      setLoading(true)
      setError(null)
      try {
        const res = await fetch('/api/accessories')
        if (res.ok) {
          const json = await res.json()
          // Accept either raw array or { items: [...] }
          const data: Product[] = Array.isArray(json) ? json : json.items || []
          if (mounted) setRemoteItems(data)
        } else {
          // If the API returns 404, fallback to local dataset
          if (res.status === 404) {
            // dynamic import local fallback
            const mod = await import('../data/accessories')
            if (mounted) setRemoteItems(mod.default)
          } else {
            // other non-ok responses -> surface error
            const text = await res.text().catch(() => res.statusText || 'Fetch error')
            throw new Error(text || `Request failed (${res.status})`)
          }
        }
      } catch (e: any) {
        // Last resort: try local fallback if not already set
        try {
          const mod = await import('../data/accessories')
          if (mounted && (!remoteItems || remoteItems.length === 0)) {
            setRemoteItems(mod.default)
            setError(`Failed to load remote data: ${e?.message || 'unknown'}. Showing local demo data.`)
          }
        } catch (inner) {
          if (mounted) setError(e?.message || String(e))
        }
      } finally {
        if (mounted) setLoading(false)
      }
    }

    load()

    return () => {
      mounted = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [useRemote])

  // Retry handler to re-fetch remote data
  const handleRetry = () => {
    setRemoteItems(null)
    setError(null)
    setLoading(false)
    // Trigger effect by toggling a small state - simplest is to call fetch again directly
    if (useRemote) {
      ;(async () => {
        setLoading(true)
        setError(null)
        try {
          const res = await fetch('/api/accessories')
          if (res.ok) {
            const json = await res.json()
            const data: Product[] = Array.isArray(json) ? json : json.items || []
            setRemoteItems(data)
          } else if (res.status === 404) {
            const mod = await import('../data/accessories')
            setRemoteItems(mod.default)
            setError('API returned 404 — using local demo data')
          } else {
            const text = await res.text().catch(() => res.statusText || 'Fetch error')
            throw new Error(text || `Request failed (${res.status})`)
          }
        } catch (e: any) {
          setError(e?.message || String(e))
        } finally {
          setLoading(false)
        }
      })()
    }
  }

  return (
    <section>
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 md:gap-6 mb-6">
        <div className="flex-1">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Accessories</h2>
          <p className="text-sm text-slate-500 dark:text-slate-300 mt-1">Browse our curated selection of accessories.</p>
        </div>

        <div className="w-full md:w-80">
          <Filters
            initial={{
              search: '',
              material: undefined,
              category: undefined,
              minPrice: null,
              maxPrice: null,
              tags: [],
              searchAll: false,
            }}
            onChange={(s) => setFilters(s)}
            availableMaterials={Array.from(new Set((sourceItems || []).map((i) => i.material).filter(Boolean)) as string[])}
            availableCategories={Array.from(new Set((sourceItems || []).map((i) => i.category).filter(Boolean)) as string[])}
            availableTags={Array.from(new Set((sourceItems || []).flatMap((i) => i.tags || []).filter(Boolean)) as string[])}
          />
        </div>
      </div>

      {error ? (
        <div className="mb-4">
          <ErrorBanner title="Failed to fetch accessories" message={error} onRetry={handleRetry} />
        </div>
      ) : null}

      {loading && (!remoteItems || remoteItems.length === 0) ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: pageSize }).map((_, i) => (
            <div key={i} className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-4 animate-pulse h-56" />
          ))}
        </div>
      ) : (
        <>
          {pagedItems.length === 0 ? (
            <div className="py-12 flex flex-col items-center justify-center rounded-2xl bg-white dark:bg-gray-800 shadow-sm">
              <img src={`https://picsum.photos/seed/accessories-empty/800/400`} alt="No accessories" className="w-full max-w-xl object-cover rounded-lg mb-6" />
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">No accessories found</h3>
              <p className="text-sm text-slate-500 dark:text-slate-300 mt-2">Try adjusting filters or search to find what you're looking for.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {pagedItems.map((p) => (
                <AccessoryCard key={p.id} product={p} />
              ))}
            </div>
          )}

          <div className="mt-6">
            <Pagination currentPage={page} totalPages={totalPages} onPageChange={(p) => setPage(p)} />
          </div>
        </>
      )}
    </section>
  )
}
