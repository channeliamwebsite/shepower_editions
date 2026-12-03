import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Deployed via a WordPress custom-code plugin injecting this script into the
// page's <body>, with no guarantee of a #root element already on the page —
// create it ourselves if it's missing, rather than crash on a null root.
let mountEl = document.getElementById('root');
if (!mountEl) {
  mountEl = document.createElement('div');
  mountEl.id = 'root';
  document.body.appendChild(mountEl);
}

createRoot(mountEl).render(<App />);
