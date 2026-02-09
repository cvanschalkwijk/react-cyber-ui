import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { App } from './App'
import './cyber/styles/cyber.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
