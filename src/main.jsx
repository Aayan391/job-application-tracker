import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Profileprovider from './Context/Profileprovider.jsx'

createRoot(document.getElementById('root')).render(
  <Profileprovider>
    <App />
  </Profileprovider>,
)
