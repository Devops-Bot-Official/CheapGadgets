import React from 'react'

export default function OrderConfirmation(): JSX.Element {
  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm p-6 text-center">
        <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">Order confirmed</h1>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">Thank you for your demo order. This is a placeholder confirmation page used for routing completeness.</p>
      </div>
    </main>
  )
}
