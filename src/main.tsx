import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './styles.css'

// Restore deep links redirected by GitHub Pages' 404 fallback.
const route = new URLSearchParams(window.location.search).get('route')
if (route) window.history.replaceState(null, '', '/suntraya-technologies' + route)

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)