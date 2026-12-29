import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ThemeProvider } from './theme/ThemeProvider.jsx'
import { SimulatedSessionProvider } from './services/simulatedSession.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <SimulatedSessionProvider>
        <App />
      </SimulatedSessionProvider>
    </ThemeProvider>
  </StrictMode>,
)
