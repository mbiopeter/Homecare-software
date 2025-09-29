
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import "./index.css"

import { FetchItemsProvider, UserRolesProvider } from './api/FetchContextApi.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UserRolesProvider>
      <FetchItemsProvider >
        <App />
      </FetchItemsProvider>
    </UserRolesProvider>
  </StrictMode>,
)
