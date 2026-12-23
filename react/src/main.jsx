// Punto de entrada de la aplicación.
// React toma el <div id="root"> de index.html y dibuja ahí el componente <App />.
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import App from './App.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  // StrictMode solo actúa en desarrollo: ejecuta algunas cosas dos veces
  // (por ejemplo los efectos) para ayudarte a encontrar errores.
  <StrictMode>
    {/* BrowserRouter activa las rutas (las URL de cada lección). Se explica en la sección 07. */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
