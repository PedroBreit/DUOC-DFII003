import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
async function iniciar() {
  if (import.meta.env.VITE_USE_REAL_API !== 'true') {
    const { worker } = await import('./mocks/browser');
    await worker.start({ onUnhandledRequest: 'bypass' });
  }
  createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
}
iniciar();
