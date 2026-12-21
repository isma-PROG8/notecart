import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.tsx'
import { ItemsProvider } from './context/ItemsContext'
import { ListProvider } from './context/listContext'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ListProvider>
        <ItemsProvider>
          <App />
        </ItemsProvider>
      </ListProvider>
    </BrowserRouter>
  </StrictMode>,
)