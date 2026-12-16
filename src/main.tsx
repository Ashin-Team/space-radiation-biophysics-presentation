import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'vazirmatn/Vazirmatn-font-face.css';
import 'katex/dist/katex.min.css';
import './styles/tokens.css';
import './styles/stage.css';
import './styles/animations.css';
import './styles/mobile.css';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
