import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import axios from 'axios'
import './index.css'
import './i18n'

axios.defaults.withCredentials = true;

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
