import { useCallback, useEffect, useRef, useState } from 'react'
import type { Product } from '../data/accessories'

export interface PaginatedResult {
  items: Product[]
  total: number
}

export default function usePaginatedFetch(
  endpoint = '/api/accessories',
  pageSizeInitial = 9
) {
  const [page, setPage] = useState<number>(1)
  const [pageSize, setPageSize] = useState<number>(pageSizeInitial)
  const [items, setItems] = useState<Product[]>([])
  const [total, setTotal] = useState<number>(0)
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)
  const [fetchedAll, setFetchedAll] = useState<boolean>(false)

  const abortRef = useRef<AbortController | null>(null)

  const fetchPage = useCallback(
    async (p: number = 1, q?: string) => {
      setLoading(true)
      setError(null)

      try {
        abortRef.current?.abort()
        const ac = new AbortController()
        abortRef.current = ac

        const params = new URLSearchParams()
        params.set('page', String(p))
        params.set('pageSize', String(pageSize))
        if (q) params.set('q', q)

        const url = `${endpoint}?${params.toString()}`
        const res = await fetch(url, { signal: ac.signal })
        if (!res.ok) throw new Error(`Failed to fetch: ${res.status}`)
        const json: PaginatedResult = await res.json()

        setItems(json.items || [])
        setTotal(typeof json.total === 'number' ? json.total : (json.items || []).length)
        setPage(p)
        setFetchedAll(false)
      } catch (e: any) {
        if (e?.name === 'AbortError') return
        setError(e?.message || 'Unknown error')
      } finally {
        setLoading(false)
      }
    },
    [endpoint, pageSize]
  )

  const fetchAll = useCallback(async (q?: string) => {
    setLoading(true)
    setError(null)
    setFetchedAll(false)

    try {
      abortRef.current?.abort()
      const ac = new AbortController()
      abortRef.current = ac

      // First request to get total
      const firstParams = new URLSearchParams()
      firstParams.set('page', '1')
      firstParams.set('pageSize', String(pageSize))
      if (q) firstParams.set('q', q)

      const firstRes = await fetch(`${endpoint}?${firstParams.toString()}`, { signal: ac.signal })
      if (!firstRes.ok) throw new Error(`Failed to fetch: ${firstRes.status}`)
      const firstJson: PaginatedResult = await firstRes.json()
      const totalItems = firstJson.total ?? (firstJson.items?.length ?? 0)

      const pages = Math.max(1, Math.ceil(totalItems / pageSize))
      const allItems: Product[] = []
      allItems.push(...(firstJson.items || []))

      // Fetch remaining pages sequentially to avoid hammering
      for (let p = 2; p <= pages; p++) {
        const params = new URLSearchParams()
        params.set('page', String(p))
        params.set('pageSize', String(pageSize))
        if (q) params.set('q', q)

        const res = await fetch(`${endpoint}?${params.toString()}`, { signal: ac.signal })
        if (!res.ok) throw new Error(`Failed to fetch page ${p}: ${res.status}`)
        const json: PaginatedResult = await res.json()
        allItems.push(...(json.items || []))
      }

      setItems(allItems)
      setTotal(allItems.length)
      setPage(1)
      setFetchedAll(true)
    } catch (e: any) {
      if (e?.name === 'AbortError') return
      setError(e?.message || 'Unknown error')
    } finally {
      setLoading(false)
    }
  }, [endpoint, pageSize])

  useEffect(() => {
    // initial fetch
    fetchPage(1)
    return () => abortRef.current?.abort()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const totalPages = Math.max(1, Math.ceil(total / pageSize))

  return {
    items,
    total,
    page,
    pageSize,
    totalPages,
    setPage,
    setPageSize,
    loading,
    error,
    fetchPage,
    fetchAll,
    fetchedAll,
  }
}
