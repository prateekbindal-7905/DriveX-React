import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { DriveXProvider } from './context/DriveXContext';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <BrowserRouter>
      {/* DriveXProvider makes global state (user & bookings) available everywhere */}
      <DriveXProvider>
        <App />
      </DriveXProvider>
    </BrowserRouter>
  </React.StrictMode>
);
