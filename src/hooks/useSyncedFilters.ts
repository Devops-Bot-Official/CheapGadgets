import { useCallback, useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import useDebounce from './useDebounce'
import type { FiltersState } from '../components/Filters'

// Default shape matching FiltersState interface from components/Filters
const DEFAULT_FILTERS: FiltersState = {
  search: '',
  material: undefined,
  category: undefined,
  minPrice: null,
  maxPrice: null,
  tags: [],
  searchAll: false,
}

function parseBoolean(value: string | null): boolean {
  if (!value) return false
  return value === '1' || value === 'true' || value === 'yes'
}

function parseNumber(value: string | null): number | null {
  if (value === null || value === undefined) return null
  const n = parseFloat(value)
  return Number.isFinite(n) ? n : null
}

function parseTags(value: string | null): string[] {
  if (!value) return []
  return value
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
}

function filtersFromSearch(search: string): Partial<FiltersState> {
  const params = new URLSearchParams(search)
  const out: Partial<FiltersState> = {}

  const s = params.get('search')
  if (s !== null) out.search = s

  const material = params.get('material')
  if (material !== null) out.material = material || undefined

  const category = params.get('category')
  if (category !== null) out.category = category || undefined

  const minPrice = params.get('minPrice')
  if (minPrice !== null) out.minPrice = parseNumber(minPrice)

  const maxPrice = params.get('maxPrice')
  if (maxPrice !== null) out.maxPrice = parseNumber(maxPrice)

  const tags = params.get('tags')
  if (tags !== null) out.tags = parseTags(tags)

  const searchAll = params.get('searchAll')
  if (searchAll !== null) out.searchAll = parseBoolean(searchAll)

  return out
}

function createSearchFromFilters(filters: FiltersState): string {
  const params = new URLSearchParams()

  if (filters.search && filters.search.trim() !== '') {
    params.set('search', filters.search.trim())
  }

  if (filters.material !== undefined && filters.material !== '') {
    params.set('material', String(filters.material))
  }

  if (filters.category !== undefined && filters.category !== '') {
    params.set('category', String(filters.category))
  }

  if (filters.minPrice !== null && filters.minPrice !== undefined) {
    params.set('minPrice', String(filters.minPrice))
  }

  if (filters.maxPrice !== null && filters.maxPrice !== undefined) {
    params.set('maxPrice', String(filters.maxPrice))
  }

  if (Array.isArray(filters.tags) && filters.tags.length > 0) {
    // keep deterministic order for equality checks
    const sorted = [...filters.tags].filter(Boolean).map(String)
    params.set('tags', sorted.join(','))
  }

  if (filters.searchAll) {
    params.set('searchAll', '1')
  }

  return params.toString()
}

function normalizeForCompare(filters: FiltersState): string {
  // Create a stable, minimal representation used for equality checks
  // We avoid JSON.stringify directly on arrays that might be in different orders
  const normalized = {
    search: (filters.search || '').trim(),
    material: filters.material || undefined,
    category: filters.category || undefined,
    minPrice: filters.minPrice === null ? null : filters.minPrice,
    maxPrice: filters.maxPrice === null ? null : filters.maxPrice,
    tags: Array.isArray(filters.tags) ? [...filters.tags].filter(Boolean).sort() : [],
    searchAll: !!filters.searchAll,
  }
  return JSON.stringify(normalized)
}

export default function useSyncedFilters(
  initial: Partial<FiltersState> = {},
  debounceMs = 300
) {
  const location = useLocation()
  const navigate = useNavigate()

  // Build initial state from defaults -> provided initial -> URL params (URL wins)
  const fromUrl = filtersFromSearch(location.search)
  const mergedInitial: FiltersState = {
    ...DEFAULT_FILTERS,
    ...initial,
    ...fromUrl,
  }

  const [filters, setFiltersState] = useState<FiltersState>(mergedInitial)

  // Debounced filters used to avoid updating URL too frequently
  const debouncedFilters = useDebounce<FiltersState>(filters, debounceMs)

  // Keep track of last synced representation to avoid redundant replace calls
  const lastSyncedRef = useRef<string | null>(null)

  // Sync debounced filters to URL (history.replace)
  useEffect(() => {
    const toSearch = createSearchFromFilters(debouncedFilters)
    const currentKey = toSearch

    if (currentKey === lastSyncedRef.current) {
      // nothing changed compared to last time we wrote
      return
    }

    // Build destination URL preserving pathname
    const pathname = location.pathname
    const dest = toSearch ? `${pathname}?${toSearch}` : pathname

    // Replace history entry instead of pushing
    navigate(dest, { replace: true })

    lastSyncedRef.current = currentKey
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedFilters, navigate, location.pathname])

  // When location.search changes (user used back/forward or external change), update filters
  useEffect(() => {
    const parsed = filtersFromSearch(location.search)
    const merged: FiltersState = {
      ...DEFAULT_FILTERS,
      ...initial,
      ...parsed,
    }

    const currentNormalized = normalizeForCompare(filters)
    const newNormalized = normalizeForCompare(merged)

    if (currentNormalized !== newNormalized) {
      lastSyncedRef.current = createSearchFromFilters(merged)
      setFiltersState(merged)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.search])

  const setFilters = useCallback(
    (updater: React.SetStateAction<FiltersState>) => {
      setFiltersState((prev) => {
        const next = typeof updater === 'function' ? (updater as (prev: FiltersState) => FiltersState)(prev) : updater
        return next
      })
    },
    []
  )

  const applyPreset = useCallback((preset: Partial<FiltersState>) => {
    setFiltersState((prev) => {
      const next: FiltersState = {
        ...prev,
        ...preset,
      }

      // Immediately sync to URL (replace). We update lastSyncedRef so debounced effect won't double-run
      const toSearch = createSearchFromFilters(next)
      const pathname = location.pathname
      const dest = toSearch ? `${pathname}?${toSearch}` : pathname
      navigate(dest, { replace: true })
      lastSyncedRef.current = toSearch

      return next
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return {
    filters,
    setFilters,
    applyPreset,
  }
}
