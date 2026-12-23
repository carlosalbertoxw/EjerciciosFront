// Proyecto: buscador con datos de una API
// ---------------------------------------
// Un patrón muy común en el front: "lista + detalle".
//   1. Al entrar se cargan los usuarios de la API.
//   2. Un buscador filtra la lista mientras escribes. Con useDeferredValue
//      React prioriza que el input responda rápido y filtra justo después.
//   3. Al elegir un usuario se cargan SUS publicaciones (otra petición que
//      depende de lo elegido).
//
// Repasa: useEffect + fetch + AbortController, estados de carga y error,
// componentes con props y datos derivados.
// API de pruebas: https://jsonplaceholder.typicode.com (necesita internet).
//
// Reto: al pulsar una publicación, muestra sus comentarios (/comments?postId=1).

import { useDeferredValue, useEffect, useState } from 'react';

const API = 'https://jsonplaceholder.typicode.com';

// Hook pequeño para no repetir la lógica de fetch: devuelve { datos, cargando, error }.
//
// Guardamos junto a la respuesta la URL a la que pertenece. Así "cargando" no
// necesita su propio estado: si la respuesta guardada es de otra URL (o no
// hay ninguna), es que la nueva todavía no llegó. Calcular un dato a partir de
// otros, en lugar de guardarlo aparte, evita que se desincronicen.
function usePeticion(url) {
  const [resultado, setResultado] = useState({ url: null, datos: null, error: null });

  useEffect(() => {
    const controlador = new AbortController();

    fetch(url, { signal: controlador.signal })
      .then((respuesta) => {
        if (!respuesta.ok) throw new Error(`Error ${respuesta.status}`);
        return respuesta.json();
      })
      .then((datos) => setResultado({ url, datos, error: null }))
      .catch((error) => {
        if (error.name !== 'AbortError') {
          setResultado({ url, datos: null, error: error.message });
        }
      });

    return () => controlador.abort();
  }, [url]);

  const cargando = resultado.url !== url;
  return {
    datos: cargando ? null : resultado.datos,
    error: cargando ? null : resultado.error,
    cargando,
  };
}

function Publicaciones({ usuario }) {
  const { datos, cargando, error } = usePeticion(`${API}/posts?userId=${usuario.id}`);

  return (
    <div className="tarjeta">
      <h3>Publicaciones de {usuario.name}</h3>
      {cargando && <p>Cargando publicaciones...</p>}
      {error && <p className="error">{error}</p>}
      {datos && (
        <ol>
          {datos.map((post) => (
            <li key={post.id}>{post.title}</li>
          ))}
        </ol>
      )}
    </div>
  );
}

export default function BuscadorApi() {
  const { datos: usuarios, cargando, error } = usePeticion(`${API}/users`);
  const [busqueda, setBusqueda] = useState('');
  const busquedaDiferida = useDeferredValue(busqueda);
  const [elegido, setElegido] = useState(null);

  const filtrados = (usuarios ?? []).filter((u) =>
    u.name.toLowerCase().includes(busquedaDiferida.toLowerCase()),
  );

  if (cargando) return <p>Cargando usuarios...</p>;
  if (error) return <p className="error">No se pudieron cargar los usuarios: {error}</p>;

  return (
    <>
      <input
        type="search"
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
        placeholder="Buscar usuario por nombre..."
        aria-label="Buscar usuario"
        style={{ width: '100%' }}
      />
      <p className="concepto">{filtrados.length} usuarios encontrados.</p>
      <div className="fila">
        {filtrados.map((usuario) => (
          <button
            key={usuario.id}
            type="button"
            className={elegido?.id === usuario.id ? '' : 'secundario'}
            onClick={() => setElegido(usuario)}
          >
            {usuario.name}
          </button>
        ))}
      </div>

      {/* key hace que, al cambiar de usuario, el componente empiece de cero. */}
      {elegido && <Publicaciones key={elegido.id} usuario={elegido} />}
    </>
  );
}
