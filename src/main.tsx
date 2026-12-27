import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { LicenseGateView } from './components/LicenseGateView';
import './index.css';

const params = new URLSearchParams(window.location.search);
const isLicenseWindow = params.get('mode') === 'license';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {isLicenseWindow ? <LicenseGateView /> : <App />}
  </React.StrictMode>
);
