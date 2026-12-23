// Rutas con React Router
// ----------------------
// Una SPA (Single Page Application) carga una sola página HTML y cambia el
// contenido según la URL sin recargar. React Router se encarga de eso.
//
// Instalación:  npm install react-router
//
// Piezas principales:
// - <BrowserRouter>: activa el sistema de rutas (está en src/main.jsx).
// - <Routes> y <Route path="..." element={...}>: qué se dibuja en cada URL.
// - <Link to="...">: un enlace que cambia la URL SIN recargar la página.
//   (Con un <a href> normal el navegador recargaría todo y perderías el estado.)
// - <NavLink>: como Link, pero sabe si está activo para darle otro estilo.
// - path="*": se usa cuando ninguna otra ruta coincide (página 404).
//
// Toda esta app usa React Router: mira src/App.jsx. Aquí tienes un mini sitio
// con sus propias rutas dentro de esta lección. Fíjate en la barra de direcciones.
//
// Reto: agrega una página "Productos" con su enlace en el menú.

import { Link, NavLink, Route, Routes } from 'react-router';

// Dirección de esta lección: las rutas del mini sitio cuelgan de aquí.
const BASE = '/07-rutas/01-rutas-basicas';

function Inicio() {
  return <p>Bienvenido al mini sitio. Usa el menú para navegar.</p>;
}

function Acerca() {
  return <p>Somos una tienda ficticia creada para aprender React Router.</p>;
}

function Contacto() {
  return <p>Escríbenos a hola@ejemplo.com</p>;
}

function NoEncontrada() {
  return (
    <p className="error">
      Esta página del mini sitio no existe. <Link to={BASE}>Volver al inicio</Link>
    </p>
  );
}

// NavLink le pasa { isActive } a style/className para resaltar el enlace activo.
const estiloEnlace = ({ isActive }) => ({
  fontWeight: isActive ? 'bold' : 'normal',
  textDecoration: isActive ? 'underline' : 'none',
});

export default function RutasBasicas() {
  return (
    <>
      <nav className="fila tarjeta">
        {/* "end" hace que Inicio solo esté activo en la ruta exacta */}
        <NavLink to={BASE} end style={estiloEnlace}>
          Inicio
        </NavLink>
        <NavLink to={`${BASE}/acerca`} style={estiloEnlace}>
          Acerca de
        </NavLink>
        <NavLink to={`${BASE}/contacto`} style={estiloEnlace}>
          Contacto
        </NavLink>
        <Link to={`${BASE}/no-existe`}>Enlace roto</Link>
      </nav>

      {/* Estas rutas son relativas a la dirección de la lección. */}
      <Routes>
        <Route index element={<Inicio />} />
        <Route path="acerca" element={<Acerca />} />
        <Route path="contacto" element={<Contacto />} />
        <Route path="*" element={<NoEncontrada />} />
      </Routes>
    </>
  );
}
