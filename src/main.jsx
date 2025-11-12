import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import "./index.css";

import { VisitsProvider, UserRolesProvider } from './api/FetchContextApi.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UserRolesProvider>
      <VisitsProvider>
        <App />
      </VisitsProvider>
    </UserRolesProvider>
  </StrictMode>
);
