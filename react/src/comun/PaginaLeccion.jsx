// Marco común de cada lección: título, explicación corta, archivo con el código,
// el ejemplo funcionando y enlaces a la lección anterior y siguiente.
import { Link } from 'react-router';
import { todasLasLecciones } from '../lecciones.js';

export default function PaginaLeccion({ leccion }) {
  const posicion = todasLasLecciones.indexOf(leccion);
  const anterior = todasLasLecciones[posicion - 1];
  const siguiente = todasLasLecciones[posicion + 1];
  // Guardamos el componente en una variable con Mayúscula para poder usarlo como etiqueta.
  const Ejemplo = leccion.componente;

  return (
    <article>
      {/* React 19 lleva <title> al <head>: es el título de la pestaña. */}
      <title>{`${leccion.titulo} · Ejercicios de React`}</title>
      <p className="migas">
        <Link to="/">Inicio</Link> / {leccion.seccion}
      </p>
      <h1>{leccion.titulo}</h1>
      <p className="intro">{leccion.concepto}</p>
      <p className="archivo">
        Código: <code>src/{leccion.ruta}.jsx</code>
      </p>

      <section className="demo">
        <Ejemplo />
      </section>

      <nav className="paginacion">
        {anterior ? <Link to={`/${anterior.ruta}`}>← {anterior.titulo}</Link> : <span />}
        {siguiente ? <Link to={`/${siguiente.ruta}`}>{siguiente.titulo} →</Link> : <span />}
      </nav>
    </article>
  );
}
