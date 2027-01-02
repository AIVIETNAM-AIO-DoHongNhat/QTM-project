import '@fontsource/be-vietnam-pro/400.css'
import '@fontsource/be-vietnam-pro/500.css'
import '@fontsource/be-vietnam-pro/600.css'
import '@fontsource/jetbrains-mono/400.css'
import '@fontsource/jetbrains-mono/500.css'
import '@fontsource/be-vietnam-pro/700.css'
import '@fontsource/source-serif-4/600.css'
import './styles/tokens.css'
import './styles/base.css'
import './styles/shell.css'
import './styles/figures.css'
import './styles/visuals.css'
import './styles/home.css'
import './styles/topic.css'
import { IconContext } from '@phosphor-icons/react/dist/lib/context'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import { App } from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <IconContext.Provider value={{ weight: 'regular', size: 22, 'aria-hidden': true }}>
        <App />
      </IconContext.Provider>
    </HashRouter>
  </StrictMode>,
)
