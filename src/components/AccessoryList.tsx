import React, { useCallback, useMemo, useState } from 'react'
import AccessoryCard from './AccessoryCard'
import type { Product } from '../data/accessories'
import Filters, { FiltersState } from './Filters'
import usePaginatedFetch from '../hooks/usePaginatedFetch'
import Pagination from './Pagination'

interface AccessoryListProps {
  items?: Product[]
}

export default function AccessoryList({ items: itemsProp }: AccessoryListProps) {
  // If items are supplied via props, component acts as a pure list + filters
  // Otherwise it fetches paginated data from the API using usePaginatedFetch

  const useRemote = !itemsProp

  const {
    items: fetchedItems,
    total,
    page,
    totalPages,
    setPage,
    loading,
    error,
    fetchAll,
    fetchedAll,
  } = usePaginatedFetch('/api/accessories', 9)

  const [filters, setFilters] = useState<FiltersState>({
    search: '',
    material: undefined,
    category: undefined,
    minPrice: null,
    maxPrice: null,
    tags: [],
    searchAll: false,
  })

  const onFiltersChange = useCallback((f: FiltersState) => {
    setFilters(f)
    // If user toggled searchAll, trigger fetchAll when using remote data
    if (useRemote && f.searchAll) {
      // fetchAll includes all pages and sets fetchedAll flag
      // show a warning is handled by UI (outside) - here we call fetchAll
      fetchAll(f.search || undefined)
    }
  }, [useRemote, fetchAll])

  // Determine which dataset to filter: prop items OR fetched items. If remote & searchAll fetchedAll is true we will filter the fetched all items.
  const baseItems = useRemote ? fetchedItems : (itemsProp || [])

  const availableMaterials = useMemo(() => {
    const set = new Set<string>()
    baseItems.forEach((i) => i.material && set.add(i.material))
    return Array.from(set).sort()
  }, [baseItems])

  const availableCategories = useMemo(() => {
    const set = new Set<string>()
    baseItems.forEach((i) => i.category && set.add(i.category))
    return Array.from(set).sort()
  }, [baseItems])

  const availableTags = useMemo(() => {
    const set = new Set<string>()
    baseItems.forEach((i) => i.tags?.forEach((t) => set.add(t)))
    return Array.from(set).sort()
  }, [baseItems])

  const applyFilters = useCallback((list: Product[]) => {
    const s = (filters.search || '').trim().toLowerCase()
    return list.filter((p) => {
      if (filters.material && p.material !== filters.material) return false
      if (filters.category && p.category !== filters.category) return false
      if (filters.minPrice != null && typeof filters.minPrice === 'number') {
        if ((p.price ?? 0) < filters.minPrice) return false
      }
      if (filters.maxPrice != null && typeof filters.maxPrice === 'number') {
        if ((p.price ?? 0) > filters.maxPrice) return false
      }
      if (filters.tags && filters.tags.length > 0) {
        const hasAll = filters.tags.every((t) => (p.tags || []).includes(t))
        if (!hasAll) return false
      }
      if (s) {
        const hay = `${p.name || ''} ${p.title || ''} ${p.description || ''}`.toLowerCase()
        if (!hay.includes(s)) return false
      }
      return true
    })
  }, [filters])

  const filteredItems = useMemo(() => applyFilters(baseItems), [baseItems, applyFilters])

  // When using remote paginated mode and not searchAll we only show the filtered items for the current page (already loaded in fetchedItems)
  // When searchAll & fetchedAll true we show filteredItems across all items
  const displayedItems = filteredItems

  if (!displayedItems || displayedItems.length === 0) {
    return (
      <div className="py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="col-span-1">
            <Filters
              availableMaterials={availableMaterials}
              availableCategories={availableCategories}
              availableTags={availableTags}
              initial={filters}
              onChange={onFiltersChange}
            />
          </div>
          <div className="col-span-3 bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-6 text-center text-gray-500 dark:text-gray-300">
            {loading ? 'Loading accessories...' : (error ? `Error: ${error}` : 'No accessories found.')}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="col-span-1">
          <Filters
            availableMaterials={availableMaterials}
            availableCategories={availableCategories}
            availableTags={availableTags}
            initial={filters}
            onChange={onFiltersChange}
          />
        </div>

        <div className="col-span-3">
          {useRemote && filters.searchAll && !fetchedAll && (
            <div className="mb-4 p-3 rounded-md bg-yellow-50 text-yellow-700 dark:bg-yellow-900/40">
              Search-all is enabled — fetching all pages may be slow for large catalogs. Results will be filtered client-side once loaded.
            </div>
          )}

          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {displayedItems.map((p) => (
              <AccessoryCard key={p.id} product={p} />
            ))}
          </section>

          <div className="mt-6">
            {/* Show pagination only when using remote paginated mode and not in fetchedAll searchAll mode */}
            {useRemote && !filters.searchAll && (
              <Pagination currentPage={page} totalPages={Math.max(1, Math.ceil((total ?? fetchedItems.length) / 9))} onPageChange={(p) => setPage(p)} />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
