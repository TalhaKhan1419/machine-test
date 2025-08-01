import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'   // ✅ ye import karo
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>   {/* ✅ App ko BrowserRouter ke andar wrap karo */}
      <App />
    </BrowserRouter>
  </StrictMode>,
)
