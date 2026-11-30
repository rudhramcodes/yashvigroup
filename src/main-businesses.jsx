import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/geist'
import './index.css'
import Businesses from './Businesses.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Businesses />
  </StrictMode>,
)
