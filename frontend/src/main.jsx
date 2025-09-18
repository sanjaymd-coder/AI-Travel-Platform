import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './i18n'
import App from './App.jsx'
import { ThemeProvider } from './components/ThemeContext.jsx'
import { ItineraryProvider } from './contexts/ItineraryContext'
import { WishlistProvider } from './contexts/WishlistContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Suspense fallback={<div>Loading...</div>}>
      <ThemeProvider>
        <ItineraryProvider>
          <WishlistProvider>
            <App />
          </WishlistProvider>
        </ItineraryProvider>
      </ThemeProvider>
    </Suspense>
  </StrictMode>,
)
