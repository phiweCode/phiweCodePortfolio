import React from 'react'
import ReactDOM from 'react-dom/client'
import './styles/tokens.css'
import './styles/components.css'
import './styles/site.css'

/** Shared bootstrap for every page entry (see the HTML files at the repo root). */
export function mount(Page) {
  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <Page />
    </React.StrictMode>,
  )
}
