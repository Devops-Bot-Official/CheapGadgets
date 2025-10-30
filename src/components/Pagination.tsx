import React from 'react'

interface PaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (p: number) => void
}

function range(from: number, to: number) {
  const res = [] as number[]
  for (let i = from; i <= to; i++) res.push(i)
  return res
}

export default function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) return null

  const pages = [] as (number | '...')[]

  if (totalPages <= 7) {
    pages.push(...range(1, totalPages))
  } else {
    // show first, last, current +-1 and ellipses
    pages.push(1)
    if (currentPage > 3) pages.push('...')

    const start = Math.max(2, currentPage - 1)
    const end = Math.min(totalPages - 1, currentPage + 1)
    pages.push(...range(start, end))

    if (currentPage < totalPages - 2) pages.push('...')
    pages.push(totalPages)
  }

  return (
    <nav className="flex items-center justify-center mt-6" aria-label="Pagination">
      <button
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        className="px-3 py-1 rounded-md mr-2 bg-slate-100 dark:bg-gray-700 text-sm"
        disabled={currentPage === 1}
      >
        Prev
      </button>

      <div className="inline-flex items-center gap-2">
        {pages.map((p, i) =>
          p === '...' ? (
            <span key={`dots-${i}`} className="text-sm text-gray-400">...</span>
          ) : (
            <button
              key={p}
              onClick={() => onPageChange(p)}
              className={`px-3 py-1 rounded-md text-sm ${p === currentPage ? 'bg-slate-800 text-white' : 'bg-slate-100 dark:bg-gray-700'}`}>
              {p}
            </button>
          )
        )}
      </div>

      <button
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        className="px-3 py-1 rounded-md ml-2 bg-slate-100 dark:bg-gray-700 text-sm"
        disabled={currentPage === totalPages}
      >
        Next
      </button>
    </nav>
  )
}
