// Rutas protegidas y carga diferida (lazy loading)
// ------------------------------------------------
// RUTA PROTEGIDA: una página que solo se ve con la sesión iniciada. React Router
// no trae una pieza especial: basta un componente que decida qué dibujar.
//   - Hay usuario    → dibuja la página (children).
//   - No hay usuario → dibuja <Navigate to="..." />, que redirige a otra ruta.
//
//     <Route path="panel" element={<SoloConSesion ...><Panel /></SoloConSesion>} />
//
// Ojo: esto solo mejora la experiencia. La seguridad de verdad está en el
// servidor, que debe rechazar los datos si el usuario no tiene permiso.
//
// CARGA DIFERIDA: con lazy() el código de un componente se descarga solo cuando
// hace falta, así la app inicial pesa menos. Mientras llega, <Suspense> muestra
// lo que pongas en "fallback".
//
//     const PanelPrivado = lazy(() => import('./panel-privado.jsx'));
//
// Abre las herramientas de desarrollo (F12) → pestaña Red (Network) y entra al
// panel: verás que se descarga panel-privado.jsx en ese momento.
//
// Reto: agrega otra página privada, "perfil", protegida de la misma forma.

import { lazy, Suspense, useState } from 'react';
import { Navigate, NavLink, Route, Routes, useNavigate } from 'react-router';

const BASE = '/07-rutas/03-rutas-protegidas';

// lazy se llama fuera del componente: dentro, se crearía de nuevo en cada render.
const PanelPrivado = lazy(() => import('./panel-privado.jsx'));

function SoloConSesion({ usuario, children }) {
  // replace: el panel no queda en el historial, así "atrás" no vuelve a rebotar.
  if (!usuario) return <Navigate to={`${BASE}/entrar`} replace />;
  return children;
}

function Portada() {
  return <p>Página pública: cualquiera puede verla. Prueba a entrar al panel privado.</p>;
}

function Entrar({ alEntrar }) {
  return (
    <>
      <p>Necesitas iniciar sesión para ver el panel.</p>
      <button type="button" onClick={() => alEntrar('Ana')}>
        Iniciar sesión como Ana
      </button>
    </>
  );
}

const estiloEnlace = ({ isActive }) => ({ fontWeight: isActive ? 'bold' : 'normal' });

export default function RutasProtegidas() {
  const [usuario, setUsuario] = useState(null);
  const navegar = useNavigate();

  function entrar(nombre) {
    setUsuario(nombre);
    navegar(`${BASE}/panel`);
  }

  return (
    <>
      <nav className="fila tarjeta">
        <NavLink to={BASE} end style={estiloEnlace}>
          Portada
        </NavLink>
        <NavLink to={`${BASE}/panel`} style={estiloEnlace}>
          Panel privado 🔒
        </NavLink>
        <span style={{ flex: 1 }} />
        {usuario ? (
          <>
            <span>Hola, {usuario}</span>
            {/* Al quedar sin usuario, SoloConSesion saca del panel por sí solo. */}
            <button type="button" className="secundario" onClick={() => setUsuario(null)}>
              Salir
            </button>
          </>
        ) : (
          <span className="concepto">Sin sesión</span>
        )}
      </nav>

      <Suspense fallback={<p>Cargando el panel...</p>}>
        <Routes>
          <Route index element={<Portada />} />
          <Route path="entrar" element={<Entrar alEntrar={entrar} />} />
          <Route
            path="panel"
            element={
              <SoloConSesion usuario={usuario}>
                <PanelPrivado usuario={usuario} />
              </SoloConSesion>
            }
          />
        </Routes>
      </Suspense>
    </>
  );
}
