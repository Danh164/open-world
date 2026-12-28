import { createRoot } from 'react-dom/client'
import '@fontsource-variable/lora'
import '@fontsource/be-vietnam-pro/400.css'
import '@fontsource/be-vietnam-pro/600.css'
import './style.css'
import { World } from './World'
import { Hud } from './Hud'

createRoot(document.getElementById('root')!).render(<><World /><Hud /></>)
