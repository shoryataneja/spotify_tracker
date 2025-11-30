import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Main application entry point with React 18 features
import './index.css'
import App from './App.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'
import AccessibilityProvider from './components/AccessibilityProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <AccessibilityProvider>
        <App />
      </AccessibilityProvider>
    </ErrorBoundary>
  </StrictMode>,
)
