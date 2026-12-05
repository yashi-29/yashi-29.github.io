import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// Self-hosted fonts: no third-party requests, subset to Latin.
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import '@fontsource-variable/inter-tight/wght.css';
import '@fontsource-variable/jetbrains-mono/wght.css';

import './styles/global.css';
import App from './App';

document.documentElement.classList.add('js');

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
