import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import AppShell from './site/AppShell.jsx'
import './site/styles/index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppShell />
  </StrictMode>,
)
