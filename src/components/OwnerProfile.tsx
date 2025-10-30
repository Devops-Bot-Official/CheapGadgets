import React from 'react'
import { Mail } from 'lucide-react'

interface OwnerProfileProps {
  name: string
  role?: string
  bio: string
  email?: string
  avatarUrl?: string
}

export default function OwnerProfile({ name, role, bio, email, avatarUrl }: OwnerProfileProps): JSX.Element {
  const avatar =
    avatarUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&size=200&background=0D8ABC&color=fff`

  return (
    <section className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm p-6 flex flex-col md:flex-row items-start gap-6">
      <div className="flex-shrink-0">
        <img
          src={avatar}
          alt={`${name} — owner`}
          className="w-28 h-28 md:w-36 md:h-36 rounded-full object-cover shadow-sm ring-1 ring-gray-100 dark:ring-gray-700"
        />
      </div>

      <div className="flex-1">
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{name}</h2>
          {role ? (
            <span className="text-sm text-gray-500 dark:text-gray-300">— {role}</span>
          ) : null}
        </div>

        <p className="mt-3 text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{bio}</p>

        {email ? (
          <a
            href={`mailto:${email}`}
            className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-sky-600 dark:text-sky-400 hover:underline"
          >
            <Mail className="h-4 w-4" />
            <span>{email}</span>
          </a>
        ) : null}
      </div>
    </section>
  )
}
