import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import First from './components/First.jsx'
import Comp2 from './Components/Comp2.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Comp2></Comp2>
  </StrictMode>,
)
