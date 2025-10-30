import React from 'react'

interface LanguageToggleProps {
  currentLang: 'en' | 'de'
  setLang: (l: 'en' | 'de') => void
}

export default function LanguageToggle({ currentLang, setLang }: LanguageToggleProps) {
  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => setLang('en')}
        className={`px-2 py-1 rounded-md text-sm ${currentLang === 'en' ? 'bg-gray-200 dark:bg-gray-700' : 'bg-transparent'}`}>
        EN
      </button>
      <button
        onClick={() => setLang('de')}
        className={`px-2 py-1 rounded-md text-sm ${currentLang === 'de' ? 'bg-gray-200 dark:bg-gray-700' : 'bg-transparent'}`}>
        DE
      </button>
    </div>
  )
}
