// Pedir datos a una API
// ---------------------
// Cargar datos de un servidor es un efecto: se hace dentro de useEffect.
// Casi siempre hay tres estados que mostrar:
//   cargando → mientras llega la respuesta
//   error    → si algo falla (sin internet, error del servidor...)
//   datos    → cuando todo va bien
//
// AbortController cancela la petición si el componente desaparece o si se
// pide otra antes de que termine la anterior. Así nunca se guarda una
// respuesta vieja.
//
// API de pruebas: https://jsonplaceholder.typicode.com (necesita internet).
// En proyectos grandes se suele usar una librería como TanStack Query, que
// además guarda los datos en caché.
//
// Reto: agrega un campo que filtre por nombre los usuarios ya cargados.

import { useEffect, useState } from 'react';

const API = 'https://jsonplaceholder.typicode.com';

export default function FetchDatos() {
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [simularError, setSimularError] = useState(false);
  const [recargas, setRecargas] = useState(0);

  useEffect(() => {
    const controlador = new AbortController();
    const url = simularError ? `${API}/no-existe` : `${API}/users`;

    async function cargar() {
      setCargando(true);
      setError(null);
      try {
        const respuesta = await fetch(url, { signal: controlador.signal });
        // fetch solo falla si no hay conexión: los errores 404 o 500 hay que revisarlos.
        if (!respuesta.ok) throw new Error(`El servidor respondió ${respuesta.status}`);
        setUsuarios(await respuesta.json());
      } catch (err) {
        if (err.name === 'AbortError') return; // la cancelamos nosotros: no es un error
        setError(err.message);
        setUsuarios([]);
      } finally {
        if (!controlador.signal.aborted) setCargando(false);
      }
    }

    cargar();
    return () => controlador.abort();
  }, [simularError, recargas]);

  return (
    <>
      <div className="fila">
        <button type="button" onClick={() => setRecargas(recargas + 1)}>
          Recargar
        </button>
        <label>
          <input
            type="checkbox"
            checked={simularError}
            onChange={(e) => setSimularError(e.target.checked)}
          />{' '}
          Simular un error
        </label>
      </div>

      {cargando && <p>Cargando usuarios...</p>}
      {error && <p className="error">No se pudieron cargar los usuarios: {error}</p>}
      {!cargando && !error && (
        <ul>
          {usuarios.map((usuario) => (
            <li key={usuario.id}>
              <strong>{usuario.name}</strong> <span className="concepto">— {usuario.email}</span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
