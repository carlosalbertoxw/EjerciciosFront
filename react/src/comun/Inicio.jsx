// Página de inicio: el temario completo con un enlace a cada lección.
import { Link } from 'react-router';
import { secciones } from '../lecciones.js';

export default function Inicio() {
  return (
    <>
      <title>Ejercicios de React</title>
      <h1>Ejercicios de React</h1>
      <p className="intro">
        Lecciones cortas para aprender React desde cero, en orden. Cada lección es un archivo dentro
        de <code>src/</code> con el código comentado; aquí ves el resultado funcionando. Para ver
        los mensajes de <code>console.log</code>, abre las herramientas de desarrollo con F12.
      </p>

      {secciones.map((seccion) => (
        <section key={seccion.titulo}>
          <h2>{seccion.titulo}</h2>
          <p className="intro">{seccion.descripcion}</p>
          <ul>
            {seccion.lecciones.map((leccion) => (
              <li key={leccion.ruta}>
                <Link to={`/${leccion.ruta}`}>{leccion.titulo}</Link>
                <span className="concepto"> — {leccion.concepto}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
