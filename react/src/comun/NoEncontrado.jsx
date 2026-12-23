import { Link } from 'react-router';

export default function NoEncontrado() {
  return (
    <>
      <title>Página no encontrada</title>
      <h1>Página no encontrada</h1>
      <p>
        Esa dirección no existe. <Link to="/">Volver al inicio</Link>
      </p>
    </>
  );
}
