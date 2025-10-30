import React from 'react'
import OwnerProfile from '../components/OwnerProfile'

export default function About(): JSX.Element {
  const ownerName = 'Alex Muller'
  const ownerRole = 'Founder & Curator'
  const ownerEmail = 'hello@cheapgadgets.example'
  const ownerBio =
    "Hi — I'm Alex, the founder behind CheapGadgets. I started this demo storefront to explore simple, usable UI patterns for small shops and to curate a set of affordable accessories that are easy to browse. My focus is on clarity, fair prices, and building an approachable shopping experience. This is a demo project, so while no real orders are processed here, the UI and flows are designed with real-world needs in mind."

  const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(ownerName)}&size=200&background=0D8ABC&color=fff`

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm p-6">
        <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">About CheapGadgets</h1>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">A minimal demo storefront showing how a small shop UI could look. No real business behind this demo.</p>
      </div>

      <div className="mt-6 space-y-6">
        <OwnerProfile name={ownerName} role={ownerRole} bio={ownerBio} email={ownerEmail} avatarUrl={avatarUrl} />

        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Our Mission</h3>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
            CheapGadgets is a demo that focuses on building clear and accessible e-commerce UI components. The goal is to keep
            interfaces lightweight and understandable while demonstrating common shopping patterns like product lists, cart flows,
            and checkout forms. If you have feedback or ideas, feel free to reach out — this project evolves with each iteration.
          </p>
        </div>
      </div>
    </main>
  )
}
