import { createRoot } from 'react-dom/client'
import './index.css'
import App from './showroom/App'
import { boot } from './core/store'
createRoot(document.getElementById('root')!).render(<App />)
boot()
