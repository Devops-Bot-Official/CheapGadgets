import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'

// Mount BrowserRouter with the correct basename. When deploying to a subpath, set Vite's base
// (e.g. in vite.config.ts or via --base) and Vite will expose import.meta.env.BASE_URL.
// Using import.meta.env.BASE_URL ensures routes resolve correctly when the app isn't hosted at '/'.
const basename = (import.meta.env && (import.meta.env.BASE_URL as string)) || '/'

createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <BrowserRouter basename={basename}>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)
