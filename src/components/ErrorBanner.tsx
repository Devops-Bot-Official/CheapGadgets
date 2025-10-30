import React from 'react'
import { AlertTriangle } from 'lucide-react'

interface ErrorBannerProps {
  title?: string
  message?: string
  onRetry?: () => void
}

export default function ErrorBanner({ title = 'Something went wrong', message, onRetry }: ErrorBannerProps) {
  return (
    <div className="w-full bg-red-50 dark:bg-red-900/40 border border-red-200 dark:border-red-800 rounded-2xl p-4 flex items-start gap-3">
      <div className="text-red-600 dark:text-red-300 mt-1">
        <AlertTriangle className="h-5 w-5" />
      </div>

      <div className="flex-1">
        <p className="text-sm font-semibold text-red-800 dark:text-red-100">{title}</p>
        {message ? (
          <p className="text-sm text-red-700 dark:text-red-200 mt-1">{message}</p>
        ) : null}
      </div>

      {onRetry ? (
        <div>
          <button
            onClick={onRetry}
            className="text-sm font-medium text-red-700 dark:text-red-200 underline"
          >
            Retry
          </button>
        </div>
      ) : null}
    </div>
  )
}
