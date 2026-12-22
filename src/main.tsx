import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { ZeyloqProvider } from './core/store';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ZeyloqProvider>
      <App />
    </ZeyloqProvider>
  </React.StrictMode>
);
