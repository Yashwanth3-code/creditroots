import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './styles/main.css'
import { runFoundationValidation } from './data/verifyFoundation'

// Phase 2A Foundation Telemetry Verification
runFoundationValidation();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

