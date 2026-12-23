// Componente raíz: la cabecera y la tabla de rutas.
// Cada lección de src/lecciones.js tiene su propia URL, por ejemplo
// /01-fundamentos/01-hola-mundo
import { Link, Route, Routes } from 'react-router';
import Inicio from './comun/Inicio.jsx';
import NoEncontrado from './comun/NoEncontrado.jsx';
import PaginaLeccion from './comun/PaginaLeccion.jsx';
import { todasLasLecciones } from './lecciones.js';

export default function App() {
  return (
    <>
      <header className="cabecera">
        <Link to="/">Ejercicios de React</Link>
      </header>

      <main className="contenedor">
        <Routes>
          <Route index element={<Inicio />} />
          {todasLasLecciones.map((leccion) => (
            // El "/*" permite que una lección tenga sus propias sub-rutas (sección 07).
            <Route
              key={leccion.ruta}
              path={`${leccion.ruta}/*`}
              element={<PaginaLeccion leccion={leccion} />}
            />
          ))}
          <Route path="*" element={<NoEncontrado />} />
        </Routes>
      </main>
    </>
  );
}
