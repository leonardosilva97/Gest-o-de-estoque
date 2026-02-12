import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import TestApp from './App.test.tsx'
import { ErrorBoundary } from './presentation/components/ErrorBoundary'

// Temporariamente usando TestApp para debug
const USE_TEST = false;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      {USE_TEST ? <TestApp /> : <App />}
    </ErrorBoundary>
  </StrictMode>,
)
