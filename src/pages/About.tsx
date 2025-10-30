import React from 'react'

export default function About(): JSX.Element {
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm p-6">
        <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">About CheapGadgets</h1>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">A minimal demo storefront showing how a small shop UI could look. No real business behind this demo.</p>
      </div>
    </main>
  )
}
