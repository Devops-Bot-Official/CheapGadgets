import React, { useEffect, useMemo, useState } from 'react'
import { Search, Filter as FilterIcon } from 'lucide-react'
import useDebounce from '../hooks/useDebounce'
import type { Product } from '../data/accessories'

export interface FiltersState {
  search: string
  material?: string
  category?: string
  minPrice?: number | null
  maxPrice?: number | null
  tags: string[]
  searchAll: boolean
}

interface FiltersProps {
  availableMaterials?: string[]
  availableCategories?: string[]
  availableTags?: string[]
  initial?: Partial<FiltersState>
  onChange: (s: FiltersState) => void
}

export default function Filters({
  availableMaterials = [],
  availableCategories = [],
  availableTags = [],
  initial = {},
  onChange,
}: FiltersProps) {
  const [search, setSearch] = useState<string>(initial.search || '')
  const [material, setMaterial] = useState<string | undefined>(initial.material)
  const [category, setCategory] = useState<string | undefined>(initial.category)
  const [minPrice, setMinPrice] = useState<string>(
    initial.minPrice != null ? String(initial.minPrice) : ''
  )
  const [maxPrice, setMaxPrice] = useState<string>(
    initial.maxPrice != null ? String(initial.maxPrice) : ''
  )
  const [tags, setTags] = useState<string[]>(initial.tags || [])
  const [searchAll, setSearchAll] = useState<boolean>(initial.searchAll || false)

  const debouncedSearch = useDebounce(search, 350)

  useEffect(() => {
    const payload: FiltersState = {
      search: debouncedSearch,
      material,
      category,
      minPrice: minPrice === '' ? null : Number(minPrice),
      maxPrice: maxPrice === '' ? null : Number(maxPrice),
      tags,
      searchAll,
    }

    onChange(payload)
  }, [debouncedSearch, material, category, minPrice, maxPrice, tags, searchAll, onChange])

  const toggleTag = (t: string) => {
    setTags((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]))
  }

  const clearFilters = () => {
    setSearch('')
    setMaterial(undefined)
    setCategory(undefined)
    setMinPrice('')
    setMaxPrice('')
    setTags([])
    setSearchAll(false)
  }

  const hasActive = useMemo(() => {
    return (
      search !== '' ||
      !!material ||
      !!category ||
      minPrice !== '' ||
      maxPrice !== '' ||
      tags.length > 0 ||
      searchAll
    )
  }, [search, material, category, minPrice, maxPrice, tags, searchAll])

  return (
    <aside className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-4">
      <div className="flex items-center gap-2 mb-3">
        <Search className="w-4 h-4 text-gray-500" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search accessories..."
          className="w-full bg-transparent outline-none text-sm placeholder-gray-400 text-gray-900 dark:text-gray-100"
        />
        <button
          onClick={() => setSearchAll((s) => !s)}
          className={`flex items-center gap-2 text-xs px-2 py-1 rounded ${searchAll ? 'bg-slate-700 text-white' : 'bg-slate-100 text-slate-700 dark:bg-gray-700 dark:text-gray-200'}`}
          title="Toggle search-all (may be slow for very large catalogs)">
          <FilterIcon className="w-4 h-4" />
          <span>{searchAll ? 'Search all' : 'Page only'}</span>
        </button>
      </div>

      <div className="space-y-3">
        <div>
          <label className="block text-xs text-gray-500 mb-1">Material</label>
          <select
            value={material ?? ''}
            onChange={(e) => setMaterial(e.target.value || undefined)}
            className="w-full bg-slate-50 dark:bg-gray-700 text-sm p-2 rounded">
            <option value="">Any</option>
            {availableMaterials.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs text-gray-500 mb-1">Category</label>
          <select
            value={category ?? ''}
            onChange={(e) => setCategory(e.target.value || undefined)}
            className="w-full bg-slate-50 dark:bg-gray-700 text-sm p-2 rounded">
            <option value="">Any</option>
            {availableCategories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs text-gray-500 mb-1">Price range</label>
          <div className="flex gap-2">
            <input
              type="number"
              min={0}
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              placeholder="Min"
              className="w-1/2 bg-slate-50 dark:bg-gray-700 text-sm p-2 rounded"
            />
            <input
              type="number"
              min={0}
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              placeholder="Max"
              className="w-1/2 bg-slate-50 dark:bg-gray-700 text-sm p-2 rounded"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs text-gray-500 mb-2">Tags</label>
          <div className="flex flex-wrap gap-2">
            {availableTags.length === 0 && <div className="text-xs text-gray-400">No tags</div>}
            {availableTags.map((t) => (
              <button
                key={t}
                onClick={() => toggleTag(t)}
                className={`text-xs px-2 py-1 rounded ${tags.includes(t) ? 'bg-slate-700 text-white' : 'bg-slate-100 text-slate-700 dark:bg-gray-700 dark:text-gray-200'}`}>
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <button
            onClick={clearFilters}
            className="text-sm text-slate-600 dark:text-gray-300 underline">
            Clear
          </button>
          <div className="text-xs text-gray-500">{hasActive ? 'Filters active' : 'No filters'}</div>
        </div>
      </div>
    </aside>
  )
}
